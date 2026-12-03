import Link from "next/link";
import { GUIDES, TRADES } from "@/lib/seo-pages";

// A strip on the public pages that leads to the quote templates and guides, so visitors and search engines can find them from anywhere.
export default function ExploreSection({ tone = "white" }: { tone?: "white" | "chalk" }) {
  return (
    <section aria-labelledby="explore-heading" className={`px-5 py-16 sm:px-8 sm:py-20 lg:px-12 ${tone === "chalk" ? "bg-yebo-chalk" : "bg-white"}`}>
      <div className="mx-auto max-w-7xl text-yebo-deep">
        <p className="text-xs font-extrabold uppercase tracking-[.2em] text-yebo">Free help for tradespeople</p>
        <h2 id="explore-heading" className="mt-3 max-w-3xl text-balance text-3xl font-extrabold leading-[1.02] tracking-[-.045em] sm:text-5xl">A quote template for your trade</h2>
        <p className="mt-4 max-w-2xl text-pretty text-base leading-7 text-yebo-deep/70">What to put on the quote, a worked example in rands and the mistakes to avoid. Pick your trade, then make the real thing on Yebo in a minute.</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {TRADES.map((t) => (
            <li key={t.slug}>
              <Link href={`/quote-templates/${t.slug}`} className="inline-flex min-h-11 items-center rounded-full bg-yebo-chalk px-4 text-sm font-bold text-yebo-deep ring-1 ring-yebo-deep/10 transition hover:bg-white hover:ring-yebo">{t.name}</Link>
            </li>
          ))}
        </ul>
        <h3 className="mt-10 text-sm font-extrabold uppercase tracking-[.16em] text-yebo-deep/60">Short guides</h3>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {GUIDES.map((g) => (
            <li key={g.slug}>
              <Link href={`/guides/${g.slug}`} className="block h-full rounded-2xl bg-yebo-chalk p-5 text-sm font-extrabold leading-6 text-yebo-deep ring-1 ring-yebo-deep/10 transition hover:bg-white hover:ring-yebo">{g.title}</Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm font-bold"><Link className="text-yebo underline underline-offset-4" href="/quote-templates">All quote templates</Link> · <Link className="text-yebo underline underline-offset-4" href="/guides">All guides</Link> · <Link className="text-yebo underline underline-offset-4" href="/prices">Price guides</Link></p>
      </div>
    </section>
  );
}
