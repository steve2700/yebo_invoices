// Puts the "Your 2026 on Yebo is ready" card on the app home screen. Safe to run twice.
import fs from "node:fs";
const file = "src/app/app/page.tsx";
if (!fs.existsSync(file)) { console.error(`MISSING ${file} - send me ${file}`); process.exit(1); }
if (!fs.existsSync("src/app/app/WrappedCard.tsx")) { console.error("MISSING src/app/app/WrappedCard.tsx - unzip again"); process.exit(1); }
const raw = fs.readFileSync(file, "utf8"); const crlf = raw.includes("\r\n"); let s = raw.replace(/\r\n/g, "\n");
const steps = [
  { label: "import", marker: 'import WrappedCard from "./WrappedCard";', from: 'import WeeklyCard from "./WeeklyCard";', to: 'import WeeklyCard from "./WeeklyCard";\nimport WrappedCard from "./WrappedCard";' },
  { label: "card", marker: "<WrappedCard />", from: "          <WeeklyCard />", to: "          <WrappedCard />\n          <WeeklyCard />" },
];
let changed = false;
for (const { label, marker, from, to } of steps) {
  if (s.includes(marker)) { console.log(`  already: ${label}`); continue; }
  if (!s.includes(from)) { console.error(`MISSING anchor "${label}" in ${file} - send me ${file}`); process.exit(1); }
  s = s.replace(from, to); changed = true; console.log(`  done: ${label}`);
}
if (changed) fs.writeFileSync(file, crlf ? s.replace(/\n/g, "\r\n") : s);
console.log("Done. Now: pnpm build");
