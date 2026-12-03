// Links the quote templates and guides from the home page, the other public pages and the main menu. Safe to run twice.
// Run after apply-seo-pages.mjs. A page that has changed since I last saw it is skipped with a note, never broken.
import fs from "node:fs";

function patch(file, steps) {
  if (!fs.existsSync(file)) return console.log(`  skipped (not found): ${file}`);
  const raw = fs.readFileSync(file, "utf8"); const crlf = raw.includes("\r\n"); let s = raw.replace(/\r\n/g, "\n"); let changed = false;
  for (const { label, marker, from, to } of steps) {
    if (s.includes(marker)) { console.log(`  already: ${label}`); continue; }
    if (!s.includes(from)) { console.log(`  SKIPPED (page changed, send me ${file}): ${label}`); continue; }
    s = s.replace(from, to); changed = true; console.log(`  done: ${label}`);
  }
  if (changed) fs.writeFileSync(file, crlf ? s.replace(/\n/g, "\r\n") : s);
}
const imp = (after) => ({ label: "import", marker: "ExploreSection", from: after, to: `${after}\nimport ExploreSection from "@/components/ExploreSection";` });

console.log("Home page");
patch("src/app/page.tsx", [
  imp(`import ClosingSection from "@/components/ClosingSection";`),
  { label: "section before the closing call to action", marker: "<ExploreSection", from: `        <ClosingSection />\n      </main>`, to: `        <ExploreSection tone="chalk" />\n        <ClosingSection />\n      </main>` },
]);
console.log("How it works");
patch("src/app/how-it-works/page.tsx", [
  imp(`import ProductStorySection from "@/components/ProductStorySection";`),
  { label: "section", marker: "<ExploreSection", from: `      <ProductStorySection />\n    </InfoPage>`, to: `      <ProductStorySection />\n      <ExploreSection />\n    </InfoPage>` },
]);
console.log("Pricing");
patch("src/app/pricing/page.tsx", [
  imp(`import PricingSection from "@/components/PricingSection";`),
  { label: "section", marker: "<ExploreSection", from: `      <PricingSection />\n    </InfoPage>`, to: `      <PricingSection />\n      <ExploreSection />\n    </InfoPage>` },
]);
console.log("Questions");
patch("src/app/faq/page.tsx", [
  imp(`import FaqSection, { questions } from "@/components/FaqSection";`),
  { label: "section", marker: "<ExploreSection", from: `      <FaqSection />\n    </InfoPage>`, to: `      <FaqSection />\n      <ExploreSection />\n    </InfoPage>` },
]);
console.log("Why Yebo");
patch("src/app/why-yebo/page.tsx", [
  imp(`import ScreenShowcase from "@/components/ScreenShowcase";`),
  { label: "section", marker: "<ExploreSection", from: `title="Proof, not promises." />\n    </InfoPage>`, to: `title="Proof, not promises." />\n      <ExploreSection />\n    </InfoPage>` },
]);
console.log("Main menu");
patch("src/lib/nav-links.ts", [
  { label: "menu item", marker: "/quote-templates", from: `  { href: "/faq", label: "Questions" },`, to: `  { href: "/quote-templates", label: "Templates" },\n  { href: "/faq", label: "Questions" },` },
]);
console.log("Done. Now: pnpm build");
