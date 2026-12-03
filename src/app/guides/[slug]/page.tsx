import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InfoPage from "@/components/InfoPage";
import { Checklist, Faqs, H2, MakeItInYebo, OtherTrades, Related, Toc, Updated, Wrap, articleLd, crumbs, faqLd, slugify } from "@/components/SeoBits";
import { GUIDES, guideBySlug } from "@/lib/seo-pages";
import { appUrl } from "@/lib/url";

export const dynamicParams = false;
export const generateStaticParams = () => GUIDES.map((g) => ({ slug: g.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = guideBySlug((await params).slug);
  if (!g) return {};
  const title = `${g.title} | Yebo Invoices`;
  const path = `/guides/${g.slug}`;
  return { title, description: g.description, alternates: { canonical: path }, openGraph: { type: "article", locale: "en_ZA", siteName: "Yebo Invoices", title, description: g.description, url: path } };
}

export default async function GuidePage({ params }: Props) {
  const g = guideBySlug((await params).slug);
  if (!g) notFound();
  const base = appUrl();
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      crumbs([{ name: "Home", path: "/" }, { name: "Guides", path: "/guides" }, { name: g.title, path: `/guides/${g.slug}` }], base),
      articleLd({ base, path: `/guides/${g.slug}`, headline: g.h1, description: g.description }),
      faqLd(g.faqs),
    ],
  };
  return (
    <InfoPage eyebrow="Guide" title={g.h1} intro={g.intro} jsonLd={jsonLd}>
      <Wrap>
        <Updated />
        <Toc items={g.sections.map((s) => s.h)} />
        {g.sections.map((s) => (
          <section key={s.h}>
            <H2 id={slugify(s.h)}>{s.h}</H2>
            {s.p?.map((p) => <p key={p} className="mt-3 text-base leading-7 text-yebo-deep/80">{p}</p>)}
            {s.bullets && <Checklist items={s.bullets} />}
            {s.copy && (
              <div className="mt-5 flex flex-col gap-4">
                {s.copy.map((c) => (
                  <figure key={c.label} className="rounded-2xl bg-white p-5 ring-1 ring-yebo-deep/10">
                    <figcaption className="text-xs font-extrabold uppercase tracking-[.14em] text-yebo">{c.label}</figcaption>
                    <blockquote className="mt-2 text-base leading-7 text-yebo-deep">{c.text}</blockquote>
                  </figure>
                ))}
              </div>
            )}
          </section>
        ))}
        <MakeItInYebo job="" />
        <section>
          <H2>Quick questions</H2>
          <Faqs faqs={g.faqs} />
        </section>
        <Related guides={g.related} trades={g.trades} />
        <OtherTrades exclude="" />
      </Wrap>
    </InfoPage>
  );
}
