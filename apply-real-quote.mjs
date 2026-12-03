// Adds the real-quote section (three phone screenshots) to the home page, after the app screens. Safe to run twice.
import fs from "node:fs";
const file = "src/app/page.tsx";
if (!fs.existsSync(file)) { console.log(`  skipped (not found): ${file}`); process.exit(0); }
const raw = fs.readFileSync(file, "utf8"); const crlf = raw.includes("\r\n"); let s = raw.replace(/\r\n/g, "\n"); let changed = false;
function step(label, marker, from, to) {
  if (s.includes(marker)) return console.log("  already: " + label);
  if (!s.includes(from)) { console.log(`  SKIPPED (home page changed, send me ${file}): ${label}`); return; }
  s = s.replace(from, to); changed = true; console.log("  done: " + label);
}
step("import", "RealQuoteSection", `import ScreenShowcase from "@/components/ScreenShowcase";`, `import ScreenShowcase from "@/components/ScreenShowcase";\nimport RealQuoteSection from "@/components/RealQuoteSection";`);
step("section after the app screens", "<RealQuoteSection", `        <ScreenShowcase />\n`, `        <ScreenShowcase />\n        <RealQuoteSection />\n`);
if (changed) fs.writeFileSync(file, crlf ? s.replace(/\n/g, "\r\n") : s);
console.log("Done. Now: pnpm build");
