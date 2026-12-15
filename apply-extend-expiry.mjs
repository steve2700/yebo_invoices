// "Extend this quote" on every open quote (not only expired ones): 7, 14 or 30 days from today, or a date you pick.
// The client's link never changes. Safe to run twice.
import fs from "node:fs";

function edit(file, steps) {
  if (!fs.existsSync(file)) { console.error(`MISSING ${file} - send me ${file}`); process.exit(1); }
  const raw = fs.readFileSync(file, "utf8"); const crlf = raw.includes("\r\n"); let s = raw.replace(/\r\n/g, "\n"); let changed = false;
  for (const st of steps) {
    if (s.includes(st.marker)) { console.log(`  already: ${st.label}`); continue; }
    if (!s.includes(st.from)) {
      if (st.optional) { console.log(`  skipped: ${st.label}`); continue; }
      console.error(`MISSING anchor "${st.label}" in ${file} - send me ${file}`); process.exit(1);
    }
    s = s.replace(st.from, () => st.to); changed = true; console.log(`  done: ${st.label}`);
  }
  if (changed) fs.writeFileSync(file, crlf ? s.replace(/\n/g, "\r\n") : s);
}

const ACTION = `

// The owner gives the client more time on a quote that is still open (or just expired). The link never changes.
// Quick choices count days from today; a picked date must be today or later.
export async function changeExpiry(fd: FormData) {
  const id = fd.get("id");
  if (!idOk(id)) return;
  const today = southAfricaDate();
  const days = String(fd.get("days") ?? "");
  let date = String(fd.get("date") ?? "");
  if (/^\\d{1,3}$/.test(days)) {
    const base = new Date(today + "T00:00:00Z");
    base.setUTCDate(base.getUTCDate() + Number(days));
    date = base.toISOString().slice(0, 10);
  }
  let result = "bad";
  if (/^\\d{4}-\\d{2}-\\d{2}$/.test(date) && date >= today) {
    const sb = await createClient();
    // RLS only lets you see your own quotes, so finding it here proves it is yours.
    const { data: own } = await sb.from("documents").select("id,type,status").eq("id", id).maybeSingle();
    const { count: newer } = await sb.from("documents").select("id", { count: "exact", head: true }).eq("revises_id", id).neq("status", "draft");
    if (!own || own.type !== "quote" || !["sent", "viewed", "expired"].includes(own.status) || (newer ?? 0) > 0) result = "closed";
    else {
      const patch = { expiry_date: date, revive_requested_at: null };
      let saved = await sb.from("documents").update(patch).eq("id", id).select("expiry_date");
      if (saved.error || !saved.data?.length) {
        console.error("[expiry] normal save did not stick, retrying:", saved.error?.message ?? "no row changed");
        saved = await createAdminClient().from("documents").update(patch).eq("id", id).select("expiry_date");
      }
      if (saved.error || !saved.data?.length) { console.error("[expiry] could not save:", saved.error?.message ?? "no row changed"); result = "failed"; }
      else {
        if (own.status === "expired") {
          const back = await sb.from("documents").update({ status: "sent" }).eq("id", id).eq("type", "quote").eq("status", "expired").select("id");
          if (back.error || !back.data?.length) await createAdminClient().from("documents").update({ status: "sent" }).eq("id", id).eq("type", "quote").eq("status", "expired");
        }
        result = "saved";
      }
    }
  }
  revalidatePath(\`/app/documents/\${id}\`);
  revalidatePath("/app/documents");
  revalidatePath("/app");
  redirect(\`/app/documents/\${id}?expiry=\${result}\`);
}
`;

edit("src/app/app/documents/revise-actions.ts", [
  { label: "changeExpiry action", marker: "export async function changeExpiry", from: `  revalidatePath(\`/app/documents/\${id}\`);\n  revalidatePath("/app");\n  redirect(\`/app/documents/\${id}\`);\n}\n`, to: `  revalidatePath(\`/app/documents/\${id}\`);\n  revalidatePath("/app");\n  redirect(\`/app/documents/\${id}\`);\n}\n` + ACTION },
]);

const CARD = `          {["sent", "viewed", "expired"].includes(d.status) && (
            <>
              {expiryResult === "saved" && <p role="status" className="rounded-2xl bg-lime/40 p-3 text-sm font-bold text-ink">Saved. {first}'s link now works until the new date. Nothing needs to be sent again.</p>}
              {expiryResult === "failed" && <p role="alert" className="rounded-2xl bg-orange/15 p-3 text-sm font-bold text-ink">Could not save the new date. Please try again, and tell me if it keeps happening.</p>}
              {expiryResult === "bad" && <p role="alert" className="rounded-2xl bg-orange/15 p-3 text-sm font-bold text-ink">Pick today or a later date.</p>}
              {expiryResult === "closed" && <p role="alert" className="rounded-2xl bg-orange/15 p-3 text-sm font-bold text-ink">This quote can no longer be extended, for example because a revised quote has been sent.</p>}
              <ActionCard icon="📅" title={expired ? "This quote has expired" : d.expiry_date ? \`Valid until \${formatDate(d.expiry_date)}\` : "Give this quote more time"} description={\`Does \${first} need more time? Pick a new date. The link stays exactly the same, so nothing needs to be sent again.\`}>
                <div className="flex flex-wrap items-center gap-2">
                  {[["7", "In 7 days"], ["14", "In 14 days"], ["30", "In 30 days"]].map(([n, label]) => (
                    <form key={n} action={changeExpiry}>
                      <input type="hidden" name="id" value={d.id} />
                      <input type="hidden" name="days" value={n} />
                      <SubmitButton pendingLabel="Saving…" className={btnOutline}>{label}</SubmitButton>
                    </form>
                  ))}
                </div>
                <form action={changeExpiry} className="mt-3 flex flex-wrap items-center gap-2">
                  <input type="hidden" name="id" value={d.id} />
                  <input type="date" name="date" min={today} required defaultValue={d.expiry_date && d.expiry_date >= today ? d.expiry_date : undefined} className="min-h-11 rounded-xl border-2 border-ink/15 bg-white px-3 text-sm font-bold text-ink" />
                  <SubmitButton pendingLabel="Saving…" className={btnOutline}>Save date</SubmitButton>
                </form>
              </ActionCard>
            </>
          )}
`;

edit("src/app/app/documents/[id]/page.tsx", [
  { label: "import", marker: "changeExpiry, extendQuote", from: "import { changeDueDate, extendQuote, reviseQuote }", to: "import { changeDueDate, changeExpiry, extendQuote, reviseQuote }" },
  { label: "search params type", marker: "due?: string; expiry?: string", from: "due?: string }> }) {", to: "due?: string; expiry?: string }> }) {" },
  { label: "read param", marker: "expiry: expiryResult", from: "due: dueResult } = await searchParams;", to: "due: dueResult, expiry: expiryResult } = await searchParams;" },
  { label: "client-asked card only when asked", marker: "{d.revive_requested_at && (", from: "{(d.revive_requested_at || expired) && (", to: "{d.revive_requested_at && (" },
  { label: "extend card", marker: "changeExpiry}", from: `          <ActionCard icon="✏️" title="Send a revised quote"`, to: CARD + `          <ActionCard icon="✏️" title="Send a revised quote"` },
  { label: "expired hint", marker: "Extend it in the box below", optional: true, from: "can no longer accept it. Duplicate it to send a fresh one.", to: "can no longer accept it. Extend it in the box below and the same link works again, or duplicate it to send a fresh one." },
]);
console.log("Done. Now: pnpm build");
