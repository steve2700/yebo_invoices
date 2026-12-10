import Link from "next/link";

// A card on the home screen that points to Yebo Wrapped. It shows until the end of January 2027, then disappears by itself.
export default function WrappedCard() {
  if (Date.now() > Date.parse("2027-01-31T22:00:00Z")) return null;
  return (
    <section className="mb-4 rounded-2xl bg-yebo-deep p-5 text-white sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="text-[11px] font-extrabold uppercase tracking-[.18em] text-yebo-sun">Yebo Wrapped</p>
          <p className="mt-1 text-xl font-extrabold leading-snug">Your 2026 on Yebo is ready</p>
          <p className="mt-1 text-sm text-white/75">Swipe through your year, then share it.</p>
        </div>
        <Link href="/app/wrapped" className="rounded-full bg-lime px-5 py-3 text-sm font-extrabold text-yebo-deep">See my year →</Link>
      </div>
    </section>
  );
}
