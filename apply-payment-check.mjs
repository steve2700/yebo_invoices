// "Did they pay you?" check-ins: a daily one-tap email, a row on the Home screen, and a safe confirm page. Safe to run twice.
// Needs the quote-payments update (yebo-quote-payments-1218-c) applied first.
import fs from "node:fs";

function load(file) {
  if (!fs.existsSync(file)) { console.error(`MISSING ${file} - send me ${file}`); process.exit(1); }
  const raw = fs.readFileSync(file, "utf8");
  return { file, crlf: raw.includes("\r\n"), s: raw.replace(/\r\n/g, "\n"), changed: false };
}
function save(f) { if (f.changed) fs.writeFileSync(f.file, f.crlf ? f.s.replace(/\n/g, "\r\n") : f.s); }
function step(f, label, marker, from, to) {
  if (f.s.includes(marker)) { console.log(`  already: ${label}`); return; }
  if (!f.s.includes(from)) { console.error(`MISSING anchor "${label}" in ${f.file} - send me ${f.file}`); process.exit(1); }
  f.s = f.s.replace(from, () => to); f.changed = true; console.log(`  done: ${label}`);
}
for (const f of ["src/lib/payment-check.ts", "src/app/pay-check/route.ts", "src/app/api/cron/payment-check/route.ts", "src/app/app/PaymentCheck.tsx", "src/app/app/pay-check-actions.ts"]) {
  if (!fs.existsSync(f)) { console.error(`MISSING FILE ${f} (unzip again)`); process.exit(1); }
}

const actions = load("src/app/app/documents/actions.ts");
if (!actions.s.includes("export async function recordPayment")) { console.error("Apply yebo-quote-payments-1218-c first (node apply-record-payment.mjs), then run this again."); process.exit(1); }
step(actions, "accepted event (admin)", 'type: "accepted" }); } catch', '  await logEvent(sb, id, "paid");\n  await sendPaymentReceipt(id, amount, method, String(payRow?.id ?? Date.now()));',
  '  // The events table only lets the owner add a few event types, so "accepted" is added with the admin client (the owner was already checked above).\n  if (doc.type === "quote" && wasOpen !== "accepted") { try { await createAdminClient().from("events").insert({ document_id: id, type: "accepted" }); } catch (e) { console.error("[payment] could not record accepted:", e); } }\n  await logEvent(sb, id, "paid");\n  await sendPaymentReceipt(id, amount, method, String(payRow?.id ?? Date.now()));');
step(actions, "go back to Home", 'back === "/app"', '  revalidatePath("/app");\n  redirect(`/app/documents/${id}`);\n}\n\nexport async function markDepositReceived',
  '  revalidatePath("/app");\n  const back = String(fd.get("back") ?? "");\n  redirect(back === "/app" ? "/app" : `/app/documents/${id}`);\n}\n\nexport async function markDepositReceived');
save(actions);

const page = load("src/app/app/page.tsx");
step(page, "home: import", 'import PaymentCheck from "./PaymentCheck";', 'import RequestsReady from "./RequestsReady";', 'import RequestsReady from "./RequestsReady";\nimport PaymentCheck from "./PaymentCheck";');
step(page, "home: row", "<PaymentCheck />", "            <RequestsReady />\n", "            <RequestsReady />\n            <PaymentCheck />\n");
save(page);

// vercel.json: add the daily check at 05:30 UTC (07:30 in South Africa)
if (!fs.existsSync("vercel.json")) { console.error("MISSING vercel.json - send me vercel.json"); process.exit(1); }
const raw = fs.readFileSync("vercel.json", "utf8");
const json = JSON.parse(raw);
json.crons = json.crons ?? [];
if (json.crons.some((c) => c.path === "/api/cron/payment-check")) console.log("  already: daily cron");
else {
  json.crons.push({ path: "/api/cron/payment-check", schedule: "30 5 * * *" });
  fs.writeFileSync("vercel.json", JSON.stringify(json, null, 2) + (raw.includes("\r\n") ? "\r\n" : "\n").replace(/\n/g, raw.includes("\r\n") ? "\r\n" : "\n"));
  console.log("  done: daily cron");
}
console.log("Done. Run the SQL in supabase/migrations/0101_payment_checks.sql in Supabase, then: NODE_OPTIONS=--max-old-space-size=4096 pnpm build");
