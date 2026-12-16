// Adds three Google Analytics events: sign_up, begin_checkout, purchase. Safe to run twice.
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
if (!fs.existsSync("src/components/ConversionEvents.tsx")) { console.error("MISSING FILE src/components/ConversionEvents.tsx (unzip again)"); process.exit(1); }

edit("src/app/layout.tsx", [
  { label: "layout: import", marker: 'import ConversionEvents from "@/components/ConversionEvents";', from: 'import GoogleTagManager from "@/components/GoogleTagManager";', to: 'import GoogleTagManager from "@/components/GoogleTagManager";\nimport ConversionEvents from "@/components/ConversionEvents";' },
  { label: "layout: events", marker: "<ConversionEvents />", from: "<GoogleTagManager />", to: "<GoogleTagManager /><ConversionEvents />" },
]);
edit("src/app/app/onboarding/page.tsx", [
  { label: "sign_up marker", marker: 'redirect("/app/onboarding/look?joined=1");', from: 'try again.");\n  }\n  redirect("/app/onboarding/look");\n}', to: 'try again.");\n  }\n  redirect("/app/onboarding/look?joined=1");\n}' },
]);
edit("src/app/app/subscribe/done/page.tsx", [
  { label: "purchase import", marker: 'import { PLANS, isPlanId } from "@/lib/plans";', from: 'import Refresher from "./Refresher";', to: 'import Refresher from "./Refresher";\nimport { PLANS, isPlanId } from "@/lib/plans";' },
  { label: "purchase redirect", marker: "const paidTag", from: '  if (hasAccess(sub)) redirect(onboarding ? "/app/onboarding/welcome" : "/app?subscribed=1");',
    to: `  if (hasAccess(sub)) {
    // Tells Google Analytics about the payment once (plan, price and payment reference only).
    const planId = String((sub as { plan?: unknown } | null)?.plan ?? "");
    const paidTag = ref && isPlanId(planId) ? \`paid=\${planId}&v=\${PLANS[planId].priceRand}&tx=\${encodeURIComponent(ref)}\` : "";
    redirect(onboarding ? \`/app/onboarding/welcome\${paidTag ? "?" + paidTag : ""}\` : \`/app?subscribed=1\${paidTag ? "&" + paidTag : ""}\`);
  }` },
]);
console.log("Done. Now: NODE_OPTIONS=--max-old-space-size=4096 pnpm build");
