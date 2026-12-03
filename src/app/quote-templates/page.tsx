import type { Metadata } from "next";
import Link from "next/link";
import InfoPage from "@/components/InfoPage";
import { H2, Related, Wrap, collectionLd, crumbs } from "@/components/SeoBits";
import { appUrl } from "@/lib/url";
import { GUIDES, TRADES } from "@/lib/seo-pages";

const title = "Quote templates for South African tradespeople | Yebo Invoices";
const description = "Plumber, electrician, painter, builder and more: what to put on your quote, with worked examples in rands. Then make it by voice in a minute.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/quote-templates" },
  openGraph: { type: "website", locale: "en_ZA", siteName: "Yebo Invoices", title, description, url: "/quote-templates" },
};

export default function QuoteTemplates() {
  const base = appUrl();
  const jsonLd = { "@context": "https://schema.org", "@graph": [crumbs([{ name: "Home", path: "/" }, { name: "Quote templates", path: "/quote-templates" }], base), collectionLd({ base, path: "/quote-templates", name: "Quote templates for South African tradespeople", description, items: TRADES.map((t) => ({ name: `${t.name} quote template`, path: `/quote-templates/${t.slug}` })) })] };
  return (
    <InfoPage jsonLd={jsonLd} eyebrow="Quote templates" title="A quote template for your trade" intro="Pick your trade to see what a clear quote includes, a worked example in rands and the mistakes to avoid. Written for South African tradespeople and small businesses.">
      <Wrap>
        <section>
          <H2>Choose your trade</H2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {TRADES.map((t) => (
              <li key={t.slug}>
                <Link href={`/quote-templates/${t.slug}`} className="block rounded-xl bg-white p-4 ring-1 ring-yebo-deep/10 transition hover:ring-yebo">
                  <span className="block text-base font-extrabold text-yebo-deep">{t.name} quote</span>
                  <span className="mt-1 block text-sm leading-6 text-yebo-deep/65">{t.job} quotes, with an example</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <Related guides={GUIDES.map((g) => g.slug)} />
      </Wrap>
    </InfoPage>
  );
}
