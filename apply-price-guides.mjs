// Adds the price guides (/prices and the guides) and the floating "Join Yebo Invoices" bar. Safe to run twice.
// Needs the quote-template pages from apply-seo-pages.mjs to be in place first.
import fs from "node:fs";

function patch(file, steps, optional = false) {
  if (!fs.existsSync(file)) { if (optional) return console.log(`  skipped (not found): ${file}`); console.error(`MISSING ${file} - send me ${file}`); process.exit(1); }
  const raw = fs.readFileSync(file, "utf8"); const crlf = raw.includes("\r\n"); let s = raw.replace(/\r\n/g, "\n"); let changed = false;
  for (const { label, marker, from, to } of steps) {
    if (s.includes(marker)) { console.log(`  already: ${label}`); continue; }
    if (!s.includes(from)) {
      if (optional) { console.log(`  skipped (anchor changed, send me ${file}): ${label}`); continue; }
      console.error(`MISSING anchor "${label}" in ${file} - send me ${file}`); process.exit(1);
    }
    s = s.replace(from, to); changed = true; console.log(`  done: ${label}`);
  }
  if (changed) fs.writeFileSync(file, crlf ? s.replace(/\n/g, "\r\n") : s);
}

if (!fs.existsSync("src/lib/seo-pages.ts")) { console.error("MISSING src/lib/seo-pages.ts - apply yebo-seo-pages.zip first"); process.exit(1); }

console.log("Sitemap");
patch("src/app/sitemap.ts", [
  { label: "import", marker: "price-guides", from: `import { GUIDES, TRADES, UPDATED } from "@/lib/seo-pages";`, to: `import { GUIDES, TRADES, UPDATED } from "@/lib/seo-pages";\nimport { PRICE_GUIDES, PRICES_UPDATED } from "@/lib/price-guides";` },
  {
    label: "entries", marker: "/prices",
    from: `    { url: \`\${appUrl()}/privacy\`, changeFrequency: "yearly", priority: 0.3 },`,
    to: `    { url: \`\${appUrl()}/prices\`, changeFrequency: "monthly", priority: 0.7, lastModified: PRICES_UPDATED },
    ...PRICE_GUIDES.map((g) => ({ url: \`\${appUrl()}/prices/\${g.slug}\`, changeFrequency: "monthly" as const, priority: 0.7, lastModified: g.checked ?? PRICES_UPDATED })),
    { url: \`\${appUrl()}/privacy\`, changeFrequency: "yearly", priority: 0.3 },`,
  },
  { label: "per-guide dates", marker: "g.checked", from: "priority: 0.7, lastModified: PRICES_UPDATED })),", to: "priority: 0.7, lastModified: g.checked ?? PRICES_UPDATED })),", },
]);

console.log("Footer (optional)");
patch("src/components/LandingFooter.tsx", [
  { label: "footer link", marker: 'href="/prices"', from: `<Link className="transition-colors hover:text-yebo" href="/guides">Guides</Link>`, to: `<Link className="transition-colors hover:text-yebo" href="/guides">Guides</Link>\n          <Link className="transition-colors hover:text-yebo" href="/prices">Price guides</Link>` },
], true);

console.log("Home and public pages strip (optional)");
patch("src/components/ExploreSection.tsx", [
  { label: "price guides link", marker: 'href="/prices"', from: `<Link className="text-yebo underline underline-offset-4" href="/guides">All guides</Link></p>`, to: `<Link className="text-yebo underline underline-offset-4" href="/guides">All guides</Link> · <Link className="text-yebo underline underline-offset-4" href="/prices">Price guides</Link></p>` },
], true);
console.log("Done. Now: pnpm build");
