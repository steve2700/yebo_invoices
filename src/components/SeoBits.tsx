import Link from "next/link";
import JoinBar from "@/components/JoinBar";
import { GUIDES, TRADES, UPDATED, UPDATED_LABEL, rand, type Faq, type Line } from "@/lib/seo-pages";

export const Wrap = ({ children }: { children: React.ReactNode }) => (
  <div className="mx-auto flex max-w-3xl flex-col gap-12 px-5 py-12 sm:px-8 sm:py-16">
    {children}
    <div aria-hidden="true" className="h-12" />
    <JoinBar />
  </div>
);

export const H2 = ({ children, id }: { children: React.ReactNode; id?: string }) => (
  <h2 id={id} className="scroll-mt-24 text-balance text-2xl font-extrabold leading-tight tracking-[-.03em] text-yebo-deep sm:text-3xl">{children}</h2>
);

export const slugify = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// "On this page" links to each section, so people and search engines can jump straight to the part they need.
export function Toc({ items }: { items: string[] }) {
  return (
    <nav aria-label="On this page" className="rounded-2xl bg-yebo-chalk p-5">
      <p className="text-xs font-extrabold uppercase tracking-[.16em] text-yebo">On this page</p>
      <ol className="mt-3 flex flex-col gap-2 text-sm font-semibold text-yebo-deep">
        {items.map((t) => (<li key={t}><a className="underline decoration-yebo/30 underline-offset-4 hover:decoration-yebo" href={`#${slugify(t)}`}>{t}</a></li>))}
      </ol>
    </nav>
  );
}

export const Updated = () => (
  <p className="text-sm text-yebo-deep/60">Written by the Yebo Invoices team. Last updated <time dateTime={UPDATED}>{UPDATED_LABEL}</time>.</p>
);

export function Checklist({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 flex flex-col gap-3">
      {items.map((t) => (
        <li key={t} className="flex items-start gap-3 text-base leading-7 text-yebo-deep/85">
          <span aria-hidden="true" className="mt-2 size-2.5 shrink-0 rounded-sm bg-yebo" />
          {t}
        </li>
      ))}
    </ul>
  );
}

// A sample quote with example amounts. It says so on the card, so nobody mistakes it for a price list.
export function ExampleQuote({ title, lines, job, badge = "Example", foot }: { title: string; lines: Line[]; job: string; badge?: string; foot?: string }) {
  const total = lines.reduce((sum, [, n]) => sum + n, 0);
  return (
    <figure className="mt-6 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-yebo-deep/10">
      <figcaption className="flex items-center justify-between gap-3 bg-yebo-deep px-5 py-3 text-white">
        <span className="text-sm font-extrabold">{title}</span>
        <span className="shrink-0 rounded bg-yebo-sun px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-yebo-deep">{badge}</span>
      </figcaption>
      <table className="w-full text-left">
        <caption className="sr-only">{badge}: {job} quote with amounts</caption>
        <thead className="sr-only"><tr><th>Item</th><th>Amount</th></tr></thead>
        <tbody>
          {lines.map(([label, n]) => (
            <tr key={label} className="border-b border-yebo-deep/10">
              <td className="px-5 py-3 text-sm font-semibold text-yebo-deep">{label}</td>
              <td className="px-5 py-3 text-right text-sm tabular-nums text-yebo-deep/80">{rand(n)}</td>
            </tr>
          ))}
          <tr>
            <td className="px-5 py-3 text-base font-black text-yebo-deep">Total</td>
            <td className="px-5 py-3 text-right text-base font-black tabular-nums text-yebo-deep">{rand(total)}</td>
          </tr>
        </tbody>
      </table>
      <p className="bg-yebo-chalk px-5 py-3 text-xs leading-5 text-yebo-deep/65">{foot ?? "Example amounts only, to show the layout. Use your own prices. Add VAT as a separate line if you are VAT registered."}</p>
    </figure>
  );
}

export function Faqs({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="mt-5 divide-y divide-yebo-deep/10 rounded-2xl bg-white ring-1 ring-yebo-deep/10">
      {faqs.map((f) => (
        <details key={f.q} className="group p-5">
          <summary className="cursor-pointer list-none text-base font-extrabold text-yebo-deep marker:hidden">{f.q}</summary>
          <p className="mt-2 text-base leading-7 text-yebo-deep/75">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function MakeItInYebo({ job }: { job: string }) {
  return (
    <section aria-label="Make this quote on Yebo" className="rounded-2xl bg-yebo-deep p-6 text-white sm:p-8">
      <p className="text-xs font-extrabold uppercase tracking-[.18em] text-lime">Skip the typing</p>
      <h2 className="mt-2 text-balance text-2xl font-extrabold leading-tight tracking-[-.03em] sm:text-3xl">Say the {job ? `${job} job` : "job"} out loud. Yebo writes the quote.</h2>
      <p className="mt-3 max-w-xl text-base leading-7 text-white/80">Record a voice note, check the draft, and send a clean quote with your logo to your client&apos;s WhatsApp. You see when they open it, and they can pay by card or instant EFT. Plans start at R49 a month, and you can cancel any time.</p>
      <Link href="/login" className="mt-5 inline-flex min-h-12 items-center justify-center rounded-md bg-lime px-6 py-3 text-sm font-extrabold text-ink transition hover:brightness-95">Make your first quote</Link>
    </section>
  );
}

export function Related({ trades = [], guides = [] }: { trades?: string[]; guides?: string[] }) {
  const t = TRADES.filter((x) => trades.includes(x.slug));
  const g = GUIDES.filter((x) => guides.includes(x.slug));
  if (!t.length && !g.length) return null;
  const card = "block rounded-xl bg-white p-4 text-sm font-bold text-yebo-deep ring-1 ring-yebo-deep/10 transition hover:ring-yebo";
  return (
    <section aria-label="Related pages">
      <H2>Keep reading</H2>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {t.map((x) => <li key={x.slug}><Link className={card} href={`/quote-templates/${x.slug}`}>{x.name} quote template</Link></li>)}
        {g.map((x) => <li key={x.slug}><Link className={card} href={`/guides/${x.slug}`}>{x.title}</Link></li>)}
      </ul>
    </section>
  );
}

export const crumbs = (items: { name: string; path: string }[], base: string) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: base + it.path })),
});

export const faqLd = (faqs: Faq[]) => ({
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export function Reuse({ text }: { text: string }) {
  return (
    <figure className="mt-5 rounded-2xl bg-white p-5 ring-1 ring-yebo-deep/10">
      <figcaption className="text-xs font-extrabold uppercase tracking-[.14em] text-yebo">Wording you can reuse</figcaption>
      <blockquote className="mt-2 text-base leading-7 text-yebo-deep">{text}</blockquote>
    </figure>
  );
}

export function OtherTrades({ exclude }: { exclude: string }) {
  return (
    <section aria-label="Quote templates for other trades">
      <H2 id="other-trades">Quote templates for other trades</H2>
      <ul className="mt-5 flex flex-wrap gap-2">
        {TRADES.filter((t) => t.slug !== exclude).map((t) => (
          <li key={t.slug}><Link className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-bold text-yebo-deep ring-1 ring-yebo-deep/10 transition hover:ring-yebo" href={`/quote-templates/${t.slug}`}>{t.name}</Link></li>
        ))}
      </ul>
    </section>
  );
}

// Tells search engines what each page is, who publishes it and when it was last updated.
export const articleLd = (o: { base: string; path: string; headline: string; description: string; about?: string }) => ({
  "@type": "Article",
  headline: o.headline,
  description: o.description,
  inLanguage: "en-ZA",
  datePublished: UPDATED,
  dateModified: UPDATED,
  mainEntityOfPage: { "@type": "WebPage", "@id": o.base + o.path },
  ...(o.about ? { about: { "@type": "Thing", name: o.about } } : {}),
  author: { "@type": "Organization", name: "Yebo Invoices", url: o.base },
  publisher: { "@type": "Organization", name: "Yebo Invoices", url: o.base, logo: { "@type": "ImageObject", url: o.base + "/apple-icon.png" } },
});

export const collectionLd = (o: { base: string; path: string; name: string; description: string; items: { name: string; path: string }[] }) => ({
  "@type": "CollectionPage",
  name: o.name,
  description: o.description,
  inLanguage: "en-ZA",
  url: o.base + o.path,
  isPartOf: { "@type": "WebSite", name: "Yebo Invoices", url: o.base },
  mainEntity: { "@type": "ItemList", itemListElement: o.items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, url: o.base + it.path })) },
});
