// On a paid invoice, the top of the client page says "Total paid" and "Paid in full" instead of "Amount due" and "Due <date>". Safe to run twice.
import fs from "node:fs";
const file = "src/app/d/[token]/page.tsx";
if (!fs.existsSync(file)) { console.error(`MISSING ${file} - send me ${file}`); process.exit(1); }
const raw = fs.readFileSync(file, "utf8"); const crlf = raw.includes("\r\n"); let s = raw.replace(/\r\n/g, "\n"); let changed = false;
const steps = [
  { label: "heading", marker: '"Total paid"', from: '{isQuote ? "Estimated total" : unpaidInvoice && heroPaid > 0 ? "Balance due" : "Amount due"}', to: '{isQuote ? "Estimated total" : d.status === "paid" ? "Total paid" : unpaidInvoice && heroPaid > 0 ? "Balance due" : "Amount due"}' },
  { label: "pill", marker: 'd.status === "paid" ? "Paid in full"', from: ': `Due ${formatDate(d.due_date)}`}</p>', to: ': d.status === "paid" ? "Paid in full" : `Due ${formatDate(d.due_date)}`}</p>' },
];
for (const st of steps) {
  if (s.includes(st.marker)) { console.log(`  already: ${st.label}`); continue; }
  if (!s.includes(st.from)) { console.error(`MISSING anchor "${st.label}" in ${file} - send me ${file}`); process.exit(1); }
  s = s.replace(st.from, () => st.to); changed = true; console.log(`  done: ${st.label}`);
}
if (changed) fs.writeFileSync(file, crlf ? s.replace(/\n/g, "\r\n") : s);
