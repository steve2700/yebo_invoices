// Client page: an accepted quote that is part paid shows what is paid and what is left, and a fully paid quote says thank you,
// the same way invoices do. Needs the quote payments update (apply-record-payment.mjs) applied first. Safe to run twice.
import fs from "node:fs";
const file = "src/app/d/[token]/page.tsx";
if (!fs.existsSync(file)) { console.error(`MISSING ${file} - send me ${file}`); process.exit(1); }
const raw = fs.readFileSync(file, "utf8"); const crlf = raw.includes("\r\n"); let s = raw.replace(/\r\n/g, "\n"); let changed = false;
function step(label, marker, from, to) {
  if (s.includes(marker)) { console.log(`  already: ${label}`); return; }
  if (!s.includes(from)) { console.error(`MISSING anchor "${label}" in ${file} - send me ${file}` + (label.startsWith("hero label") ? " (or run node apply-record-payment.mjs first)" : "")); process.exit(1); }
  s = s.replace(from, () => to); changed = true; console.log(`  done: ${label}`);
}
step("value", "const quotePart", "  const heroPaid = Math.min(Number(data.paid_cents ?? 0), Number(d.total_cents));\n",
  "  const heroPaid = Math.min(Number(data.paid_cents ?? 0), Number(d.total_cents));\n  // An accepted quote that has had some money paid but not all of it (deposit, part payments).\n  const quotePart = isQuote && d.status === \"accepted\" && heroPaid > 0 && invoiceBalance > 0;\n");
step("hero label", '"Balance still to pay"', 'isQuote ? (d.status === "paid" ? "Total paid" : "Estimated total")', 'isQuote ? (d.status === "paid" ? "Total paid" : quotePart ? "Balance still to pay" : "Estimated total")');
step("hero amount", "(unpaidInvoice || quotePart) && heroPaid > 0 ? invoiceBalance", "formatRand(unpaidInvoice && heroPaid > 0 ? invoiceBalance : d.total_cents)", "formatRand((unpaidInvoice || quotePart) && heroPaid > 0 ? invoiceBalance : d.total_cents)");
step("hero line", "{(unpaidInvoice || quotePart) && heroPaid > 0 && <p className=\"mt-1 text-sm font-semibold opacity-80\">", '{unpaidInvoice && heroPaid > 0 && <p className="mt-1 text-sm font-semibold opacity-80">', '{(unpaidInvoice || quotePart) && heroPaid > 0 && <p className="mt-1 text-sm font-semibold opacity-80">');
step("hero pill", '"Part paid"', 'isQuote ? (d.status === "paid" ? "Paid in full" : validLabel(d.expiry_date, southAfricaDate()))', 'isQuote ? (d.status === "paid" ? "Paid in full" : quotePart ? "Part paid" : d.status === "accepted" ? "Accepted" : validLabel(d.expiry_date, southAfricaDate()))');
step("thank you", "Fully paid. Thank you for trusting", '<p className="font-black">Paid. Thank you!</p>',
  '<p className="font-black">{isQuote ? `Fully paid. Thank you for trusting ${b.name}!` : "Paid. Thank you!"}</p>\n              {isQuote && <p className="mt-0.5 text-sm font-semibold">{formatRand(d.total_cents)} received. There is nothing more to pay.</p>}');
step("review button on paid quotes", "{googleUrl && (\n                <a href={googleUrl}", "{!isQuote && googleUrl && (", "{googleUrl && (");
step("part-paid box", "Thank you, {formatRand(heroPaid)} received.", '          {undo === "sign" && <p role="alert"',
  '          {quotePart && (\n            <div role="status" className="mb-5 rounded-2xl bg-lime/60 p-3 text-center">\n              <p className="font-black">Thank you, {formatRand(heroPaid)} received.</p>\n              <p className="mt-0.5 text-sm font-semibold">{formatRand(invoiceBalance)} still to pay.</p>\n            </div>\n          )}\n          {undo === "sign" && <p role="alert"');
step("breakdown rows", "(unpaidInvoice || quotePart) && heroPaid > 0 && creditedTotal === 0", "{unpaidInvoice && heroPaid > 0 && creditedTotal === 0 && (", "{(unpaidInvoice || quotePart) && heroPaid > 0 && creditedTotal === 0 && (");
step("pay the balance by EFT", "Pay the balance", "          {showBank && !depositActive && (",
`          {quotePart && depositOutstanding <= 0 && Boolean(hasBank) && (
            <section aria-label="Pay the balance" className="mt-6 rounded-2xl border border-ink/10 bg-white p-4">
              <h2 className="text-xs font-bold uppercase tracking-[.14em] text-ink/45">Pay the balance</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/80">{formatRand(invoiceBalance)} is still to pay. You can pay it by EFT with the reference below, or wait for {b.name} to send an invoice.</p>
              <dl className="mt-1">
                <Row k="Account holder" v={b.bank_account_holder} /><Row k="Bank" v={\`\${b.bank_name ?? ""} \${b.bank_account_type ?? ""}\`.trim()} />
                <Row k="Amount" v={formatRand(invoiceBalance)} copy={(invoiceBalance / 100).toFixed(2)} />
                <Row k="Account number" v={b.bank_account_number} copy={String(b.bank_account_number)} /><Row k="Branch code" v={b.bank_branch_code} copy={String(b.bank_branch_code)} /><Row k="Reference" v={d.number} copy={String(d.number)} />
              </dl>
            </section>
          )}
          {showBank && !depositActive && (`);
if (changed) fs.writeFileSync(file, crlf ? s.replace(/\n/g, "\r\n") : s);
console.log("Done. Now: NODE_OPTIONS=--max-old-space-size=4096 pnpm build");
