import { createClient } from "@/lib/supabase/server";
import { formatRand } from "@/lib/money";
import { southAfricaDate } from "@/lib/time";
import { greetingName } from "@/lib/names";
import SubmitButton from "@/components/SubmitButton";
import { payCheckCandidates } from "@/lib/payment-check";
import { recordPayment } from "./documents/actions";
import { notYet } from "./pay-check-actions";

// Home screen: "Did they pay you?" Old unpaid invoices and accepted quotes, with one-tap buttons so nobody has to open each one.
// Any failure shows nothing, never a broken page.
export default async function PaymentCheck() {
  try {
    const sb = await createClient();
    const items = (await payCheckCandidates(sb, southAfricaDate(), "home", 60)).slice(0, 2);
    if (!items.length) return null;
    return (
      <div className="bg-paper px-4 pt-4 sm:px-6 lg:px-8">
        <section aria-label="Did they pay you?" className="mx-auto max-w-6xl rounded-2xl border border-yebo/40 bg-white p-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink/50">Did they pay you?</p>
          <ul className="mt-2 divide-y divide-ink/10">
            {items.map((i) => (
              <li key={i.id} className="py-3">
                <p className="text-sm font-bold">{greetingName(i.client)} · {i.type === "invoice" ? "invoice" : "quote"} {i.number} · {formatRand(i.oneTapCents)}</p>
                <p className="text-xs text-ink/55">{i.type === "invoice" ? "Invoice" : "Quote"} {i.sinceLabel}. Still showing as unpaid.</p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <form action={recordPayment}>
                    <input type="hidden" name="id" value={i.id} /><input type="hidden" name="method" value="eft" /><input type="hidden" name="back" value="/app" />
                    <SubmitButton pendingLabel="Recording…" className="inline-flex min-h-11 items-center rounded-xl bg-yebo px-4 text-sm font-bold text-white hover:bg-yebo-deep">Paid by EFT</SubmitButton>
                  </form>
                  <form action={recordPayment}>
                    <input type="hidden" name="id" value={i.id} /><input type="hidden" name="method" value="cash" /><input type="hidden" name="back" value="/app" />
                    <SubmitButton pendingLabel="Recording…" className="inline-flex min-h-11 items-center rounded-xl border-2 border-ink/15 px-4 text-sm font-bold text-ink hover:bg-paper">Paid cash</SubmitButton>
                  </form>
                  <form action={notYet}>
                    <input type="hidden" name="id" value={i.id} />
                    <SubmitButton pendingLabel="…" className="inline-flex min-h-11 items-center rounded-xl px-3 text-sm font-bold text-ink/55 hover:bg-paper">Not yet</SubmitButton>
                  </form>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    );
  } catch {
    return null;
  }
}
