import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import InfoPage from "@/components/InfoPage";
import { Checklist, Faqs, H2, OtherTrades, Related, Toc, Wrap, articleLd, crumbs, faqLd, slugify } from "@/components/SeoBits";
import { JoinPromo, OtherPrices, Quick, Sources, Table } from "@/components/PriceBits";
import { PRICES_UPDATED, PRICES_UPDATED_LABEL, PRICE_GUIDES, guideBySlugPrice } from "@/lib/price-guides";
import { tradeBySlug } from "@/lib/seo-pages";
import { appUrl } from "@/lib/url";

export const dynamicParams = false;
export const generateStaticParams = () => PRICE_GUIDES.map((g) => ({ slug: g.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = guideBySlugPrice((await params).slug);
  if (!g) return {};
  const title = `${g.title} | Yebo Invoices`;
  const path = `/prices/${g.slug}`;
  return { title, description: g.description, alternates: { canonical: path }, openGraph: { type: "article", locale: "en_ZA", siteName: "Yebo Invoices", title, description: g.description, url: path } };
}

export default async function PricePage({ params }: Props) {
  const g = guideBySlugPrice((await params).slug);
  if (!g) notFound();
  const base = appUrl();
  const path = `/prices/${g.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      crumbs([{ name: "Home", path: "/" }, { name: "Price guides", path: "/prices" }, { name: g.short, path }], base),
      { ...articleLd({ base, path, headline: g.h1, description: g.description }), datePublished: g.checked ?? PRICES_UPDATED, dateModified: g.checked ?? PRICES_UPDATED },
      faqLd(g.faqs),
    ],
  };
  const hWatch = "What to watch out for";
  const hFaq = "Common questions";
  const toc = [...g.tables.map((t) => t.h), ...g.blocks.map((b) => b.h), hWatch, hFaq, "Where these figures come from"];
  const quote = g.quote ? tradeBySlug(g.quote) : undefined;
  return (
    <InfoPage eyebrow="Price guide" title={g.h1} intro={g.intro} jsonLd={jsonLd}>
      <Wrap>
        <p className="text-sm text-yebo-deep/60">Written by the Yebo Invoices team. Figures checked against the sources below on <time dateTime={g.checked ?? PRICES_UPDATED}>{g.checkedLabel ?? PRICES_UPDATED_LABEL}</time>.</p>
        <Quick text={g.quick} />
        <Toc items={toc} />
        {g.tables.map((t) => (
          <section key={t.h} id={slugify(t.h)} className="scroll-mt-24">
            <Table t={t} />
          </section>
        ))}
        {g.blocks.map((b) => (
          <section key={b.h}>
            <H2 id={slugify(b.h)}>{b.h}</H2>
            {b.p?.map((p) => <p key={p} className="mt-3 text-base leading-7 text-yebo-deep/80">{p}</p>)}
            {b.bullets && <Checklist items={b.bullets} />}
          </section>
        ))}
        <section>
          <H2 id={slugify(hWatch)}>{hWatch}</H2>
          <Checklist items={g.watch} />
          {quote && (
            <p className="mt-5 text-base leading-7 text-yebo-deep/75">Do this work yourself? See the <Link className="font-bold text-yebo underline underline-offset-4" href={`/quote-templates/${quote.slug}`}>{quote.name.toLowerCase()} quote template</Link> for what to put on your own quote.</p>
          )}
        </section>
        <JoinPromo job={g.join.job} line={g.join.line} />
        <section>
          <H2 id={slugify(hFaq)}>{hFaq}</H2>
          <Faqs faqs={g.faqs} />
        </section>
        <Sources sources={g.sources} />
        <OtherPrices exclude={g.slug} slugs={g.related} />
        <Related guides={["what-to-put-on-a-quote", "how-to-ask-for-a-deposit"]} />
        <OtherTrades exclude="" />
      </Wrap>
    </InfoPage>
  );
}
