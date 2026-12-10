"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { adminList, isAdminEmail } from "@/lib/admin-stats";
import { loadAdminData } from "@/lib/admin-data";
import { sendEmail, isEmail } from "@/lib/email";
import { appUrl } from "@/lib/url";
import { THANKS_CAMPAIGN, THANKS_SUBJECT, thanksEmail } from "@/lib/thanks";

const BATCH = 40;

// The admin layout guards the page, but actions are separate requests, so they check again.
async function requireAdmin() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user || !isAdminEmail(user.email, adminList())) throw new Error("Not allowed");
  return user;
}

export async function sendTest() {
  const user = await requireAdmin();
  const to = user.email ?? "";
  const ok = isEmail(to) && (await sendEmail({ to, subject: "[TEST] " + THANKS_SUBJECT, html: thanksEmail("Your Business", appUrl()), fromName: "Yebo Invoices" }));
  redirect("/admin/thanks?test=" + (ok ? "ok" : "fail"));
}

export async function sendBatch(formData: FormData) {
  await requireAdmin();
  if (String(formData.get("confirm") ?? "").trim().toUpperCase() !== "SEND") redirect("/admin/thanks?err=confirm");
  const d = await loadAdminData();
  const admin = createAdminClient();
  const { data: done, error } = await admin.from("campaign_sends").select("business_id").eq("campaign", THANKS_CAMPAIGN).eq("channel", "email");
  if (error) redirect("/admin/thanks?err=table");
  const already = new Set((done ?? []).map((r: { business_id: string }) => r.business_id));
  const todo = d.businesses.filter((b) => !already.has(b.id)).map((b) => ({ b, to: (b.email || d.userEmail.get(b.owner_id) || "").trim() })).filter((x) => isEmail(x.to)).slice(0, BATCH);

  let sent = 0, failed = 0;
  for (const { b, to } of todo) {
    // Claim first. If two clicks race, only one wins the insert, so nobody gets two emails.
    const claim = await admin.from("campaign_sends").insert({ campaign: THANKS_CAMPAIGN, business_id: b.id, channel: "email" });
    if (claim.error) continue;
    const ok = await sendEmail({ to, subject: THANKS_SUBJECT, html: thanksEmail(b.name, appUrl()), fromName: "Yebo Invoices", idempotencyKey: `${THANKS_CAMPAIGN}-${b.id}` });
    if (ok) sent++; else { failed++; await admin.from("campaign_sends").delete().eq("campaign", THANKS_CAMPAIGN).eq("business_id", b.id).eq("channel", "email"); }
    await new Promise((r) => setTimeout(r, 250));
  }
  redirect(`/admin/thanks?sent=${sent}&failed=${failed}`);
}
