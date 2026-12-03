import type { Metadata } from "next";
import Link from "next/link";
import InfoPage from "@/components/InfoPage";
import { H2, Wrap, collectionLd, crumbs } from "@/components/SeoBits";
import { appUrl } from "@/lib/url";
import { GUIDES } from "@/lib/seo-pages";

const title = "Guides for contractors and small businesses | Yebo Invoices";
const description = "Plain guides on writing quotes, asking for deposits and chasing unpaid invoices, written for South African tradespeople.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides" },
  openGraph: { type: "website", locale: "en_ZA", siteName: "Yebo Invoices", title, description, url: "/guides" },
};

export default function Guides() {
  const base = appUrl();
  const jsonLd = { "@context": "https://schema.org", "@graph": [crumbs([{ name: "Home", path: "/" }, { name: "Guides", path: "/guides" }], base), collectionLd({ base, path: "/guides", name: "Guides for contractors and small businesses", description, items: GUIDES.map((g) => ({ name: g.title, path: `/guides/${g.slug}` })) })] };
  return (
    <InfoPage jsonLd={jsonLd} eyebrow="Guides" title="Get quoted, get a deposit, get paid" intro="Short, practical guides for people who work with their hands and would rather not do paperwork.">
      <Wrap>
        <section>
          <H2>All guides</H2>
          <ul className="mt-5 grid gap-3">
            {GUIDES.map((g) => (
              <li key={g.slug}>
                <Link href={`/guides/${g.slug}`} className="block rounded-xl bg-white p-5 ring-1 ring-yebo-deep/10 transition hover:ring-yebo">
                  <span className="block text-base font-extrabold text-yebo-deep">{g.title}</span>
                  <span className="mt-1 block text-sm leading-6 text-yebo-deep/65">{g.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </Wrap>
    </InfoPage>
  );
}
