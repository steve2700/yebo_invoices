// "They paid by EFT / cash" one-tap buttons at the TOP of a quote or invoice (records what is still owed), plus an optional "different amount". A quote paid in full needs no invoice.
// Also tidies the client page for a paid quote. Safe to run twice.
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
// Removes the old card that contains `needle`, from its opening line to the closing line.
function removeBlock(f, label, needle, openAt, closeWith) {
  const at = f.s.indexOf(needle);
  if (at < 0) { console.log(`  already: ${label}`); return; }
  let start = f.s.lastIndexOf(openAt, at);
  const end0 = f.s.indexOf(closeWith, at);
  if (start < 0 || end0 < 0) { console.error(`MISSING anchor "${label}" in ${f.file} - send me ${f.file}`); process.exit(1); }
  start = f.s.lastIndexOf("\n", start) + 1;
  let end = end0 + closeWith.length; if (f.s[end] === "\n") end += 1;
  f.s = f.s.slice(0, start) + f.s.slice(end); f.changed = true; console.log(`  done: ${label}`);
}

// Earlier version of this box (amount field first): take it out so this version replaces it.
function removeBetween(f, label, startStr, endStr) {
  const a = f.s.indexOf(startStr);
  if (a < 0) return;
  const b = f.s.indexOf(endStr, a);
  if (b < 0) { console.error(`MISSING anchor "${label}" in ${f.file} - send me ${f.file}`); process.exit(1); }
  f.s = f.s.slice(0, a) + f.s.slice(b); f.changed = true; console.log(`  replaced: ${label}`);
}

// 1. The server action
const actions = load("src/app/app/documents/actions.ts");
{
  // Repair: an earlier version read doc.status before checking that doc exists.
  const bad = "  const wasOpen = doc.status;\n  if (!doc || !open) redirect(`/app/documents/${id}`);";
  if (actions.s.includes(bad)) { actions.s = actions.s.replace(bad, () => "  if (!doc || !open) redirect(`/app/documents/${id}`);\n  const wasOpen = doc.status;"); actions.changed = true; console.log("  repaired: wasOpen order"); }
}
if (actions.s.includes("const wasOpen") === false) removeBetween(actions, "old recordPayment", "// Money that reached the owner outside Yebo", "export async function markDepositReceived");
step(actions, "action: recordPayment", "export async function recordPayment", "export async function markDepositReceived(fd: FormData) {",
`// Money that reached the owner outside Yebo (EFT or cash): the whole balance or any part of it.
// A quote that is paid in full is marked paid, so it needs no invoice and stops showing as "said yes, no invoice yet".
export async function recordPayment(fd: FormData) {
  const id = String(fd.get("id"));
  const method = fd.get("method") === "cash" ? "cash" : "eft";
  const sb = await createClient();
  const { data: doc } = await sb.from("documents").select("total_cents,type,status,payment_plan,deposit_percent").eq("id", id).single();
  const open = doc && ((doc.type === "invoice" && ["sent", "viewed", "partially_paid"].includes(doc.status)) || (doc.type === "quote" && ["sent", "viewed", "accepted"].includes(doc.status)));
  if (!doc || !open) redirect(\`/app/documents/\${id}\`);
  const wasOpen = doc.status;
  const { data: pays } = await sb.from("payments").select("amount_cents").eq("document_id", id);
  const balance = Number(doc.total_cents) - (pays ?? []).reduce((a, p) => a + Number(p.amount_cents), 0);
  if (balance <= 0) redirect(\`/app/documents/\${id}\`);
  let text = String(fd.get("amount") ?? "").replace(/[^\\d.,]/g, "");
  if (text.includes(".") && text.includes(",")) text = text.replace(/,/g, "");
  else text = text.replace(",", ".");
  // One tap records what is due now: the deposit while it is still owing on a quote, otherwise the whole balance.
  const depositLeft = doc.type === "quote" ? depositCents(doc) - (Number(doc.total_cents) - balance) : 0;
  const oneTap = depositLeft > 0 ? depositLeft : balance;
  const typed = text ? Math.round(parseFloat(text) * 100) : oneTap;
  if (!Number.isFinite(typed) || typed <= 0) redirect(\`/app/documents/\${id}\`);
  const amount = Math.min(typed, balance);
  const covered = amount >= balance;
  // The payment is the money record. If it fails we stop and never touch the status.
  const { data: payRow, error: payError } = await sb.from("payments").insert({ document_id: id, amount_cents: amount, method }).select("id").single();
  if (payError) throw new Error(\`Could not record the payment: \${payError.message}\`);
  // Money in means the client said yes, even if they never tapped Accept.
  const newStatus = covered ? "paid" : doc.type === "invoice" ? "partially_paid" : wasOpen !== "accepted" ? "accepted" : null;
  if (newStatus && newStatus !== doc.status) {
    const { error: statusError } = await sb.from("documents").update({ status: newStatus }).eq("id", id);
    if (statusError) throw new Error(\`Payment saved but the status update failed: \${statusError.message}\`);
  }
  await logEvent(sb, id, "paid");
  await sendPaymentReceipt(id, amount, method, String(payRow?.id ?? Date.now()));
  revalidatePath(\`/app/documents/\${id}\`);
  revalidatePath("/app");
  redirect(\`/app/documents/\${id}\`);
}

export async function markDepositReceived(fd: FormData) {`);
save(actions);

// 2. The owner's document page
const page = load("src/app/app/documents/[id]/page.tsx");
step(page, "page: import", "recordPayment, ", "markDepositReceived, markPaid, ", "markDepositReceived, markPaid, recordPayment, ");
if (page.s.includes("const canRecordPayment") && !page.s.includes("quoteDepositLeft")) {
  page.s = page.s.replace(/  const canRecordPayment = [^\n]*\n  const recordDefault = [^\n]*\n  const recordClaimed = [^\n]*\n/, () => ""); page.changed = true;
}
step(page, "page: values", "quoteDepositLeft", "  const reminderMsg = [",
`  const quoteDepositLeft = isQuote ? Math.max(depositCents(d) - amountPaid, 0) : 0;
  const canRecordPayment = waitingOnPayment || (isQuote && ["sent", "viewed", "accepted"].includes(d.status) && balanceDue > 0);
  const recordDefault = quoteDepositLeft > 0 ? quoteDepositLeft : balanceDue;
  const recordClaimed = depositClaimed || invoiceClaimed;
  const reminderMsg = [`);
if (page.s.includes("defaultValue={String(Number((recordDefault") || (page.s.includes('id="record-payment"') && !page.s.includes("Recording it also marks"))) removeBetween(page, "old top box", "      {canRecordPayment && (\n        <section aria-labelledby=\"record-payment\"", "      {/* ---------- 1. SEND ---------- */}");
step(page, "page: buttons at the top", 'id="record-payment"', "      {/* ---------- 1. SEND ---------- */}",
`      {canRecordPayment && (
        <section aria-labelledby="record-payment" className="mt-6 rounded-2xl border-2 border-yebo/40 bg-white p-5 shadow-sm">
          <div className="flex items-start gap-3">
            <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-xl bg-lime/40 text-xl">💰</span>
            <div>
              <h2 id="record-payment" className="font-extrabold text-ink">{isQuote && quoteDepositLeft > 0 ? "Deposit received?" : \`Did \${first} pay you outside Yebo?\`}</h2>
              <p className="mt-1 text-sm leading-6 text-ink/65">
                {recordClaimed ? \`\${first} says they have paid. \` : ""}One tap records <b>{formatRand(recordDefault)}</b>. {isQuote ? (d.status === "accepted" ? "No invoice needed. Once the quote is paid in full, it is done." : "Recording it also marks the quote as accepted. No invoice needed.") : "Payments made on the client page are recorded for you automatically."}
              </p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <form action={recordPayment}>
              <input type="hidden" name="id" value={d.id} /><input type="hidden" name="method" value="eft" />
              <SubmitButton pendingLabel="Recording payment…" className={btnPrimary}>They paid by EFT</SubmitButton>
            </form>
            <form action={recordPayment}>
              <input type="hidden" name="id" value={d.id} /><input type="hidden" name="method" value="cash" />
              <SubmitButton pendingLabel="Recording payment…" className={btnOutline}>They paid cash</SubmitButton>
            </form>
          </div>
          <details className="mt-3">
            <summary className="cursor-pointer text-sm font-bold text-ink/55 underline underline-offset-2">Paid a different amount?</summary>
            <form action={recordPayment} className="mt-3">
              <input type="hidden" name="id" value={d.id} />
              <label htmlFor="pay-amount" className="block text-xs font-extrabold uppercase tracking-[0.12em] text-ink/55">Amount received (R)</label>
              <input id="pay-amount" name="amount" inputMode="decimal" autoComplete="off" placeholder="For example 2500" className="mt-1 min-h-12 w-full rounded-xl border-2 border-ink/15 px-4 text-lg font-extrabold text-ink focus-visible:border-yebo focus-visible:outline-none" />
              <fieldset className="mt-3 flex flex-wrap gap-2">
                <legend className="sr-only">How were you paid?</legend>
                <label className="cursor-pointer"><input type="radio" name="method" value="eft" defaultChecked className="peer sr-only" /><span className="inline-flex min-h-11 items-center rounded-xl border-2 border-ink/15 px-5 text-sm font-bold text-ink peer-checked:border-yebo peer-checked:bg-lime/40">EFT</span></label>
                <label className="cursor-pointer"><input type="radio" name="method" value="cash" className="peer sr-only" /><span className="inline-flex min-h-11 items-center rounded-xl border-2 border-ink/15 px-5 text-sm font-bold text-ink peer-checked:border-yebo peer-checked:bg-lime/40">Cash</span></label>
              </fieldset>
              <SubmitButton pendingLabel="Recording payment…" className={\`\${btnOutline} mt-3\`}>Record this amount</SubmitButton>
            </form>
          </details>
        </section>
      )}

      {/* ---------- 1. SEND ---------- */}`);
removeBlock(page, "page: old EFT/cash card", 'title="Did they pay you outside Yebo?"', "<ActionCard", "</ActionCard>");
removeBlock(page, "page: old deposit card", "still to come`}", '{isQuote && d.status === "accepted" && depositOutstanding > 0 && (', "</ActionCard>\n          )}");
step(page, "page: wording", "record it in the box above", 'text: "Create the invoice below. The deposit is credited to it automatically, so your client only pays the balance."', 'text: "Create the invoice below. The deposit is credited to it automatically, so your client only pays the balance. If they pay the rest without an invoice, record it in the box above."');
save(page);

// 3. The client page: a paid quote says so
const d = load("src/app/d/[token]/page.tsx");
step(d, "client page: heading", 'isQuote ? (d.status === "paid" ? "Total paid"', '{isQuote ? "Estimated total" :', '{isQuote ? (d.status === "paid" ? "Total paid" : "Estimated total") :');
step(d, "client page: pill", 'isQuote ? (d.status === "paid" ? "Paid in full"', "{isQuote ? validLabel(d.expiry_date, southAfricaDate()) :", '{isQuote ? (d.status === "paid" ? "Paid in full" : validLabel(d.expiry_date, southAfricaDate())) :');
save(d);
console.log("Done. Now: NODE_OPTIONS=--max-old-space-size=4096 pnpm build");
