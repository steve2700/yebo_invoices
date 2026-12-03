// Adds the quote-template and guide pages to the sitemap and the footer. Safe to run twice. Run from the repo root after unzipping.
import fs from "node:fs";

function patch(file, steps, optional = false) {
  if (!fs.existsSync(file)) { if (optional) return console.log(`  skipped (not found): ${file}`); console.error(`MISSING ${file} - send me ${file}`); process.exit(1); }
  const raw = fs.readFileSync(file, "utf8"); const crlf = raw.includes("\r\n"); let s = raw.replace(/\r\n/g, "\n"); let changed = false;
  for (const { label, marker, from, to } of steps) {
    if (s.includes(marker)) { console.log(`  already: ${label}`); continue; }
    if (!s.includes(from)) {
      if (optional) { console.log(`  skipped (anchor changed): ${label}`); continue; }
      console.error(`MISSING anchor "${label}" in ${file} - send me ${file}`); process.exit(1);
    }
    s = s.replace(from, to); changed = true; console.log(`  done: ${label}`);
  }
  if (changed) fs.writeFileSync(file, crlf ? s.replace(/\n/g, "\r\n") : s);
}

console.log("Sitemap");
patch("src/app/sitemap.ts", [
  { label: "import", marker: "seo-pages", from: `import { appUrl } from "@/lib/url";`, to: `import { appUrl } from "@/lib/url";\nimport { GUIDES, TRADES, UPDATED } from "@/lib/seo-pages";` },
  {
    label: "entries", marker: "/quote-templates",
    from: `    { url: \`\${appUrl()}/tenders\`, changeFrequency: "monthly", priority: 0.8 },`,
    to: `    { url: \`\${appUrl()}/tenders\`, changeFrequency: "monthly", priority: 0.8 },
    { url: \`\${appUrl()}/quote-templates\`, changeFrequency: "monthly", priority: 0.7, lastModified: UPDATED },
    ...TRADES.map((t) => ({ url: \`\${appUrl()}/quote-templates/\${t.slug}\`, changeFrequency: "monthly" as const, priority: 0.6, lastModified: UPDATED })),
    { url: \`\${appUrl()}/guides\`, changeFrequency: "monthly", priority: 0.6, lastModified: UPDATED },
    ...GUIDES.map((g) => ({ url: \`\${appUrl()}/guides/\${g.slug}\`, changeFrequency: "monthly" as const, priority: 0.6, lastModified: UPDATED })),`,
  },
]);

console.log("Footer links (optional)");
patch("src/components/LandingFooter.tsx", [
  {
    label: "footer links", marker: "/quote-templates",
    from: `          <Link className="transition-colors hover:text-yebo" href="/tenders">Tenders</Link>`,
    to: `          <Link className="transition-colors hover:text-yebo" href="/tenders">Tenders</Link>
          <Link className="transition-colors hover:text-yebo" href="/quote-templates">Quote templates</Link>
          <Link className="transition-colors hover:text-yebo" href="/guides">Guides</Link>`,
  },
], true);
console.log("Done. Now: pnpm build");
