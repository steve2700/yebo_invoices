import { createHmac, timingSafeEqual } from "crypto";
import { depositCents } from "@/lib/deposit";
import { sendPaymentReceipt } from "@/lib/receipt";

// "Did they pay you?" check-ins. Shared by the daily email, the Home screen row and the one-tap confirm page.

const DAY = 86400000;
const secret = () => process.env.CRON_SECRET || process.env.SUPABASE_SERVICE_ROLE_KEY || "";

// A signed link for one document, so only the owner who got the email can use it.
export function payCheckToken(documentId: string): string {
  return createHmac("sha256", secret()).update(`pay-check:${documentId}`).digest("hex").slice(0, 32);
}
export function validPayCheck(documentId: string, token: string): boolean {
  if (!secret() || !documentId || !token) return false;
  const a = Buffer.from(payCheckToken(documentId));
  const b = Buffer.from(token);
  return a.length === b.length && timingSafeEqual(a, b);
}

function shift(iso: string, days: number): string {
  return new Date(new Date(`${iso}T00:00:00Z`).getTime() + days * DAY).toISOString().slice(0, 10);
}

export type PayCheckItem = {
  id: string;
  businessId: string;
  number: string;
  type: "invoice" | "quote";
  client: string;
  balanceCents: number;
  oneTapCents: number;
  sinceMs: number;
  sinceLabel: string;
  asked: number;
};

// Unpaid invoices that are 2+ days past due, and accepted quotes (4+ days ago, not invoiced yet) that still have money to come.
// "email" skips anything we asked about in the last 7 days or 3 times already. "home" only hides what the owner answered "not yet" to in the last 7 days.
// Works with the signed-in owner's client (their documents only) or the admin client (everyone).
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function payCheckCandidates(sb: any, today: string, mode: "email" | "home", limit = 200): Promise<PayCheckItem[]> {
  const cols = "id,business_id,number,type,status,total_cents,due_date,payment_plan,deposit_percent,clients(name)";
  const [inv, quo] = await Promise.all([
    sb.from("documents").select(cols).eq("type", "invoice").in("status", ["sent", "viewed", "partially_paid"]).lte("due_date", shift(today, -2)).limit(limit),
    sb.from("documents").select(cols).eq("type", "quote").eq("status", "accepted").limit(limit),
  ]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const docs: any[] = [...(inv.data ?? []), ...(quo.data ?? [])];
  if (!docs.length) return [];
  const ids = docs.map((d) => d.id as string);
  const quoteIds = docs.filter((d) => d.type === "quote").map((d) => d.id as string);
  const [pays, evs, checks, invoiced] = await Promise.all([
    sb.from("payments").select("document_id,amount_cents").in("document_id", ids),
    quoteIds.length ? sb.from("events").select("document_id,created_at").eq("type", "accepted").in("document_id", quoteIds) : { data: [] },
    sb.from("payment_checks").select("document_id,asked_at,answered,answered_at").in("document_id", ids),
    quoteIds.length ? sb.from("documents").select("source_quote_id").in("source_quote_id", quoteIds) : { data: [] },
  ]);
  const now = Date.now();
  const paidBy = new Map<string, number>();
  for (const p of pays.data ?? []) paidBy.set(p.document_id, (paidBy.get(p.document_id) ?? 0) + Number(p.amount_cents));
  const acceptedAt = new Map<string, number>();
  for (const e of evs.data ?? []) acceptedAt.set(e.document_id, Math.max(acceptedAt.get(e.document_id) ?? 0, new Date(e.created_at).getTime()));
  const invoicedQuotes = new Set((invoiced.data ?? []).map((r: { source_quote_id: string }) => r.source_quote_id));
  const askedCount = new Map<string, number>();
  const lastAsked = new Map<string, number>();
  const lastNotYet = new Map<string, number>();
  for (const c of checks.data ?? []) {
    askedCount.set(c.document_id, (askedCount.get(c.document_id) ?? 0) + 1);
    lastAsked.set(c.document_id, Math.max(lastAsked.get(c.document_id) ?? 0, new Date(c.asked_at).getTime()));
    if (c.answered === "not_yet" && c.answered_at) lastNotYet.set(c.document_id, Math.max(lastNotYet.get(c.document_id) ?? 0, new Date(c.answered_at).getTime()));
  }
  const out: PayCheckItem[] = [];
  for (const d of docs) {
    const paid = paidBy.get(d.id) ?? 0;
    const balance = Number(d.total_cents) - paid;
    if (balance <= 0) continue;
    let since: number;
    let label: string;
    if (d.type === "invoice") {
      since = new Date(`${d.due_date}T00:00:00Z`).getTime();
      const days = Math.max(Math.floor((now - since) / DAY), 0);
      label = `was due ${days <= 0 ? "today" : days === 1 ? "yesterday" : `${days} days ago`}`;
    } else {
      since = acceptedAt.get(d.id) ?? 0;
      if (!since || now - since < 4 * DAY || invoicedQuotes.has(d.id)) continue;
      const days = Math.floor((now - since) / DAY);
      label = `said yes ${days} days ago`;
    }
    if (mode === "email") {
      if ((askedCount.get(d.id) ?? 0) >= 3) continue;
      if (now - (lastAsked.get(d.id) ?? 0) < 7 * DAY) continue;
    } else if (now - (lastNotYet.get(d.id) ?? 0) < 7 * DAY) continue;
    const depositLeft = d.type === "quote" ? depositCents(d) - paid : 0;
    const client = (Array.isArray(d.clients) ? d.clients[0] : d.clients) as { name?: string } | null;
    out.push({
      id: d.id, businessId: d.business_id, number: d.number, type: d.type, client: client?.name ?? "Your client",
      balanceCents: balance, oneTapCents: Math.min(depositLeft > 0 ? depositLeft : balance, balance),
      sinceMs: since, sinceLabel: label, asked: askedCount.get(d.id) ?? 0,
    });
  }
  return out.sort((a, b) => a.sinceMs - b.sinceMs);
}

// Records one-tap money for a document with the admin client (no signed-in owner): the deposit while one is owing on a quote, otherwise the whole balance.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function applyPayment(admin: any, documentId: string, method: "eft" | "cash"): Promise<{ ok: true; amountCents: number; closed: boolean } | { ok: false; reason: "missing" | "closed" | "failed" }> {
  const { data: doc } = await admin.from("documents").select("id,total_cents,type,status,payment_plan,deposit_percent").eq("id", documentId).maybeSingle();
  if (!doc) return { ok: false, reason: "missing" };
  const open = (doc.type === "invoice" && ["sent", "viewed", "partially_paid"].includes(doc.status)) || (doc.type === "quote" && ["sent", "viewed", "accepted"].includes(doc.status));
  if (!open) return { ok: false, reason: "closed" };
  const { data: pays } = await admin.from("payments").select("amount_cents").eq("document_id", documentId);
  const paid = (pays ?? []).reduce((a: number, p: { amount_cents: number }) => a + Number(p.amount_cents), 0);
  const balance = Number(doc.total_cents) - paid;
  if (balance <= 0) return { ok: false, reason: "closed" };
  const depositLeft = doc.type === "quote" ? depositCents(doc) - paid : 0;
  const amount = Math.min(depositLeft > 0 ? depositLeft : balance, balance);
  const covered = amount >= balance;
  const { data: payRow, error } = await admin.from("payments").insert({ document_id: documentId, amount_cents: amount, method }).select("id").single();
  if (error) { console.error("[pay-check] could not record the payment:", error.message); return { ok: false, reason: "failed" }; }
  const newStatus = covered ? "paid" : doc.type === "invoice" ? "partially_paid" : doc.status !== "accepted" ? "accepted" : null;
  if (newStatus && newStatus !== doc.status) {
    const { error: statusError } = await admin.from("documents").update({ status: newStatus }).eq("id", documentId);
    if (statusError) console.error("[pay-check] payment saved but the status update failed:", statusError.message);
  }
  if (doc.type === "quote" && doc.status !== "accepted") await admin.from("events").insert({ document_id: documentId, type: "accepted" });
  await admin.from("events").insert({ document_id: documentId, type: "paid" });
  try { await sendPaymentReceipt(documentId, amount, method, String(payRow?.id ?? Date.now())); } catch (e) { console.error("[pay-check] receipt not sent:", e); }
  return { ok: true, amountCents: amount, closed: covered };
}
