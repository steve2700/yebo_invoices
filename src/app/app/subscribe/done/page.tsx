import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { hasAccess } from "@/lib/access";
import { loadSubscription } from "@/lib/subscription";
import { confirmPaystackReturn } from "@/lib/paystack-billing";
import Refresher from "./Refresher";
import { PLANS, isPlanId } from "@/lib/plans";

export const dynamic = "force-dynamic";

// Where PayFast sends the owner after they pay. This page only ever trusts our own records: it moves on
// as soon as PayFast's verified confirmation has switched the plan on.
export default async function SubscribeDone({ searchParams }: { searchParams: Promise<{ onboarding?: string; reference?: string; trxref?: string }> }) {
  const sp = await searchParams;
  let onboarding = sp.onboarding;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const ref = sp.reference ?? sp.trxref;
  if (ref) {
    const { data: biz } = await supabase.from("businesses").select("id").maybeSingle();
    if (biz) {
      const back = await confirmPaystackReturn(ref, biz.id);
      if (back.onboarding) onboarding = "1";
    }
  }

  const sub = await loadSubscription(supabase);
  if (hasAccess(sub)) {
    // Tells Google Analytics about the payment once (plan, price and payment reference only).
    const planId = String((sub as { plan?: unknown } | null)?.plan ?? "");
    const paidTag = ref && isPlanId(planId) ? `paid=${planId}&v=${PLANS[planId].priceRand}&tx=${encodeURIComponent(ref)}` : "";
    redirect(onboarding ? `/app/onboarding/welcome${paidTag ? "?" + paidTag : ""}` : `/app?subscribed=1${paidTag ? "&" + paidTag : ""}`);
  }

  return (
    <main className="grid min-h-[70vh] place-items-center px-5 py-12">
      <section className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-xl ring-1 ring-black/5">
        <h1 className="pop-in text-2xl font-extrabold tracking-tight text-ink">Thank you</h1>
        <p className="mt-3 text-base leading-7 text-ink/75">We are confirming your payment. This usually takes a few seconds.</p>
        <Refresher />
        <Link href="/app/subscribe" className="mt-6 inline-block text-sm font-bold text-ink/50 underline underline-offset-2">Back to the plans</Link>
      </section>
    </main>
  );
}
