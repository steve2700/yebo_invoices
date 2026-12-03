import type { Metadata } from "next";
import Link from "next/link";
import InfoPage from "@/components/InfoPage";
import { H2, Wrap, collectionLd, crumbs } from "@/components/SeoBits";
import { JoinPromo } from "@/components/PriceBits";
import { PRICE_GUIDES } from "@/lib/price-guides";
import { appUrl } from "@/lib/url";

const title = "Price guides for South African home and building jobs | Yebo Invoices";
const description = "What things cost in South Africa: boreholes, doors, geysers, tiling, painting and windows. How the work is charged and what to watch out for.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/prices" },
  openGraph: { type: "website", locale: "en_ZA", siteName: "Yebo Invoices", title, description, url: "/prices" },
};

export default function Prices() {
  const base = appUrl();
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      crumbs([{ name: "Home", path: "/" }, { name: "Price guides", path: "/prices" }], base),
      collectionLd({ base, path: "/prices", name: "Price guides", description, items: PRICE_GUIDES.map((g) => ({ name: g.title, path: `/prices/${g.slug}` })) }),
    ],
  };
  return (
    <InfoPage jsonLd={jsonLd} eyebrow="Price guides" title="What it costs, how it is charged, what to watch for" intro="Plain price guides for the jobs South Africans ask about most. We pull together the published ranges, show where they disagree and tell you what to check before you say yes.">
      <Wrap>
        <section>
          <H2>All price guides</H2>
          <ul className="mt-5 grid gap-3">
            {PRICE_GUIDES.map((g) => (
              <li key={g.slug}>
                <Link href={`/prices/${g.slug}`} className="block rounded-xl bg-white p-5 ring-1 ring-yebo-deep/10 transition hover:ring-yebo">
                  <span className="block text-base font-extrabold text-yebo-deep">{g.short}</span>
                  <span className="mt-1 block text-sm leading-6 text-yebo-deep/65">{g.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <JoinPromo job="this kind of work" line="You do the work. Yebo does the quotes, the follow-ups and the invoices, so you spend your time on site." />
      </Wrap>
    </InfoPage>
  );
}
