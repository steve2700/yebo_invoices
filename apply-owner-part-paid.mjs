// Home screen: an accepted quote that is part paid shows "R9 125 of R18 250 paid" and the balance, instead of "Ready to invoice". Safe to run twice.
import fs from "node:fs";
const file = "src/app/app/page.tsx";
if (!fs.existsSync(file)) { console.error(`MISSING ${file} - send me ${file}`); process.exit(1); }
const raw = fs.readFileSync(file, "utf8"); const crlf = raw.includes("\r\n"); let s = raw.replace(/\r\n/g, "\n"); let changed = false;
function step(label, marker, from, to) {
  if (s.includes(marker)) { console.log(`  already: ${label}`); return; }
  if (!s.includes(from)) { console.error(`MISSING anchor "${label}" in ${file} - send me ${file}`); process.exit(1); }
  s = s.replace(from, () => to); changed = true; console.log(`  done: ${label}`);
}
step("payments for accepted quotes", 'document.type === "quote" && document.status === "accepted"))\n    .map',
  '    .filter((document) => document.type === "invoice" && OPEN_STATUSES.includes(document.status))\n    .map((document) => document.id);',
  '    .filter((document) => (document.type === "invoice" && OPEN_STATUSES.includes(document.status)) || (document.type === "quote" && document.status === "accepted"))\n    .map((document) => document.id);');
step("part paid line", "of ${formatRand(Number(document.total_cents))} paid",
  '      amountCents: Number(document.total_cents),\n      dueDate: null,\n      detail: "Your client accepted this quote",\n      badge: "Ready to invoice",',
  '      amountCents: (paidByInvoice.get(document.id) ?? 0) > 0 && balanceDue(document) > 0 ? balanceDue(document) : Number(document.total_cents),\n      dueDate: null,\n      detail: (paidByInvoice.get(document.id) ?? 0) > 0 && balanceDue(document) > 0 ? `${formatRand(paidByInvoice.get(document.id) ?? 0)} of ${formatRand(Number(document.total_cents))} paid` : "Your client accepted this quote",\n      badge: (paidByInvoice.get(document.id) ?? 0) > 0 && balanceDue(document) > 0 ? "Part paid" : "Ready to invoice",');
if (changed) fs.writeFileSync(file, crlf ? s.replace(/\n/g, "\r\n") : s);
console.log("Done. Now: NODE_OPTIONS=--max-old-space-size=4096 pnpm build");
