import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InfoPage from "@/components/InfoPage";
import { articleLd, Checklist, crumbs, ExampleQuote, Faqs, faqLd, H2, MakeItInYebo, OtherTrades, Related, Reuse, slugify, Toc, Updated, Wrap } from "@/components/SeoBits";
import { TRADES, tradeBySlug } from "@/lib/seo-pages";
import { appUrl } from "@/lib/url";

export const dynamicParams = false;
export const generateStaticParams = () => TRADES.map((t) => ({ trade: t.slug }));

type Props = { params: Promise<{ trade: string }> };

const metaFor = (t: NonNullable<ReturnType<typeof tradeBySlug>>) => ({
  title: `${t.name} quote template for South Africa | Yebo Invoices`,
  description: `What to put on a ${t.job} quote in South Africa: questions to ask the client, how to price the job, a worked example in rands and wording you can reuse.`,
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = tradeBySlug((await params).trade);
  if (!t) return {};
  const { title, description } = metaFor(t);
  const path = `/quote-templates/${t.slug}`;
  return { title, description, alternates: { canonical: path }, openGraph: { type: "article", locale: "en_ZA", siteName: "Yebo Invoices", title, description, url: path } };
}

export default async function TradePage({ params }: Props) {
  const t = tradeBySlug((await params).trade);
  if (!t) notFound();
  const base = appUrl();
  const path = `/quote-templates/${t.slug}`;
  const { title, description } = metaFor(t);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      crumbs([{ name: "Home", path: "/" }, { name: "Quote templates", path: "/quote-templates" }, { name: `${t.name} quote`, path }], base),
      articleLd({ base, path, headline: `${t.name} quote template for South Africa`, description, about: `${t.job} quotes` }),
      faqLd(t.faqs),
    ],
  };
  void title;
  const h = {
    ask: `Questions to ask before you quote`,
    inc: `What a good ${t.job} quote includes`,
    price: `How to price a ${t.job} job`,
    ex: `An example you can copy`,
    out: `What to write down as not included`,
    mist: `Mistakes that cost ${t.plural} money`,
    faq: `Questions ${t.plural} ask`,
  };
  const toc = [h.ask, h.inc, h.price, h.ex, h.out, h.mist, h.faq];
  return (
    <InfoPage eyebrow="Quote template" title={`${t.name} quote template for South Africa`} intro={t.intro} jsonLd={jsonLd}>
      <Wrap>
        <Updated />
        <Toc items={toc} />
        <section>
          <H2 id={slugify(h.ask)}>{h.ask}</H2>
          <p className="mt-3 text-base leading-7 text-yebo-deep/75">A few questions before you price save you a second visit and a wrong number.</p>
          <Checklist items={t.askClient} />
        </section>
        <section>
          <H2 id={slugify(h.inc)}>{h.inc}</H2>
          <Checklist items={t.include} />
        </section>
        <section>
          <H2 id={slugify(h.price)}>{h.price}</H2>
          {t.pricing.map((p) => <p key={p} className="mt-3 text-base leading-7 text-yebo-deep/80">{p}</p>)}
        </section>
        <section>
          <H2 id={slugify(h.ex)}>{h.ex}</H2>
          <p className="mt-3 text-base leading-7 text-yebo-deep/75">Here is how the same job looks when every line is clear. Swap in your own items and prices.</p>
          <ExampleQuote title={t.example.title} lines={t.example.lines} job={t.job} />
          {t.real && (
            <>
              <p className="mt-8 text-base leading-7 text-yebo-deep/75">And here is a real one, sent to a client from Yebo.</p>
              <ExampleQuote title={t.real.title} lines={t.real.lines} job={t.job} badge="Real quote" foot={t.real.note} />
            </>
          )}
          <Reuse text={t.terms} />
        </section>
        <section>
          <H2 id={slugify(h.out)}>{h.out}</H2>
          <p className="mt-3 text-base leading-7 text-yebo-deep/75">One line of exclusions saves the awkward call later. For {t.job} work, these are worth stating:</p>
          <Checklist items={t.leaveOut} />
        </section>
        <section>
          <H2 id={slugify(h.mist)}>{h.mist}</H2>
          <Checklist items={t.mistakes} />
        </section>
        <MakeItInYebo job={t.job} />
        <section>
          <H2 id={slugify(h.faq)}>{h.faq}</H2>
          <Faqs faqs={t.faqs} />
        </section>
        <Related trades={t.related} guides={["what-to-put-on-a-quote", "how-to-ask-for-a-deposit", "chase-an-unpaid-invoice"]} />
        <OtherTrades exclude={t.slug} />
      </Wrap>
    </InfoPage>
  );
}
