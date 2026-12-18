import { createAdminClient } from "@/lib/supabase/admin";
import { appUrl } from "@/lib/url";
import { formatRand } from "@/lib/money";
import { greetingName } from "@/lib/names";
import { isEmail, renderEmail, sendEmail } from "@/lib/email";
import { billingEnforced, hasAccess } from "@/lib/access";
import { southAfricaDate } from "@/lib/time";
import { payCheckCandidates, payCheckToken } from "@/lib/payment-check";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const MAX_EMAILS_PER_RUN = 100;

// Runs once a day (see vercel.json). Asks each owner, by email, about ONE unpaid quote or invoice that looks old enough
// that the money may have arrived without being recorded. The email has a button that opens a confirm page (no login).
// Rules: one email per business every 3 days, the same document at most every 7 days and at most 3 times.
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) return new Response("Unauthorized", { status: 401 });
  let admin: ReturnType<typeof createAdminClient>;
  try { admin = createAdminClient(); } catch (error) { console.error("[pay-check] admin client unavailable:", error); return new Response("Not configured", { status: 503 }); }

  const items = await payCheckCandidates(admin, southAfricaDate(), "email");
  const result = { candidates: items.length, sent: 0, skipped: 0 };
  if (!items.length) return Response.json(result);

  const recent = await admin.from("payment_checks").select("business_id").gte("asked_at", new Date(Date.now() - 3 * 86400000).toISOString());
  const recentlyAsked = new Set((recent.data ?? []).map((r) => r.business_id as string));
  const byBusiness = new Map<string, typeof items>();
  for (const item of items) byBusiness.set(item.businessId, [...(byBusiness.get(item.businessId) ?? []), item]);

  for (const [businessId, list] of byBusiness) {
    if (result.sent >= MAX_EMAILS_PER_RUN) break;
    if (recentlyAsked.has(businessId)) { result.skipped++; continue; }
    const { data: business } = await admin.from("businesses").select("id,name,email,brand_color").eq("id", businessId).maybeSingle();
    if (!business || !isEmail(business.email)) { result.skipped++; continue; }
    if (billingEnforced()) {
      const { data: sub } = await admin.from("subscriptions").select("status,plan,current_period_end").eq("business_id", businessId).maybeSingle();
      if (!hasAccess(sub)) { result.skipped++; continue; }
    }
    const top = list[0];
    const first = greetingName(top.client);
    const more = list.length - 1;
    const url = `${appUrl()}/pay-check?d=${top.id}&t=${payCheckToken(top.id)}`;
    const sent = await sendEmail({
      to: business.email.trim(),
      fromName: "Yebo Invoices",
      idempotencyKey: `pay-check/${top.id}/${top.asked}`,
      subject: `Did ${first} pay you?`,
      html: renderEmail({
        brandColor: business.brand_color,
        heading: `Did ${first} pay you?`,
        intro: `${top.type === "invoice" ? "Invoice" : "Quote"} ${top.number} for ${top.client} ${top.sinceLabel}, and Yebo still shows ${formatRand(top.balanceCents)} as unpaid. If the money has reached you, record it now. It takes five seconds and stops Yebo from chasing someone who already paid.`,
        rows: [[top.type === "invoice" ? "Invoice" : "Quote", top.number], ["Still showing as unpaid", formatRand(top.balanceCents)]],
        note: more > 0 ? `${more} more ${more === 1 ? "document looks" : "documents look"} the same. You will see them on your Yebo home screen.` : null,
        buttonLabel: "Yes, I was paid",
        buttonUrl: url,
        footer: "Not paid yet? Just ignore this email. We will ask again in a week.",
      }),
    });
    if (!sent) { result.skipped++; continue; }
    const { error } = await admin.from("payment_checks").insert({ document_id: top.id, business_id: businessId, channel: "email" });
    if (error) console.error("[pay-check] could not remember the question:", error.message);
    result.sent++;
  }
  return Response.json(result);
}
