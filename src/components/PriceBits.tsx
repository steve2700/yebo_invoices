import Link from "next/link";
import { PRICE_GUIDES, nbsp, type PriceTable, type Source } from "@/lib/price-guides";
import { H2 } from "@/components/SeoBits";

export function Quick({ text }: { text: string }) {
  return (
    <aside aria-label="Quick answer" className="rounded-2xl border-l-4 border-yebo bg-yebo-chalk p-5 sm:p-6">
      <p className="text-xs font-extrabold uppercase tracking-[.16em] text-yebo">The short answer</p>
      <p className="mt-2 text-lg font-semibold leading-8 text-yebo-deep">{nbsp(text)}</p>
    </aside>
  );
}

export function Table({ t }: { t: PriceTable }) {
  const labels = t.head;
  const hasNote = t.head.length === 3;
  const plain = "before:hidden";
  const cell = "block px-4 py-1.5 align-top before:mb-0.5 before:block before:text-[11px] before:font-bold before:uppercase before:tracking-wider before:text-yebo-deep/50 before:content-[attr(data-label)] sm:table-cell sm:py-3 sm:before:hidden";
  return (
    <div>
      <h3 className="text-xl font-extrabold tracking-[-.02em] text-yebo-deep">{t.h}</h3>
      {t.intro && <p className="mt-2 text-base leading-7 text-yebo-deep/75">{nbsp(t.intro)}</p>}
      <div className="mt-4 overflow-hidden rounded-2xl bg-white ring-1 ring-yebo-deep/10">
        <table className="w-full text-left">
          <thead className="hidden bg-yebo-deep text-white sm:table-header-group">
            <tr>
              {labels.map((l) => (<th key={l} scope="col" className="px-4 py-3 text-xs font-extrabold uppercase tracking-wider">{l}</th>))}
            </tr>
          </thead>
          <tbody>
            {t.rows.map((r) => (
              <tr key={r.item} className="block border-b border-yebo-deep/10 py-2 last:border-0 sm:table-row sm:py-0">
                <th scope="row" className={`${cell} ${plain} pt-2 text-base font-extrabold text-yebo-deep sm:w-[34%] sm:pt-3 sm:text-sm`}>{nbsp(r.item)}</th>
                <td data-label={labels[1]} className={`${cell} text-sm font-bold tabular-nums text-yebo-deep sm:w-[28%]`}>{nbsp(r.range)}</td>
                {hasNote && <td className={`${cell} ${plain} pb-2 text-sm leading-6 text-yebo-deep/70 sm:pb-3`}>{r.note ? nbsp(r.note) : ""}</td>}
                {!hasNote && r.note && <td className={`${cell} ${plain} pb-2 text-sm leading-6 text-yebo-deep/70 sm:pb-3`}>{nbsp(r.note)}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {t.foot && <p className="mt-2 text-xs leading-5 text-yebo-deep/60">{nbsp(t.foot)}</p>}
    </div>
  );
}

export function Sources({ sources }: { sources: Source[] }) {
  return (
    <section aria-label="Where these figures come from">
      <H2 id="sources">Where these figures come from</H2>
      <p className="mt-3 text-base leading-7 text-yebo-deep/75">These are ranges published by other South African websites, not Yebo prices and not a quote. Sources often disagree, and prices change, so use them to know what is normal, then get 2 or 3 quotes for your own job.</p>
      <ul className="mt-4 flex flex-col gap-2">
        {sources.map((s) => (
          <li key={s.url}><a className="text-sm font-bold text-yebo underline underline-offset-4" href={s.url} target="_blank" rel="noopener noreferrer nofollow">{s.name}</a></li>
        ))}
      </ul>
    </section>
  );
}

export function JoinPromo({ job, line }: { job: string; line: string }) {
  return (
    <section aria-label="Join Yebo Invoices" className="rounded-3xl bg-yebo-deep p-6 text-white sm:p-10">
      <p className="text-xs font-extrabold uppercase tracking-[.18em] text-lime">Do you do {job}?</p>
      <h2 className="mt-3 text-balance text-3xl font-extrabold leading-[1.02] tracking-[-.04em] sm:text-5xl">Run your own business? Join Yebo Invoices.</h2>
      <p className="mt-4 max-w-xl text-base leading-7 text-white/80">{line}</p>
      <ul className="mt-5 flex flex-col gap-2 text-sm font-semibold text-white/90">
        {["Say the job out loud and get a clean quote with your logo", "See when your client opens it", "Get paid by card or instant EFT", "From R49 a month, cancel any time"].map((t) => (
          <li key={t} className="flex items-start gap-2"><span aria-hidden="true" className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-lime text-xs font-black text-ink">✓</span>{t}</li>
        ))}
      </ul>
      <Link href="/login" className="mt-7 inline-flex min-h-14 w-full items-center justify-center rounded-xl bg-lime px-8 py-4 text-lg font-extrabold text-ink transition hover:brightness-95 sm:w-auto">Join Yebo Invoices</Link>
    </section>
  );
}

export function OtherPrices({ exclude, slugs }: { exclude?: string; slugs?: string[] }) {
  const list = PRICE_GUIDES.filter((g) => g.slug !== exclude && (!slugs || slugs.includes(g.slug)));
  return (
    <section aria-label="More price guides">
      <H2 id="more-price-guides">More price guides</H2>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {list.map((g) => (
          <li key={g.slug}><Link className="block rounded-xl bg-white p-4 text-sm font-bold text-yebo-deep ring-1 ring-yebo-deep/10 transition hover:ring-yebo" href={`/prices/${g.slug}`}>{g.short}</Link></li>
        ))}
      </ul>
    </section>
  );
}
