// Documents list: part-paid quotes and invoices show "R9 125 of R18 250 paid" and what is still to come. Safe to run twice.
import fs from "node:fs";
const file = "src/app/app/documents/page.tsx";
if (!fs.existsSync(file)) { console.error(`MISSING ${file} - send me ${file}`); process.exit(1); }
const raw = fs.readFileSync(file, "utf8"); const crlf = raw.includes("\r\n"); let s = raw.replace(/\r\n/g, "\n"); let changed = false;
function step(label, marker, from, to) {
  if (s.includes(marker)) { console.log(`  already: ${label}`); return; }
  if (!s.includes(from)) { console.error(`MISSING anchor "${label}" in ${file} - send me ${file}`); process.exit(1); }
  s = s.replace(from, () => to); changed = true; console.log(`  done: ${label}`);
}
step("payments lookup", "const paidBy = new Map", "  const today = new Date().toISOString().slice(0, 10);\n",
`  const today = new Date().toISOString().slice(0, 10);
  // Money received so far, for the newest 150 documents that are still open.
  const openIds = (docs ?? []).filter((d) => ["sent", "viewed", "accepted", "partially_paid"].includes(d.status)).slice(0, 150).map((d) => d.id);
  const { data: pays } = openIds.length ? await sb.from("payments").select("document_id,amount_cents").in("document_id", openIds) : { data: [] };
  const paidBy = new Map<string, number>();
  for (const p of pays ?? []) paidBy.set(p.document_id, (paidBy.get(p.document_id) ?? 0) + Number(p.amount_cents));
`);
step("per-row values", "const partPaid", '          const status = overdue ? "overdue" : d.status;\n',
`          const status = overdue ? "overdue" : d.status;
          const paid = paidBy.get(d.id) ?? 0;
          const partPaid = (d.type === "invoice" || d.type === "quote") && paid > 0 && paid < Number(d.total_cents);
`);
step("paid note", "of {formatRand(d.total_cents)} paid", '<div className="mt-1 truncate text-sm text-ink/50">{client?.name || "No client"}</div>',
  '<div className="mt-1 truncate text-sm text-ink/50">{client?.name || "No client"}{partPaid && <span className="font-semibold text-yebo-deep"> · {formatRand(paid)} of {formatRand(d.total_cents)} paid</span>}</div>');
step("right column", "to come` :", '<div className="mt-1 text-xs text-ink/40">{d.due_date ? `Due ${d.due_date}` : "No due date"}</div>',
  '<div className="mt-1 text-xs text-ink/40">{partPaid ? `${formatRand(Number(d.total_cents) - paid)} to come` : d.type === "quote" ? "" : d.due_date ? `Due ${d.due_date}` : "No due date"}</div>');
if (changed) fs.writeFileSync(file, crlf ? s.replace(/\n/g, "\r\n") : s);
console.log("Done. Now: NODE_OPTIONS=--max-old-space-size=4096 pnpm build");
