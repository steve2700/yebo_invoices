// Adds Google Tag Manager (GTM-PPX2L7PJ) to every public and app page, but not /admin or the private client links.
// Also lets people without a paid plan open their Yebo Wrapped recap. Safe to run twice.
import fs from "node:fs";

function edit(file, steps) {
  if (!fs.existsSync(file)) { console.error(`MISSING ${file} - send me ${file}`); process.exit(1); }
  const raw = fs.readFileSync(file, "utf8"); const crlf = raw.includes("\r\n"); let s = raw.replace(/\r\n/g, "\n"); let changed = false;
  for (const st of steps) {
    if (s.includes(st.marker)) { console.log(`  already: ${st.label}`); continue; }
    if (!s.includes(st.from)) { console.error(`MISSING anchor "${st.label}" in ${file} - send me ${file}`); process.exit(1); }
    s = s.replace(st.from, () => st.to); changed = true; console.log(`  done: ${st.label}`);
  }
  if (changed) fs.writeFileSync(file, crlf ? s.replace(/\n/g, "\r\n") : s);
}
if (!fs.existsSync("src/components/GoogleTagManager.tsx")) { console.error("MISSING FILE src/components/GoogleTagManager.tsx (unzip again)"); process.exit(1); }

edit("src/app/layout.tsx", [
  { label: "layout: import", marker: 'import GoogleTagManager from "@/components/GoogleTagManager";', from: 'import { appUrl } from "@/lib/url";', to: 'import { appUrl } from "@/lib/url";\nimport GoogleTagManager from "@/components/GoogleTagManager";' },
  { label: "layout: tag", marker: "<GoogleTagManager />", from: "<VisitTracker /></body>", to: "<VisitTracker /><GoogleTagManager /></body>" },
]);
edit("src/middleware.ts", [
  { label: "wrapped open without a plan", marker: '"/app/wrapped"', from: 'const OPEN_WITHOUT_A_PLAN = ["/app/subscribe", "/app/settings", "/app/onboarding"', to: 'const OPEN_WITHOUT_A_PLAN = ["/app/subscribe", "/app/settings", "/app/onboarding", "/app/wrapped"' },
]);
console.log("Done. Now: pnpm build");
