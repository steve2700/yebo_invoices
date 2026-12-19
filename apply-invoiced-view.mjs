// 1) A quote that already became an invoice says so (client and owner) and stops showing its own, older balance.
// 2) Invoices say which quote they came from, quotes say which invoice they became.
// 3) WhatsApp options next to "Send to <business>" and the "I have paid" buttons.
// Needs the part-paid updates (apply-quote-payment-view.mjs) applied first; the command in the message does that. Safe to run twice.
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
if (!fs.existsSync("src/components/WhatsAppNote.tsx")) { console.error("MISSING FILE src/components/WhatsAppNote.tsx (unzip again)"); process.exit(1); }

// ---- client page
const c = load("src/app/d/[token]/page.tsx");
if (!c.s.includes("const quotePart")) { console.error("Run  node apply-quote-payment-view.mjs  first, then this again."); process.exit(1); }
step(c, "client: import", 'import WhatsAppNote from "@/components/WhatsAppNote";', 'import { formatDate, waLink } from "@/lib/dates";', 'import { formatDate, waLink } from "@/lib/dates";\nimport WhatsAppNote from "@/components/WhatsAppNote";');
step(c, "client: invoice lookups", "const invoicedAs",
  '  const { data: me } = isQuote ? await adminDb.from("documents").select("id,site_access").eq("public_token", token).maybeSingle() : { data: null };\n',
  `  const { data: me } = isQuote ? await adminDb.from("documents").select("id,site_access").eq("public_token", token).maybeSingle() : { data: null };
  // A quote that already became an invoice: from then on the invoice is where the money is tracked.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const meId = (me as any)?.id as string | undefined;
  const { data: invoicedRows } = isQuote && d.status === "accepted" && meId ? await adminDb.from("documents").select("number,public_token").eq("source_quote_id", meId).neq("status", "draft").order("created_at", { ascending: false }).limit(1) : { data: null };
  const invoicedAs = (invoicedRows?.[0] as { number: string; public_token: string } | undefined) ?? null;
  // An invoice made from a quote: which quote it came from.
  const { data: srcRow } = !isQuote ? await adminDb.from("documents").select("source_quote_id").eq("public_token", token).maybeSingle() : { data: null };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const srcQuoteId = (srcRow as any)?.source_quote_id as string | undefined;
  const { data: srcQuote } = srcQuoteId ? await adminDb.from("documents").select("number").eq("id", srcQuoteId).maybeSingle() : { data: null };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const fromQuoteNumber = ((srcQuote as any)?.number as string | undefined) ?? null;
`);
step(c, "client: part paid only before invoicing", "invoiceBalance > 0 && !invoicedAs;", 'heroPaid > 0 && invoiceBalance > 0;', 'heroPaid > 0 && invoiceBalance > 0 && !invoicedAs;');
step(c, "client: pill", 'invoicedAs ? "Invoiced"', 'quotePart ? "Part paid" : d.status === "accepted" ? "Accepted"', 'quotePart ? "Part paid" : invoicedAs ? "Invoiced" : d.status === "accepted" ? "Accepted"');
step(c, "client: invoiced box", "This quote has been invoiced.", '          {undo === "sign" && <p role="alert"',
`          {invoicedAs && (
            <div role="status" className="mb-5 rounded-2xl bg-lime/60 p-3 text-center">
              <p className="font-black">This quote has been invoiced.</p>
              <p className="mt-0.5 text-sm font-semibold">Invoice {invoicedAs.number} shows what is paid and what is left.</p>
              <a href={\`/d/\${invoicedAs.public_token}\`} className="mt-2 inline-flex min-h-10 items-center rounded-full bg-white/70 px-4 text-sm font-bold">View invoice {invoicedAs.number}</a>
            </div>
          )}
          {undo === "sign" && <p role="alert"`);
step(c, "client: invoice header", 'from quote ${fromQuoteNumber}', '{isQuote ? "Prepared for" : "Invoice for"} {c.name}</p>', '{isQuote ? "Prepared for" : "Invoice for"} {c.name}{!isQuote && fromQuoteNumber ? ` · from quote ${fromQuoteNumber}` : ""}</p>');
step(c, "client: WhatsApp for access", 'fieldId="access"', '{(me as any)?.site_access ? "Update" : "Send to " + b.name}</button>\n',
  '{(me as any)?.site_access ? "Update" : "Send to " + b.name}</button>\n                {b.phone && <WhatsAppNote base={waLink(b.phone, "")} intro={`Hi ${b.name}, about quote ${d.number}. Where to come:`} fieldId="access" label="Send on WhatsApp" className="ml-2 mt-2 inline-flex min-h-10 items-center rounded-full border border-ink/20 bg-white px-4 text-sm font-black" />}\n');
step(c, "client: WhatsApp for the deposit", "wa-deposit", "                      {depositClaimed ? (\n",
  '                      {/* wa-deposit */}\n                      {b.phone && <div className="mt-3 text-center"><WhatsAppNote base={waLink(b.phone, "")} intro={`Hi ${b.name}, I have paid the deposit of ${formatRand(depositOutstanding)} for quote ${d.number}. Please check your account.`} label={`Tell ${b.name} on WhatsApp`} /></div>}\n                      {depositClaimed ? (\n');
step(c, "client: WhatsApp for the invoice", "wa-invoice", "              {unpaidInvoice && (\n                invoiceClaimed ? (",
  '              {/* wa-invoice */}\n              {unpaidInvoice && b.phone && <div className="mt-3 text-center"><WhatsAppNote base={waLink(b.phone, "")} intro={`Hi ${b.name}, I have paid ' + "${formatRand(invoiceBalance)}" + ' for invoice ${d.number}. Please check your account.`} label={`Tell ${b.name} on WhatsApp`} /></div>}\n              {unpaidInvoice && (\n                invoiceClaimed ? (');
save(c);

// ---- owner page
const o = load("src/app/app/documents/[id]/page.tsx");
step(o, "owner: invoice lookups", "const invoicedAs", "  const ent = await entitlement(sb);\n",
`  const ent = await entitlement(sb);
  // The invoice a quote became, or the quote an invoice came from, so the two can be told apart and followed.
  const { data: invoiceRows } = d.type === "quote" ? await sb.from("documents").select("id,number").eq("source_quote_id", id).order("created_at", { ascending: false }).limit(1) : { data: null };
  const invoicedAs = (invoiceRows?.[0] as { id: string; number: string } | undefined) ?? null;
  const { data: fromQuote } = d.type === "invoice" && d.source_quote_id ? await sb.from("documents").select("id,number").eq("id", d.source_quote_id).maybeSingle() : { data: null };
`);
step(o, "owner: no payments on an invoiced quote", "balanceDue > 0 && !invoicedAs", '["sent", "viewed", "accepted"].includes(d.status) && balanceDue > 0)', '["sent", "viewed", "accepted"].includes(d.status) && balanceDue > 0 && !invoicedAs)');
step(o, "owner: next-step text", "depositDue > 0 && !invoicedAs", 'else if (d.status === "accepted" && depositDue > 0) next', 'else if (d.status === "accepted" && depositDue > 0 && !invoicedAs) next');
step(o, "owner: invoiced card", "Invoiced as ", '          {isQuote && d.status === "accepted" && (\n            <ActionCard icon="🧾" title="Create the invoice"',
`          {isQuote && invoicedAs && (
            <ActionCard icon="🧾" title={\`Invoiced as \${invoicedAs.number}\`} description="Payments are recorded on the invoice from now on, so the balance there is the one to trust.">
              <Link href={\`/app/documents/\${invoicedAs.id}\`} className={btnOutline}>Open invoice {invoicedAs.number}</Link>
            </ActionCard>
          )}
          {isQuote && d.status === "accepted" && !invoicedAs && (
            <ActionCard icon="🧾" title="Create the invoice"`);
step(o, "owner: header links", "From quote <Link", '<p className="text-ink/65">{clientName} · {formatRand(d.total_cents)} · <b className="capitalize">{String(d.status).replace("_", " ")}</b></p>\n',
`<p className="text-ink/65">{clientName} · {formatRand(d.total_cents)} · <b className="capitalize">{String(d.status).replace("_", " ")}</b></p>
      {fromQuote && <p className="mt-0.5 text-sm text-ink/55">From quote <Link className="font-bold underline" href={\`/app/documents/\${fromQuote.id}\`}>{fromQuote.number}</Link></p>}
      {invoicedAs && <p className="mt-0.5 text-sm text-ink/55">Invoiced as <Link className="font-bold underline" href={\`/app/documents/\${invoicedAs.id}\`}>{invoicedAs.number}</Link></p>}
`);
save(o);

// ---- server action guard: money goes on the invoice once there is one
const a = load("src/app/app/documents/actions.ts");
step(a, "action: guard", 'eq("source_quote_id", id).limit(1)', "  const wasOpen = doc.status;\n",
`  const wasOpen = doc.status;
  if (doc.type === "quote") {
    // Once a quote has an invoice, payments belong on the invoice.
    const { data: inv } = await sb.from("documents").select("id").eq("source_quote_id", id).limit(1);
    if (inv?.length) redirect(\`/app/documents/\${inv[0].id}\`);
  }
`);
save(a);

// ---- documents list (only if the list update was applied)
if (fs.existsSync("src/app/app/documents/page.tsx")) {
  const l = load("src/app/app/documents/page.tsx");
  if (l.s.includes("const paidBy = new Map")) {
    step(l, "list: invoiced quotes", "const invoicedQuotes", "  for (const p of pays ?? []) paidBy.set(p.document_id, (paidBy.get(p.document_id) ?? 0) + Number(p.amount_cents));\n",
`  for (const p of pays ?? []) paidBy.set(p.document_id, (paidBy.get(p.document_id) ?? 0) + Number(p.amount_cents));
  // Quotes that already became an invoice: the invoice row carries the money from then on.
  const quoteIds = (docs ?? []).filter((d) => d.type === "quote" && d.status === "accepted").slice(0, 150).map((d) => d.id);
  const { data: invRows } = quoteIds.length ? await sb.from("documents").select("source_quote_id").in("source_quote_id", quoteIds) : { data: [] };
  const invoicedQuotes = new Set((invRows ?? []).map((r) => r.source_quote_id as string));
`);
    step(l, "list: part paid", '&& !(d.type === "quote" && invoicedQuotes.has(d.id))', '(d.type === "invoice" || d.type === "quote") && paid > 0 && paid < Number(d.total_cents);', '(d.type === "invoice" || d.type === "quote") && paid > 0 && paid < Number(d.total_cents) && !(d.type === "quote" && invoicedQuotes.has(d.id));');
    step(l, "list: invoiced label", '"Invoiced" : ""', 'd.type === "quote" ? "" :', 'd.type === "quote" ? (invoicedQuotes.has(d.id) ? "Invoiced" : "") :');
    save(l);
  } else console.log("  skipped: documents list (apply yebo-documents-list-paid first)");
}
console.log("Done. Now: NODE_OPTIONS=--max-old-space-size=4096 pnpm build");
