// "Rate your experience" for business owners (home screen) and for clients (bottom of their quote/invoice link),
// plus an admin page that shows the ratings. Safe to run twice.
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

for (const f of ["src/app/rate-actions.ts", "src/components/RateYebo.tsx", "src/components/RateYeboClient.tsx", "src/components/RateYeboOwner.tsx", "src/app/admin/ratings/page.tsx"]) {
  if (!fs.existsSync(f)) { console.error(`MISSING FILE ${f} (unzip again)`); process.exit(1); }
}

edit("src/app/app/page.tsx", [
  { label: "home: import", marker: 'import RateYeboOwner from "@/components/RateYeboOwner";', from: 'import { currentNews } from "@/lib/whats-new";', to: 'import { currentNews } from "@/lib/whats-new";\nimport RateYeboOwner from "@/components/RateYeboOwner";' },
  { label: "home: card", marker: "<RateYeboOwner />", from: "            <InstantPayCard />\n          </div>", to: "            <InstantPayCard />\n          </div>\n          <RateYeboOwner />" },
]);

edit("src/app/d/[token]/page.tsx", [
  { label: "client link: import", marker: 'import RateYeboClient from "@/components/RateYeboClient";', from: 'import { validLabel } from "@/lib/held";', to: 'import { validLabel } from "@/lib/held";\nimport RateYeboClient from "@/components/RateYeboClient";' },
  { label: "client link: card", marker: "<RateYeboClient", from: "          {canAnswer && (\n            <AnswerBar", to: '          {d.status !== "draft" && <RateYeboClient documentId={d.id} token={token} color={color} />}\n          {canAnswer && (\n            <AnswerBar' },
]);

edit("src/app/admin/layout.tsx", [
  { label: "admin menu", marker: "/admin/ratings", from: '    { href: "/admin/monthly", label: "Monthly reports" },', to: '    { href: "/admin/monthly", label: "Monthly reports" },\n    { href: "/admin/ratings", label: "Ratings" },' },
]);
console.log("Done. Run the SQL in supabase/migrations/0100_yebo_ratings.sql, then: pnpm build");
