// Yebo Wrapped: a year recap built only from the business's own documents, payments and events.
import { formatRand } from "@/lib/money";

export type WDoc = { id: string; type: string; status: string; total_cents: number; created_at: string; title: string | null };
export type WPay = { document_id: string; amount_cents: number; paid_at: string };
export type WEvent = { document_id: string; type: string; created_at: string };

export type WrappedStats = {
  year: number;
  quotesSent: number;
  quotedCents: number;
  accepted: number;
  acceptedCents: number;
  acceptRate: number | null; // 0 to 100
  invoicesSent: number;
  paidCents: number;
  paymentsCount: number;
  bestMonth: { label: string; count: number } | null;
  biggest: { cents: number; title: string | null; accepted: boolean } | null;
  fastestAccept: string | null;
  typicalOpen: string | null;
  starter: boolean; // fewer than 3 quotes: show the friendly first-months version
};

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export function humanGap(ms: number): string {
  const min = Math.max(1, Math.round(ms / 60_000));
  if (min < 60) return min === 1 ? "1 minute" : `${min} minutes`;
  const hours = Math.round(min / 60);
  if (hours < 24) return hours === 1 ? "1 hour" : `${hours} hours`;
  const days = Math.round(hours / 24);
  return days === 1 ? "1 day" : `${days} days`;
}

const median = (xs: number[]) => {
  if (!xs.length) return null;
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

// South Africa is UTC+2 all year, so shifting by two hours gives the local calendar month.
const saMonth = (iso: string) => new Date(new Date(iso).getTime() + 2 * 3600_000).getUTCMonth();
const saYear = (iso: string) => new Date(new Date(iso).getTime() + 2 * 3600_000).getUTCFullYear();

export function computeWrapped(docs: WDoc[], pays: WPay[], events: WEvent[], year: number): WrappedStats {
  const inYear = docs.filter((d) => saYear(d.created_at) === year && d.status !== "draft");
  const quotes = inYear.filter((d) => d.type === "quote");
  const invoices = inYear.filter((d) => d.type === "invoice");
  const quoteIds = new Set(quotes.map((q) => q.id));

  const byDoc = new Map<string, WEvent[]>();
  for (const e of events) {
    if (!quoteIds.has(e.document_id)) continue;
    const list = byDoc.get(e.document_id) ?? [];
    list.push(e);
    byDoc.set(e.document_id, list);
  }
  const firstOf = (id: string, type: string) =>
    (byDoc.get(id) ?? []).filter((e) => e.type === type).map((e) => new Date(e.created_at).getTime()).sort((a, b) => a - b)[0];

  const acceptedQuotes = quotes.filter((q) => q.status === "accepted" || firstOf(q.id, "accepted") !== undefined);
  const acceptedIds = new Set(acceptedQuotes.map((q) => q.id));

  const accept: number[] = [];
  const open: number[] = [];
  for (const q of quotes) {
    const sent = firstOf(q.id, "sent") ?? new Date(q.created_at).getTime();
    const acc = firstOf(q.id, "accepted");
    const vw = firstOf(q.id, "viewed");
    if (acc !== undefined && acc > sent) accept.push(acc - sent);
    if (vw !== undefined && vw > sent) open.push(vw - sent);
  }

  const months = new Map<number, number>();
  for (const q of quotes) months.set(saMonth(q.created_at), (months.get(saMonth(q.created_at)) ?? 0) + 1);
  let best: { m: number; n: number } | null = null;
  for (const [m, n] of months) if (!best || n > best.n) best = { m, n };

  const pool = acceptedQuotes.length ? acceptedQuotes : quotes;
  const big = pool.reduce<WDoc | null>((a, d) => (!a || d.total_cents > a.total_cents ? d : a), null);

  const paid = pays.filter((p) => saYear(p.paid_at) === year);
  const sent = quotes.length;
  const med = median(open);
  return {
    year,
    quotesSent: sent,
    quotedCents: quotes.reduce((s, d) => s + d.total_cents, 0),
    accepted: acceptedQuotes.length,
    acceptedCents: acceptedQuotes.reduce((s, d) => s + d.total_cents, 0),
    acceptRate: sent ? Math.round((acceptedIds.size / sent) * 100) : null,
    invoicesSent: invoices.length,
    paidCents: paid.reduce((s, p) => s + p.amount_cents, 0),
    paymentsCount: paid.length,
    bestMonth: best && sent >= 3 ? { label: MONTHS[best.m], count: best.n } : null,
    biggest: big && big.total_cents > 0 ? { cents: big.total_cents, title: big.title, accepted: acceptedIds.has(big.id) } : null,
    fastestAccept: accept.length ? humanGap(Math.min(...accept)) : null,
    typicalOpen: med !== null ? humanGap(med) : null,
    starter: sent < 3,
  };
}

export type Slide = { kicker: string; big: string; line: string; tone?: "deep" | "green" | "sun" | "ink" };

export function buildSlides(name: string, s: WrappedStats): Slide[] {
  const out: Slide[] = [];
  if (s.quotesSent === 0) {
    out.push({ kicker: `${name} on Yebo`, big: `Your ${s.year} in Yebo`, line: "A quick look at your year. Swipe.", tone: "deep" });
    out.push({ kicker: "Quotes sent", big: "0", line: "Zero. No judgement, it happens to the best of us. Your first one takes about 3 minutes.", tone: "green" });
    out.push({ kicker: "Here is what you are missing", big: "Quotes by voice", line: "Say the job out loud and Yebo writes the quote for you, with your name, logo and colours on it.", tone: "sun" });
    out.push({ kicker: "No more guessing", big: "Know when it is opened", line: "See when your client views your quote, and get a nudge to follow up while they are still keen.", tone: "ink" });
    out.push({ kicker: "Get paid", big: "From R49 a month", line: "Quote, invoice and payment in one place. January is when new jobs get quoted. Be ready.", tone: "deep" });
    return out;
  }
  if (s.starter) {
    out.push({ kicker: `${name} on Yebo`, big: `Your first months`, line: `You joined Yebo in ${s.year}. Here is where you are so far.`, tone: "deep" });
    out.push({ kicker: "Quotes sent", big: String(s.quotesSent), line: s.quotesSent === 0 ? "Your first quote is one voice note away. January is when new jobs get quoted." : s.quotesSent === 1 ? "One quote out the door. That is how every busy year starts." : `${s.quotesSent} quotes out the door, worth ${formatRand(s.quotedCents)} in total.`, tone: "green" });
    if (s.accepted > 0) out.push({ kicker: "Clients who said yes", big: String(s.accepted), line: `Worth ${formatRand(s.acceptedCents)}. A great start.`, tone: "sun" });
    if (s.paidCents > 0) out.push({ kicker: "Paid and recorded", big: formatRand(s.paidCents), line: `${s.paymentsCount} payment${s.paymentsCount === 1 ? "" : "s"} recorded in Yebo.`, tone: "ink" });
    return out;
  }
  out.push({ kicker: `${name} on Yebo`, big: `Your ${s.year} in Yebo`, line: "A quick look at your year. Swipe.", tone: "deep" });
  out.push({ kicker: "Quotes sent", big: String(s.quotesSent), line: `Worth ${formatRand(s.quotedCents)} in total.`, tone: "green" });
  if (s.accepted > 0) out.push({ kicker: "Clients who said yes", big: String(s.accepted), line: `${s.acceptRate}% of your quotes were accepted, worth ${formatRand(s.acceptedCents)}.`, tone: "sun" });
  if (s.paidCents > 0) out.push({ kicker: "Paid and recorded in Yebo", big: formatRand(s.paidCents), line: `${s.paymentsCount} payment${s.paymentsCount === 1 ? "" : "s"} this year.`, tone: "ink" });
  if (s.biggest) out.push({ kicker: s.biggest.accepted ? "Your biggest accepted job" : "Your biggest quote", big: formatRand(s.biggest.cents), line: s.biggest.title ? s.biggest.title : "A serious job.", tone: "deep" });
  if (s.bestMonth) out.push({ kicker: "Your busiest month", big: s.bestMonth.label, line: `${s.bestMonth.count} quotes sent.`, tone: "green" });
  if (s.fastestAccept) out.push({ kicker: "Fastest yes", big: s.fastestAccept, line: s.typicalOpen ? `From sent to accepted. Clients usually open your quotes within ${s.typicalOpen}.` : "From sent to accepted.", tone: "sun" });
  else if (s.typicalOpen) out.push({ kicker: "Clients open fast", big: s.typicalOpen, line: "That is how long a typical quote waits before it is opened.", tone: "sun" });
  return out;
}
