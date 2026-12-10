// Adds Yebo Wrapped (/app/wrapped) and the admin "Thank you and share" page. Safe to run twice.
import fs from "node:fs";
const file = "src/app/admin/layout.tsx";
if (!fs.existsSync(file)) { console.error(`MISSING ${file} - send me ${file}`); process.exit(1); }
const raw = fs.readFileSync(file, "utf8"); const crlf = raw.includes("\r\n"); let s = raw.replace(/\r\n/g, "\n");
if (s.includes("/admin/thanks")) console.log("  already: admin menu item");
else {
  const from = `    { href: "/admin/monthly", label: "Monthly reports" },`;
  if (!s.includes(from)) { console.error(`MISSING anchor "Monthly reports" in ${file} - send me ${file}`); process.exit(1); }
  s = s.replace(from, from + `\n    { href: "/admin/thanks", label: "Thank you and share" },`);
  fs.writeFileSync(file, crlf ? s.replace(/\n/g, "\r\n") : s);
  console.log("  done: admin menu item");
}
for (const f of ["src/lib/wrapped.ts", "src/lib/thanks.ts", "src/app/app/wrapped/page.tsx", "src/app/app/wrapped/WrappedDeck.tsx", "src/app/admin/thanks/page.tsx", "src/app/admin/thanks/actions.ts"]) console.log(fs.existsSync(f) ? `  in place: ${f}` : `  MISSING FILE ${f} (unzip again)`);
console.log("Done. Run the SQL in supabase/migrations/0099_campaign_sends.sql, then: pnpm build");
