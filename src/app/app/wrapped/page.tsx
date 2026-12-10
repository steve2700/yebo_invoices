import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { computeWrapped, buildSlides, type WDoc, type WPay, type WEvent } from "@/lib/wrapped";
import { formatRand } from "@/lib/money";
import WrappedDeck from "./WrappedDeck";

export const metadata: Metadata = { title: "Your year on Yebo", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const YEAR = 2026;

export default async function WrappedPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const { data: biz } = await supabase.from("businesses").select("id,name").eq("owner_id", user.id).maybeSingle();
  if (!biz) redirect("/app");

  const since = `${YEAR - 1}-12-30T00:00:00Z`;
  const [docs, pays, evs] = await Promise.all([
    supabase.from("documents").select("id,type,status,total_cents,created_at,title").eq("business_id", biz.id).gte("created_at", since).limit(5000),
    supabase.from("payments").select("document_id,amount_cents,paid_at").gte("paid_at", since).limit(5000),
    supabase.from("events").select("document_id,type,created_at").in("type", ["sent", "viewed", "accepted"]).gte("created_at", since).limit(20000),
  ]);
  const stats = computeWrapped((docs.data ?? []) as WDoc[], (pays.data ?? []) as WPay[], (evs.data ?? []) as WEvent[], YEAR);
  const slides = buildSlides(biz.name, stats);
  const summary = [
    { label: "Quotes sent", value: String(stats.quotesSent) },
    { label: stats.accepted ? "Said yes" : "Paid in Yebo", value: stats.accepted ? String(stats.accepted) : formatRand(stats.paidCents) },
    { label: stats.paidCents ? "Paid in Yebo" : "Quoted", value: stats.paidCents ? formatRand(stats.paidCents) : formatRand(stats.quotedCents) },
  ];
  return <WrappedDeck business={biz.name} year={YEAR} slides={slides} summary={summary} starter={stats.starter} zero={stats.quotesSent === 0} />;
}
