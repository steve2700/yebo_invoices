import { createAdminClient } from "@/lib/supabase/admin";
import { escapeHtml } from "@/lib/email";
import { formatRand } from "@/lib/money";
import { applyPayment, validPayCheck } from "@/lib/payment-check";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// The page behind the "Yes, I was paid" button in the daily email. Opening the link only SHOWS the choices.
// Nothing is recorded until the owner taps a button (mail apps sometimes open links by themselves to scan them).
const page = (title: string, body: string, status = 200) =>
  new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${escapeHtml(title)}</title></head>
<body style="margin:0;background:#f4f7f5;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#10241b">
<main style="max-width:440px;margin:0 auto;padding:28px 18px"><div style="background:#fff;border-radius:20px;padding:26px;box-shadow:0 8px 30px rgba(16,36,27,.08)">${body}</div>
<p style="text-align:center;font-size:13px;color:#6b7b73;margin-top:18px">Yebo Invoices</p></main></body></html>`,
    { status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } },
  );

const btn = (bg: string, fg: string, border: string) => `width:100%;min-height:52px;margin-top:10px;border-radius:14px;border:2px solid ${border};background:${bg};color:${fg};font-size:16px;font-weight:800;cursor:pointer`;

export async function GET(request: Request) {
  const url = new URL(request.url);
  const d = url.searchParams.get("d") ?? "";
  const t = url.searchParams.get("t") ?? "";
  if (!validPayCheck(d, t)) return page("Link not valid", `<h1 style="font-size:20px;margin:0">This link is not valid</h1><p style="line-height:1.6">Open Yebo to record payments from your quotes and invoices.</p>`, 400);
  const admin = createAdminClient();
  const { data: doc } = await admin.from("documents").select("id,number,type,status,total_cents,clients(name)").eq("id", d).maybeSingle();
  if (!doc) return page("Not found", `<h1 style="font-size:20px;margin:0">We could not find that document</h1>`, 404);
  const { data: pays } = await admin.from("payments").select("amount_cents").eq("document_id", d);
  const balance = Number(doc.total_cents) - (pays ?? []).reduce((a, p) => a + Number(p.amount_cents), 0);
  const open = (doc.type === "invoice" && ["sent", "viewed", "partially_paid"].includes(doc.status)) || (doc.type === "quote" && ["sent", "viewed", "accepted"].includes(doc.status));
  if (!open || balance <= 0) return page("Already done", `<h1 style="font-size:20px;margin:0">All sorted</h1><p style="line-height:1.6">There is nothing left to record on ${escapeHtml(doc.number)}. Thank you!</p>`);
  const client = (Array.isArray(doc.clients) ? doc.clients[0] : doc.clients) as { name?: string } | null;
  const form = (a: string, label: string, style: string) =>
    `<form method="post" style="margin:0"><input type="hidden" name="d" value="${escapeHtml(d)}"><input type="hidden" name="t" value="${escapeHtml(t)}"><input type="hidden" name="a" value="${a}"><button type="submit" style="${style}">${label}</button></form>`;
  return page(
    "Did they pay you?",
    `<h1 style="font-size:22px;margin:0 0 6px">Did ${escapeHtml(client?.name ?? "your client")} pay you?</h1>
<p style="line-height:1.6;margin:0;color:#33453c">${escapeHtml(doc.type === "invoice" ? "Invoice" : "Quote")} ${escapeHtml(doc.number)} · ${formatRand(balance)} still shows as unpaid.</p>
<p style="line-height:1.6;color:#33453c">Tap how you were paid and Yebo records it. Your client gets a receipt.</p>
${form("eft", "Yes, paid by EFT", btn("#0F8A5F", "#fff", "#0F8A5F"))}
${form("cash", "Yes, paid cash", btn("#fff", "#10241b", "#cfd9d3"))}
${form("notyet", "Not yet", btn("#fff", "#6b7b73", "#e3ebe6"))}`,
  );
}

export async function POST(request: Request) {
  const form = await request.formData().catch(() => null);
  const d = String(form?.get("d") ?? "");
  const t = String(form?.get("t") ?? "");
  const a = String(form?.get("a") ?? "");
  if (!validPayCheck(d, t) || !["eft", "cash", "notyet"].includes(a)) return page("Link not valid", `<h1 style="font-size:20px;margin:0">This link is not valid</h1>`, 400);
  const admin = createAdminClient();
  const { data: doc } = await admin.from("documents").select("id,business_id,number").eq("id", d).maybeSingle();
  if (!doc) return page("Not found", `<h1 style="font-size:20px;margin:0">We could not find that document</h1>`, 404);
  if (a === "notyet") {
    await admin.from("payment_checks").insert({ document_id: d, business_id: doc.business_id, channel: "email", answered: "not_yet", answered_at: new Date().toISOString() });
    return page("No problem", `<h1 style="font-size:20px;margin:0">No problem</h1><p style="line-height:1.6">We will ask again in a week. Once the money arrives, you can also record it in Yebo.</p>`);
  }
  const result = await applyPayment(admin, d, a as "eft" | "cash");
  await admin.from("payment_checks").update({ answered: "paid", answered_at: new Date().toISOString() }).eq("document_id", d).is("answered", null);
  if (!result.ok) {
    return result.reason === "closed"
      ? page("Already done", `<h1 style="font-size:20px;margin:0">All sorted</h1><p style="line-height:1.6">${escapeHtml(doc.number)} was already recorded. Thank you!</p>`)
      : page("Something went wrong", `<h1 style="font-size:20px;margin:0">We could not record that</h1><p style="line-height:1.6">Please open Yebo and record it there.</p>`, 500);
  }
  return page("Recorded", `<h1 style="font-size:22px;margin:0 0 6px">Recorded. Thank you!</h1><p style="line-height:1.6;color:#33453c">${formatRand(result.amountCents)} was added to ${escapeHtml(doc.number)} (${a === "cash" ? "cash" : "EFT"}).${result.closed ? " It is now paid in full." : " There is still a balance to come."}</p>`);
}
