import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { formatRand } from "@/lib/money";
import { formatDate, waLink } from "@/lib/dates";
import { greetingName } from "@/lib/names";
import { appUrl } from "@/lib/url";
import { formatSouthAfricaDateTime, southAfricaDate } from "@/lib/time";
import { entitlement } from "@/lib/subscription";
import { depositCents } from "@/lib/deposit";
import SubmitButton from "@/components/SubmitButton";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import CopyButton from "../CopyButton";
import AiMessageComposer from "../AiMessageComposer";
import SendEmailCard from "../SendEmailCard";
import CreditNoteCard from "../CreditNoteCard";
import ConfirmForm from "../ConfirmForm";
import { convertToInvoice, deleteDraft, duplicateDocument, markDepositReceived, markPaid, recordPayment, reopenQuote, sendDraft, startRecurring, stopRecurring, deletePhoto } from "../actions";
import { changeDueDate, changeExpiry, extendQuote, reviseQuote } from "../revise-actions";
import { ordinal } from "@/lib/recurring";
import { viewDetail } from "@/lib/view-time";
import { createAdminClient } from "@/lib/supabase/admin";

const EVENT_LABELS: Record<string, string> = {
  sent: "Sent to client",
  emailed: "Emailed to client",
  viewed: "Opened by client",
  accepted: "Accepted by client",
  declined: "Declined by client",
  reminder_sent: "Reminder sent",
  paid: "Payment received",
  deposit_claimed: "Client says they have paid",
  expiry_reminder: "Expiry reminder emailed to client",
  change_requested: "Client asked for a change",
  reopened: "Quote reopened",
  promise_to_pay: "Client promised a payment date",
  snoozed: "Client said \"not yet\" and picked a follow-up day",
  snooze_followup: "Follow-up day reached, you and the client were reminded",
};

type StepState = "done" | "current" | "todo" | "bad";

// Where this document is on its journey, shown as a simple strip so nobody wonders what happens next.
function journey(type: string, status: string): { label: string; state: StepState }[] {
  const isQuote = type === "quote";
  const lastLabel = isQuote ? (status === "declined" ? "Declined" : "Accepted") : "Paid";
  const position: Record<string, number> = { draft: 0, sent: 1, viewed: 2, partially_paid: 2, accepted: 3, declined: 3, paid: 3, expired: 1 };
  const at = position[status] ?? 0;
  const labels = ["Draft", "Sent", "Opened", lastLabel];
  return labels.map((label, index) => {
    if (index === 3 && status === "declined") return { label, state: "bad" as const };
    if (index < at) return { label, state: "done" as const };
    if (index === at) return { label, state: at === 3 ? ("done" as const) : ("current" as const) };
    return { label, state: "todo" as const };
  });
}

function JourneyStrip({ steps }: { steps: { label: string; state: StepState }[] }) {
  return (
    <ol aria-label="Progress" className="mt-5 flex items-center">
      {steps.map((step, index) => (
        <li key={step.label} className="flex flex-1 items-center last:flex-none">
          <div className="flex flex-col items-center gap-1.5">
            <span
              style={{ "--d": `${index * 0.12}s` } as React.CSSProperties}
              className={`pop-in grid size-8 place-items-center rounded-full text-xs font-extrabold ${
                step.state === "done" ? "bg-yebo text-white" : step.state === "current" ? "bg-white text-yebo ring-2 ring-yebo" : step.state === "bad" ? "bg-orange text-white" : "bg-ink/5 text-ink/35"
              }`}
            >
              {step.state === "done" ? "✓" : step.state === "bad" ? "✕" : index + 1}
            </span>
            <span className={`text-[11px] font-bold ${step.state === "todo" ? "text-ink/35" : "text-ink/75"}`}>{step.label}</span>
          </div>
          {index < steps.length - 1 && (
            <span aria-hidden="true" className={`mx-1.5 mb-5 h-0.5 flex-1 rounded-full ${step.state === "done" ? "bg-yebo" : "bg-ink/10"}`} />
          )}
        </li>
      ))}
    </ol>
  );
}

function Section({ title, hint, children }: { title: string; hint?: string; children: React.ReactNode }) {
  return (
    <section className="mt-8 print:hidden">
      <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-ink/50">{title}</h2>
      {hint && <p className="mt-1 text-sm text-ink/55">{hint}</p>}
      <div className="mt-3 flex flex-col gap-3">{children}</div>
    </section>
  );
}

// One action: what it does, written for a busy person, with the control underneath.
function ActionCard({ icon, title, description, children }: { icon: React.ReactNode; title: string; description: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-ink/10 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex items-start gap-3">
        <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-xl bg-ink/5 text-lg">{icon}</span>
        <div className="min-w-0 flex-1">
          <h3 className="font-extrabold text-ink">{title}</h3>
          <p className="mt-1 text-sm leading-6 text-ink/65">{description}</p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">{children}</div>
    </div>
  );
}

const btnPrimary = "inline-flex min-h-11 items-center justify-center rounded-xl bg-yebo px-5 py-2.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-yebo-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yebo focus-visible:ring-offset-2";
const btnDark = "inline-flex min-h-11 items-center justify-center rounded-xl bg-ink px-5 py-2.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-ink/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2";
const btnOutline = "inline-flex min-h-11 items-center justify-center rounded-xl border-2 border-ink/15 px-4 py-2 text-sm font-bold text-ink transition hover:bg-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yebo focus-visible:ring-offset-2";

export default async function DocumentPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ photos?: string; credit?: string; issued?: string; due?: string; expiry?: string }> }) {
  const { id } = await params;
  const { photos: photosFlag, credit: creditFlag, issued: issuedFlag, due: dueResult, expiry: expiryResult } = await searchParams;
  const sb = await createClient();
  const { data: d } = await sb.from("documents").select("*,clients(name,email,whatsapp_number,statement_token)").eq("id", id).single();
  if (!d) notFound();
  const [{ data: biz }, { data: events }, { data: payments }, { data: messages }] = await Promise.all([
    sb.from("businesses").select("name,email").single(),
    (async () => {
      // Falls back to the older columns if the view-time SQL has not been run yet, so the page never breaks.
      const full = await sb.from("events").select("type,created_at,seconds,scroll_pct").eq("document_id", id).order("created_at", { ascending: false });
      if (!full.error) return full;
      return await sb.from("events").select("type,created_at").eq("document_id", id).order("created_at", { ascending: false });
    })(),
    sb.from("payments").select("amount_cents,method").eq("document_id", id),
    sb.from("document_messages").select("id,kind,body,file_path,created_at").eq("document_id", id).order("created_at", { ascending: false }).limit(20),
  ]);
  // These rows only came back because the signed-in user owns this document, so short-lived links to proofs are safe to make.
  const proofLinks = new Map<string, string>();
  const proofRows = (messages ?? []).filter((m) => m.kind === "proof" && m.file_path);
  if (proofRows.length) {
    try {
      const admin = createAdminClient();
      for (const m of proofRows) {
        const { data: signed } = await admin.storage.from("payment-proofs").createSignedUrl(m.file_path as string, 3600);
        if (signed?.signedUrl) proofLinks.set(m.id as string, signed.signedUrl);
      }
    } catch (error) { console.error("[proof links]", error); }
  }
  const { count: openInvoiceCount } = d.type === "invoice" ? await sb.from("documents").select("id", { count: "exact", head: true }).eq("client_id", d.client_id).eq("type", "invoice").in("status", ["sent", "viewed", "partially_paid"]) : { count: 0 };
  const [{ data: photoRows }, { data: recurring }] = await Promise.all([
    sb.from("document_photos").select("id,path").eq("document_id", id).order("created_at"),
    sb.from("recurring_invoices").select("id,day_of_month,next_run").eq("source_document_id", id).eq("active", true).maybeSingle(),
  ]);
  const photoUrls = new Map<string, string>();
  if ((photoRows ?? []).length) {
    try {
      const admin = createAdminClient();
      for (const ph of photoRows ?? []) {
        const { data: signed } = await admin.storage.from("quote-photos").createSignedUrl(ph.path as string, 3600);
        if (signed?.signedUrl) photoUrls.set(ph.id as string, signed.signedUrl);
      }
    } catch (error) { console.error("[photos] links", error); }
  }
  const client = Array.isArray(d.clients) ? d.clients[0] : d.clients;
  // Credit notes: the ones issued against this invoice, or (for a credit note) the invoice it belongs to.
  const { data: creditRows } = d.type === "invoice" ? await sb.from("documents").select("id,number,total_cents,issue_date").eq("credit_for_id", id).order("created_at") : { data: null };
  const { data: creditedInvoice } = d.type === "credit_note" && d.credit_for_id ? await sb.from("documents").select("id,number,total_cents").eq("id", d.credit_for_id).maybeSingle() : { data: null };
  const ent = await entitlement(sb);
  // The invoice a quote became, or the quote an invoice came from, so the two can be told apart and followed.
  const { data: invoiceRows } = d.type === "quote" ? await sb.from("documents").select("id,number").eq("source_quote_id", id).order("created_at", { ascending: false }).limit(1) : { data: null };
  const invoicedAs = (invoiceRows?.[0] as { id: string; number: string } | undefined) ?? null;
  const { data: fromQuote } = d.type === "invoice" && d.source_quote_id ? await sb.from("documents").select("id,number").eq("id", d.source_quote_id).maybeSingle() : { data: null };
  const remindersAllowed = !ent.enforced || Boolean(ent.plan?.reminders);

  const isQuote = d.type === "quote";
  const kind = isQuote ? "quote" : "invoice";
  const clientName: string = client?.name ?? "your client";
  const first = greetingName(client?.name);
  const link = `${appUrl()}/d/${d.public_token}`;
  const msg = `Hi ${first}, here is your ${kind} ${d.number} from ${biz?.name}: ${link}`;

  const businessEmail: string | null = typeof biz?.email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(biz.email.trim()) ? biz.email.trim() : null;

  if (d.type === "credit_note") {
    const lastEmailedCredit = (events ?? []).find((event) => event.type === "emailed");
    const creditMsg = `Hi ${first}, ${biz?.name ?? "we"} issued you a credit note ${d.number} for ${formatRand(d.total_cents)}${creditedInvoice ? ` against invoice ${creditedInvoice.number}` : ""}. View it here: ${link}`;
    return (
      <main className="mx-auto max-w-xl px-5 py-8">
        <Link href={creditedInvoice ? `/app/documents/${creditedInvoice.id}` : "/app/documents"} className="text-sm font-semibold text-ink/50 hover:text-ink">← {creditedInvoice ? `Back to invoice ${creditedInvoice.number}` : "All documents"}</Link>
        <p className="mt-3 text-xs font-extrabold uppercase tracking-[0.16em] text-orange">Credit note</p>
        <h1 className="text-2xl font-extrabold">{d.number}</h1>
        <p className="text-ink/65">{clientName} · {formatRand(d.total_cents)} credited{creditedInvoice ? <> · against <Link className="font-bold underline" href={`/app/documents/${creditedInvoice.id}`}>{creditedInvoice.number}</Link></> : null}</p>
        {issuedFlag && <div role="status" className="mt-5 rounded-2xl border border-yebo/30 bg-lime/30 p-4"><p className="font-extrabold">Credit note issued</p><p className="mt-1 text-sm text-ink/70">The invoice balance has been lowered. Now send it to {first} so they have it for their records.</p></div>}
        <div className="mt-5 rounded-2xl bg-white p-4 text-sm shadow-sm ring-1 ring-black/5">
          <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-ink/50">Reason</p>
          <p className="mt-1">{d.note}</p>
        </div>
        <Section title={`Send it to ${first}`} hint="They see what was credited and what they still owe.">
          <SendEmailCard documentId={d.id} kind="invoice" clientName={clientName} clientFirstName={first} clientEmail={client?.email ?? null} businessEmail={businessEmail} lastEmailedAt={lastEmailedCredit ? formatSouthAfricaDateTime(lastEmailedCredit.created_at) : null} />
          <ActionCard icon={<WhatsAppIcon className="size-6 text-[#25D366]" />} title="Send on WhatsApp" description="WhatsApp opens with the message written. You tap send.">
            <a href={waLink(client?.whatsapp_number ?? null, creditMsg)} target="_blank" rel="noreferrer" className={btnOutline}>Open WhatsApp</a>
          </ActionCard>
          <ActionCard icon="📄" title="Download the PDF" description="A copy for your records.">
            <a href={`/d/${d.public_token}/pdf`} className={btnOutline}>Download PDF</a>
          </ActionCard>
          <ActionCard icon="🔗" title="Copy the client link" description="Paste it into any chat or email."><CopyButton text={link} /></ActionCard>
        </Section>
      </main>
    );
  }

  const amountPaid = (payments ?? []).reduce((total, payment) => total + Number(payment.amount_cents), 0);
  const balanceDue = Math.max(Number(d.total_cents) - amountPaid, 0);
  const creditedCents = (payments ?? []).filter((payment) => payment.method === "credit").reduce((total, payment) => total + Number(payment.amount_cents), 0);
  const canCredit = d.type === "invoice" && ["sent", "viewed", "partially_paid"].includes(d.status) && balanceDue > 0;
  const isDraft = d.status === "draft";
  const today = southAfricaDate();
  const expired = isQuote && d.expiry_date && d.expiry_date < today;
  const waitingOnQuote = isQuote && (d.status === "sent" || d.status === "viewed") && !expired;
  const waitingOnPayment = !isQuote && !isDraft && d.status !== "paid" && balanceDue > 0;
  const views = (events ?? []).filter((event) => event.type === "viewed");
  const viewSeconds = views.reduce((s, v) => s + Number((v as { seconds?: number | null }).seconds ?? 0), 0);
  const viewScroll = views.reduce((m, v) => Math.max(m, Number((v as { scroll_pct?: number | null }).scroll_pct ?? 0)), 0);
  const viewExtra = viewDetail(viewSeconds, viewScroll);
  const viewsText = views.length ? `Opened ${views.length} time${views.length === 1 ? "" : "s"} · last ${formatSouthAfricaDateTime(views[0].created_at)}${viewExtra ? ` · ${viewExtra}` : ""}` : null;
  const promisedUntil = !isQuote ? ((messages ?? []).find((m) => m.kind === "promise" && String(m.body) >= today)?.body as string | undefined) ?? null : null;
  const invoiceClaimed = !isQuote && !isDraft && d.status !== "paid" && balanceDue > 0 && (events ?? []).some((event) => event.type === "deposit_claimed");
  const lastEmailed = (events ?? []).find((event) => event.type === "emailed");
  // Deposit on an accepted quote: what is due, what has arrived, and whether the client says they have paid.
  const depositDue = isQuote && d.status === "accepted" ? depositCents(d) : 0;
  const depositOutstanding = Math.max(depositDue - amountPaid, 0);
  const depositClaimed = depositOutstanding > 0 && (events ?? []).some((event) => event.type === "deposit_claimed");

  const quoteDepositLeft = isQuote ? Math.max(depositCents(d) - amountPaid, 0) : 0;
  const canRecordPayment = waitingOnPayment || (isQuote && ["sent", "viewed", "accepted"].includes(d.status) && balanceDue > 0 && !invoicedAs);
  const recordDefault = quoteDepositLeft > 0 ? quoteDepositLeft : balanceDue;
  const recordClaimed = depositClaimed || invoiceClaimed;
  const reminderMsg = [
    `Hi ${first},`,
    `A friendly reminder from ${biz?.name ?? "our team"} that invoice ${d.number} has an outstanding balance of ${formatRand(balanceDue)}.`,
    d.due_date ? `Due date: ${formatDate(d.due_date)}.` : null,
    `Please use ${d.number} as your payment reference.`,
    "If you have already paid, thank you. Please disregard this reminder.",
    `View invoice: ${link}`,
  ].filter(Boolean).join("\n\n");
  const followUpMsg = [
    `Hi ${first},`,
    `Just checking in on quote ${d.number} for ${formatRand(d.total_cents)} from ${biz?.name ?? "our team"}.`,
    d.expiry_date ? `It is valid until ${formatDate(d.expiry_date)}.` : null,
    `View and accept it here: ${link}`,
    "If you would like anything changed, just reply to this message.",
  ].filter(Boolean).join("\n\n");

  // The single most useful thing to do right now, in plain words.
  let next: { tone: "go" | "wait" | "done" | "stop"; title: string; text: string };
  if (isDraft) next = { tone: "go", title: `Next step: send it to ${first}`, text: `Your ${kind} is saved as a draft and ${first} cannot see it yet. Email it or send it on WhatsApp below.` };
  else if (d.status === "accepted" && depositClaimed) next = { tone: "go", title: `${first} says the deposit is paid`, text: `Check your bank for ${formatRand(depositOutstanding)} with the reference ${d.number}. When it has arrived, tap "Deposit received" below.` };
  else if (d.status === "accepted" && depositOutstanding > 0) next = { tone: "wait", title: `${first} said yes. Waiting for the ${formatRand(depositOutstanding)} deposit`, text: "They can pay it from the quote page, online or by EFT. You will get an email the moment they do. If they paid you another way, record it below." };
  else if (d.status === "accepted" && depositDue > 0 && !invoicedAs) next = { tone: "go", title: `${first} said yes and the deposit is in`, text: "Create the invoice below. The deposit is credited to it automatically, so your client only pays the balance. If they pay the rest without an invoice, record it in the box above." };
  else if (d.status === "accepted") next = { tone: "go", title: `${first} said yes!`, text: "Turn this accepted quote into an invoice in one tap. The job details carry over, so there is no retyping." };
  else if (d.status === "declined") next = { tone: "stop", title: `${first} declined this quote`, text: "A friendly message asking what they would like changed can win it back. You can also duplicate it, adjust it and send a new one." };
  else if (d.status === "paid" && !isQuote && creditedCents > 0 && amountPaid - creditedCents <= 0) next = { tone: "done", title: "Settled by credit note", text: "This invoice was fully credited, so nothing is owed and no payment came in." };
  else if (d.status === "paid") next = { tone: "done", title: "Paid in full. Well done.", text: "Nothing more to do. A quick thank you on WhatsApp goes a long way, and your dashboard has already been updated." };
  else if (expired) next = { tone: "stop", title: "This quote has expired", text: `${first} can no longer accept it. Extend it in the box below and the same link works again, or duplicate it to send a fresh one.` };
  else if (d.status === "sent") next = { tone: "wait", title: `Waiting for ${first} to open it`, text: "You will see it here the moment they do. If you have not heard anything in a day or two, send a gentle follow-up." };
  else if (d.status === "viewed" && isQuote) next = { tone: "wait", title: `${first} has opened your quote`, text: "They are looking at it. If you have not heard back in a couple of days, a friendly follow-up helps." };
  else if (invoiceClaimed) next = { tone: "go", title: `${first} says they have paid`, text: `Check your bank for ${formatRand(balanceDue)} with the reference ${d.number}. When it has arrived, record the payment below. Bank transfers can take a day to show.` };
  else if (promisedUntil) next = { tone: "wait", title: `${first} promised to pay by ${formatDate(promisedUntil)}`, text: "Automatic reminders are paused until that day. If the money has not arrived by then, a friendly message is the next step." };
  else next = { tone: "wait", title: `Waiting for ${first} to pay`, text: `${formatRand(balanceDue)} is still due. Clients can pay online, or by EFT with your reference ${d.number}. A friendly reminder helps if it goes quiet.` };

  const toneClasses = {
    go: "border-yebo/30 bg-lime/25",
    wait: "border-ink/10 bg-white",
    done: "border-yebo/30 bg-lime/35",
    stop: "border-orange/30 bg-orange/10",
  }[next.tone];

  return (
    <main className="mx-auto max-w-xl px-5 py-8">
      <Link href="/app/documents" className="text-sm font-semibold text-ink/50 hover:text-ink">← All documents</Link>
      <h1 className="mt-2 text-2xl font-extrabold">{d.number}</h1>
      <p className="text-ink/65">{clientName} · {formatRand(d.total_cents)} · <b className="capitalize">{String(d.status).replace("_", " ")}</b></p>
      {fromQuote && <p className="mt-0.5 text-sm text-ink/55">From quote <Link className="font-bold underline" href={`/app/documents/${fromQuote.id}`}>{fromQuote.number}</Link></p>}
      {invoicedAs && <p className="mt-0.5 text-sm text-ink/55">Invoiced as <Link className="font-bold underline" href={`/app/documents/${invoicedAs.id}`}>{invoicedAs.number}</Link></p>}

      <JourneyStrip steps={journey(d.type, d.status)} />

      <div role="status" className={`fade-up mt-6 rounded-2xl border p-4 ${toneClasses}`}>
        <p className="font-extrabold text-ink">{next.title}</p>
        <p className="mt-1 text-sm leading-6 text-ink/70">{next.text}</p>
        {viewsText && !isDraft && <p className="mt-2 inline-flex rounded-full bg-ink/5 px-3 py-1 text-xs font-bold text-ink/70">👀 {viewsText}</p>}
      </div>

      {canRecordPayment && (
        <section aria-labelledby="record-payment" className="mt-6 rounded-2xl border-2 border-yebo/40 bg-white p-5 shadow-sm">
          <div className="flex items-start gap-3">
            <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-xl bg-lime/40 text-xl">💰</span>
            <div>
              <h2 id="record-payment" className="font-extrabold text-ink">{isQuote && quoteDepositLeft > 0 ? "Deposit received?" : `Did ${first} pay you outside Yebo?`}</h2>
              <p className="mt-1 text-sm leading-6 text-ink/65">
                {recordClaimed ? `${first} says they have paid. ` : ""}One tap records <b>{formatRand(recordDefault)}</b>. {isQuote ? (d.status === "accepted" ? "No invoice needed. Once the quote is paid in full, it is done." : "Recording it also marks the quote as accepted. No invoice needed.") : "Payments made on the client page are recorded for you automatically."}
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
              <SubmitButton pendingLabel="Recording payment…" className={`${btnOutline} mt-3`}>Record this amount</SubmitButton>
            </form>
          </details>
        </section>
      )}

      {/* ---------- 1. SEND ---------- */}
      <Section title={isDraft ? `1 · Send the ${kind} to ${first}` : `Send the ${kind} again`} hint="Pick whichever way suits your client. Both take one tap.">
        <SendEmailCard
          documentId={d.id}
          kind={kind}
          clientName={clientName}
          clientFirstName={first}
          clientEmail={client?.email ?? null}
          businessEmail={businessEmail}
          lastEmailedAt={lastEmailed ? formatSouthAfricaDateTime(lastEmailed.created_at) : null}
        />

        <ActionCard
          icon={<WhatsAppIcon className="size-6 text-[#25D366]" />}
          title="Send on WhatsApp in one tap"
          description={<>WhatsApp opens with the message and the link already written. You read it and tap send. <b>Nothing is sent without you.</b></>}
        >
          <div className="w-full">
            <AiMessageComposer mode="intro" documentId={d.id} whatsappNumber={client?.whatsapp_number ?? null} fallbackMessage={msg} />
          </div>
        </ActionCard>

        {isDraft && (
          <ActionCard
            icon="✓"
            title="I already sent it myself"
            description={<>Use this only if you have already shared the link outside Yebo. It marks the {kind} as <b>sent</b> so you can track it. It does not email or message anyone.</>}
          >
            <form action={sendDraft}>
              <input type="hidden" name="id" value={d.id} />
              <SubmitButton pendingLabel="Marking as sent…" className={btnOutline}>Mark as sent</SubmitButton>
            </form>
          </ActionCard>
        )}
      </Section>

      {/* ---------- 2. SHARE AND CHECK ---------- */}
      <Section title="Share it another way, or see what your client sees">
        <ActionCard
          icon="🔗"
          title="Copy the client link"
          description={`Paste it into any chat or email. Anyone with the link can view the ${kind}${isQuote ? " and accept it" : ""}.`}
        >
          <CopyButton text={link} />
        </ActionCard>
        {!isDraft && (
          <ActionCard icon="📄" title="Download the PDF" description="Save or print a copy for your records. It looks exactly like the PDF your client gets.">
            <a href={`/d/${d.public_token}/pdf`} className={btnOutline}>Download PDF</a>
          </ActionCard>
        )}
        <ActionCard icon="👀" title="See it as your client does" description="Opens the client page in a new tab. Looking at it yourself will not count as your client opening it.">
          <a href={`${link}?preview=1`} target="_blank" rel="noreferrer" className={btnOutline}>Open client view</a>
        </ActionCard>
      </Section>

      {d.type === "invoice" && ((creditRows ?? []).length > 0 || canCredit || creditFlag) && (
        <Section title="Credit notes" hint={canCredit ? undefined : "Credit notes issued against this invoice."}>
          {(creditRows ?? []).length > 0 && (
            <ul className="rounded-2xl bg-white p-4 text-sm shadow-sm ring-1 ring-black/5">
              {(creditRows ?? []).map((c) => (
                <li key={c.id} className="flex items-center justify-between gap-3 py-1">
                  <Link href={`/app/documents/${c.id}`} className="font-bold underline">{c.number}</Link>
                  <span>-{formatRand(c.total_cents)}</span>
                </li>
              ))}
            </ul>
          )}
          {canCredit && <CreditNoteCard invoiceId={d.id} number={d.number} balanceCents={balanceDue} vatPercent={Number(d.vat_percent ?? 0)} error={creditFlag} />}
        </Section>
      )}

      {isQuote && ["draft", "sent", "viewed"].includes(d.status) && (
        <section id="photos" className="mt-8" aria-label="Photos">
          <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-ink/50">Photos for {first}</h2>
          <div className="mt-3 rounded-2xl bg-white p-4 text-sm shadow-sm ring-1 ring-black/5">
            <p className="text-ink/70">Add up to 6 photos, such as the site, the old unit or a sketch. {first} sees them on the quote page.</p>
            {photosFlag === "ok" && <p role="status" className="mt-2 rounded-xl bg-lime p-2 font-bold">Photos added.</p>}
            {photosFlag === "some" && <p role="status" className="mt-2 rounded-xl bg-orange/15 p-2 font-bold">Some photos were added. Others were too big, not photos, or over the limit of 6.</p>}
            {photosFlag === "bad" && <p role="alert" className="mt-2 rounded-xl bg-orange/15 p-2 font-bold">Those files could not be used. Send JPG, PNG or WebP photos under 6 MB.</p>}
            {photosFlag === "full" && <p role="alert" className="mt-2 rounded-xl bg-orange/15 p-2 font-bold">This quote already has 6 photos. Delete one first.</p>}
            {(photoRows ?? []).length > 0 && (
              <ul className="mt-3 grid grid-cols-3 gap-2">
                {(photoRows ?? []).map((ph) => (
                  <li key={ph.id as string} className="relative aspect-square overflow-hidden rounded-xl bg-ink/5">
                    {photoUrls.get(ph.id as string) && /* eslint-disable-next-line @next/next/no-img-element */ <img src={photoUrls.get(ph.id as string)} alt="Quote photo" className="size-full object-cover" />}
                    <form action={deletePhoto} className="absolute right-1 top-1">
                      <input type="hidden" name="id" value={ph.id as string} /><input type="hidden" name="document" value={d.id} />
                      <button type="submit" aria-label="Delete this photo" className="grid size-8 place-items-center rounded-full bg-white/90 text-sm font-black shadow">✕</button>
                    </form>
                  </li>
                ))}
              </ul>
            )}
            {(photoRows ?? []).length < 6 && (
              <form method="post" action={`/api/documents/${d.id}/photos`} encType="multipart/form-data" className="mt-3">
                <input type="file" name="photos" multiple required accept="image/jpeg,image/png,image/webp" className="block w-full text-sm file:mr-3 file:min-h-10 file:rounded-xl file:border file:border-ink/15 file:bg-white file:px-3 file:font-bold" />
                <button type="submit" className={`${btnOutline} mt-3`}>Add photos</button>
              </form>
            )}
          </div>
        </section>
      )}

      {!isQuote && !isDraft && (openInvoiceCount ?? 0) >= 2 && client?.statement_token && (
        <section className="mt-8" aria-label="Statement">
          <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-ink/50">{first} has {openInvoiceCount} open invoices</h2>
          <div className="mt-3 rounded-2xl bg-white p-4 text-sm shadow-sm ring-1 ring-black/5">
            <p className="text-ink/70">Send one link that lists everything {first} still owes, with a button to pay each one. It is easier than chasing invoice by invoice.</p>
            <div className="mt-3 flex flex-wrap gap-3">
              <a href={waLink(client?.whatsapp_number ?? null, `Hi ${first}, here is a statement of everything outstanding with ${biz?.name ?? "us"}: ${appUrl()}/s/${client.statement_token}`)} target="_blank" rel="noopener noreferrer" className={btnDark}>Send the statement on WhatsApp</a>
              <CopyButton text={`${appUrl()}/s/${client.statement_token}`} />
            </div>
          </div>
        </section>
      )}

      {!isQuote && !isDraft && (
        <section className="mt-8" aria-label="Repeat this invoice">
          <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-ink/50">Repeat this invoice</h2>
          <div className="mt-3 rounded-2xl bg-white p-4 text-sm shadow-sm ring-1 ring-black/5">
            {recurring ? (
              <>
                <p className="font-bold">Repeats on the {ordinal(Number(recurring.day_of_month))} of every month. Next: {formatDate(String(recurring.next_run))}.</p>
                <p className="mt-1 text-ink/70">On that day Yebo makes a draft copy and emails you to check and send it. Nothing goes to {first} without your tap.</p>
                <form action={stopRecurring} className="mt-3">
                  <input type="hidden" name="id" value={recurring.id as string} /><input type="hidden" name="document" value={d.id} />
                  <SubmitButton pendingLabel="Stopping…" className={btnOutline}>Stop repeating</SubmitButton>
                </form>
              </>
            ) : (
              <>
                <p className="text-ink/70">Bill {first} the same amount every month, for example a retainer or a service contract. Yebo makes a draft copy each month and emails you to check and send it.</p>
                <form action={startRecurring} className="mt-3 flex flex-wrap items-end gap-3">
                  <input type="hidden" name="id" value={d.id} />
                  <label className="text-xs font-bold text-ink/60">Day of the month
                    <select name="day" defaultValue="25" className="mt-1 block min-h-11 rounded-xl border border-ink/20 bg-white px-3 text-base font-normal">
                      {Array.from({ length: 28 }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{ordinal(n)}</option>)}
                    </select>
                  </label>
                  <SubmitButton pendingLabel="Saving…" className={btnOutline}>Repeat every month</SubmitButton>
                </form>
              </>
            )}
          </div>
        </section>
      )}

      {(messages ?? []).length > 0 && (
        <section className="mt-8" aria-label="Messages from your client">
          <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-ink/50">From {first}</h2>
          <ul className="mt-3 divide-y rounded-2xl bg-white text-sm shadow-sm ring-1 ring-black/5">
            {(messages ?? []).map((m) => (
              <li key={m.id as string} className="p-3">
                <div className="flex justify-between gap-3">
                  <span className="font-bold">{m.kind === "proof" ? "Proof of payment" : m.kind === "promise" ? "Promise to pay" : m.kind === "signature" ? "Signature" : "Change request"}</span>
                  <span className="shrink-0 text-ink/50">{formatSouthAfricaDateTime(m.created_at as string)}</span>
                </div>
                {m.kind === "change_request" && <p className="mt-1 whitespace-pre-line leading-relaxed text-ink/80">{m.body}</p>}
                {m.kind === "promise" && <p className="mt-1 text-ink/80">Will pay by <b>{formatDate(String(m.body))}</b></p>}
                {m.kind === "signature" && <p className="mt-1 text-ink/80">Accepted and signed by <b>{m.body}</b></p>}
                {m.kind === "proof" && (proofLinks.get(m.id as string)
                  ? <a href={proofLinks.get(m.id as string)} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block font-bold text-yebo underline underline-offset-2">Open the file (link works for 1 hour)</a>
                  : <p className="mt-1 text-ink/55">The file could not be opened right now.</p>)}
              </li>
            ))}
          </ul>
        </section>
      )}

      {isQuote && d.site_access && (
        <Section title="Site details from the client">
          <div className="rounded-2xl border border-ink/10 bg-white p-4 text-sm">
            <p className="whitespace-pre-line leading-relaxed text-ink/85">{d.site_access}</p>
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(String(d.site_access).split("\n")[0])}`} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center rounded-xl border-2 border-ink/15 px-4 font-bold">Open in Maps</a>
          </div>
        </Section>
      )}
      {isQuote && ["sent", "viewed", "declined", "expired"].includes(d.status) && (
        <Section title="Change or extend this quote">
          {d.revive_requested_at && (
            <ActionCard icon="⏳" title={d.revive_requested_at ? `${first} still wants this job` : "This quote has expired"} description={d.revive_requested_at ? "They tapped \"Yes, I still want this\". Give them 14 more days and they can accept from the same link." : "Give it 14 more days and the same link works again."}>
              <form action={extendQuote}>
                <input type="hidden" name="id" value={d.id} />
                <SubmitButton pendingLabel="Extending…" className={btnOutline}>Extend by 14 days</SubmitButton>
              </form>
            </ActionCard>
          )}
          {["sent", "viewed", "expired"].includes(d.status) && (
            <>
              {expiryResult === "saved" && <p role="status" className="rounded-2xl bg-lime/40 p-3 text-sm font-bold text-ink">Saved. {first}'s link now works until the new date. Nothing needs to be sent again.</p>}
              {expiryResult === "failed" && <p role="alert" className="rounded-2xl bg-orange/15 p-3 text-sm font-bold text-ink">Could not save the new date. Please try again, and tell me if it keeps happening.</p>}
              {expiryResult === "bad" && <p role="alert" className="rounded-2xl bg-orange/15 p-3 text-sm font-bold text-ink">Pick today or a later date.</p>}
              {expiryResult === "closed" && <p role="alert" className="rounded-2xl bg-orange/15 p-3 text-sm font-bold text-ink">This quote can no longer be extended, for example because a revised quote has been sent.</p>}
              <ActionCard icon="📅" title={expired ? "This quote has expired" : d.expiry_date ? `Valid until ${formatDate(d.expiry_date)}` : "Give this quote more time"} description={`Does ${first} need more time? Pick a new date. The link stays exactly the same, so nothing needs to be sent again.`}>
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
          <ActionCard icon="✏️" title="Send a revised quote" description={`Need to change the price or the work? Edit a copy and send it. ${first}'s old link then points to the new quote, so there is never any confusion about which one is real.`}>
            <form action={reviseQuote}>
              <input type="hidden" name="id" value={d.id} />
              <SubmitButton pendingLabel="Making the copy…" className={btnOutline}>Revise this quote</SubmitButton>
            </form>
          </ActionCard>
        </Section>
      )}

      {!isQuote && ["sent", "viewed", "partially_paid"].includes(d.status) && balanceDue > 0 && (
        <Section title="Change the due date">
          {dueResult === "saved" && <p role="status" className="rounded-2xl bg-lime/40 p-3 text-sm font-bold text-ink">Saved. The new due date is on {first}'s link now.</p>}
          {dueResult === "failed" && <p role="alert" className="rounded-2xl bg-orange/15 p-3 text-sm font-bold text-ink">Could not save the new date. Please try again, and tell me if it keeps happening.</p>}
          {dueResult === "bad" && <p role="alert" className="rounded-2xl bg-orange/15 p-3 text-sm font-bold text-ink">Pick today or a later date.</p>}
          <ActionCard icon="📅" title={d.due_date ? `Due ${formatDate(d.due_date)}` : "No due date yet"} description={`Want it paid sooner? Pick a new date. ${first}'s invoice link updates straight away, nothing needs to be sent again.`}>
            <div className="flex flex-wrap items-center gap-2">
              {[["0", "Today"], ["2", "In 2 days"], ["5", "In 5 days"]].map(([n, label]) => (
                <form key={n} action={changeDueDate}>
                  <input type="hidden" name="id" value={d.id} />
                  <input type="hidden" name="days" value={n} />
                  <SubmitButton pendingLabel="Saving…" className={btnOutline}>{label}</SubmitButton>
                </form>
              ))}
            </div>
            <form action={changeDueDate} className="mt-3 flex flex-wrap items-center gap-2">
              <input type="hidden" name="id" value={d.id} />
              <input type="date" name="date" min={today} required defaultValue={d.due_date ?? undefined} className="min-h-11 rounded-xl border-2 border-ink/15 bg-white px-3 text-sm font-bold text-ink" />
              <SubmitButton pendingLabel="Saving…" className={btnOutline}>Save date</SubmitButton>
            </form>
          </ActionCard>
        </Section>
      )}

      {/* ---------- 3. WHAT TO DO NEXT ---------- */}
      {isQuote && d.status === "declined" && !expired && (
        <Section title="What to do next">
          <ActionCard icon="↩️" title="Reopen this quote" description={`${first} declined it. If you have talked and they are happy to go ahead, reopen it so they can accept it from the same link.`}>
            <form action={reopenQuote}>
              <input type="hidden" name="id" value={d.id} />
              <SubmitButton pendingLabel="Reopening…" className={btnOutline}>Reopen the quote</SubmitButton>
            </form>
          </ActionCard>
        </Section>
      )}
      {(d.status === "accepted" && isQuote) || waitingOnQuote || waitingOnPayment ? (
        <Section title="What to do next">

          {isQuote && invoicedAs && (
            <ActionCard icon="🧾" title={`Invoiced as ${invoicedAs.number}`} description="Payments are recorded on the invoice from now on, so the balance there is the one to trust.">
              <Link href={`/app/documents/${invoicedAs.id}`} className={btnOutline}>Open invoice {invoicedAs.number}</Link>
            </ActionCard>
          )}
          {isQuote && d.status === "accepted" && !invoicedAs && (
            <ActionCard icon="🧾" title="Create the invoice" description="Makes an invoice from this accepted quote and sends it to the same client page. The job details carry over, so there is no retyping.">
              <form action={convertToInvoice}>
                <input type="hidden" name="id" value={d.id} />
                <SubmitButton pendingLabel="Creating your invoice…" className={btnDark}>Create invoice from this quote</SubmitButton>
              </form>
            </ActionCard>
          )}

          {waitingOnQuote && !remindersAllowed && (
            <ActionCard icon="⏰" title="Reminders are on The Real Business plan" description="Quotes that go quiet are often just forgotten. Upgrade for one-tap reminders with the message already written.">
              <Link href="/app/subscribe?change=1" className={btnOutline}>See the plans</Link>
            </ActionCard>
          )}

          {waitingOnQuote && remindersAllowed && (
            <ActionCard
              icon="⏰"
              title={`Nudge ${first} about this quote`}
              description="Quotes that go quiet are often just forgotten. Opens WhatsApp with a friendly follow-up. You review it and tap send."
            >
              <div id="remind" className="w-full scroll-mt-24">
                <AiMessageComposer mode="quote_followup" documentId={d.id} whatsappNumber={client?.whatsapp_number ?? null} fallbackMessage={followUpMsg} />
              </div>
            </ActionCard>
          )}

          {waitingOnPayment && (
            <>
              {!remindersAllowed ? (
                <ActionCard icon="⏰" title="Reminders are on The Real Business plan" description={`${formatRand(balanceDue)} is still outstanding. Upgrade for one-tap payment reminders with the message already written.`}>
                  <Link href="/app/subscribe?change=1" className={btnOutline}>See the plans</Link>
                </ActionCard>
              ) : (
              <ActionCard
                icon="⏰"
                title={`Remind ${first} to pay`}
                description={`${formatRand(balanceDue)} is still outstanding. Opens WhatsApp with a polite reminder that includes the amount and the payment link. You review it and tap send.`}
              >
                <div id="remind" className="w-full scroll-mt-24">
                  <AiMessageComposer mode="reminder" documentId={d.id} whatsappNumber={client?.whatsapp_number ?? null} fallbackMessage={reminderMsg} balanceLabel={formatRand(balanceDue)} />
                </div>
              </ActionCard>
              )}
            </>
          )}
        </Section>
      ) : null}

      {/* ---------- 4. FIX OR REUSE ---------- */}
      <Section title="Fix or reuse">
        {isDraft && (
          <ActionCard icon="✏️" title="Edit this draft" description="Change the items, prices or details. Your client has not seen it yet, so you can edit freely.">
            <Link href={`/app/documents/${d.id}/edit`} className={btnOutline}>Edit draft</Link>
          </ActionCard>
        )}
        <ActionCard
          icon="📑"
          title="Make a copy"
          description={isDraft ? "Start a new draft from this one, for example for another client." : "Sent documents are locked so your client's copy never changes. To fix a mistake, copy it, correct the copy and send that instead."}
        >
          <form action={duplicateDocument}>
            <input type="hidden" name="id" value={d.id} />
            <SubmitButton pendingLabel="Making a copy…" className={btnOutline}>Duplicate</SubmitButton>
          </form>
        </ActionCard>
        {isDraft && (
          <div className="px-1">
            <ConfirmForm action={deleteDraft} id={d.id} message="Delete this draft? This cannot be undone." label="Delete draft" className="min-h-11 rounded-xl px-4 py-2 text-sm font-bold text-red-600 hover:bg-red-50" />
          </div>
        )}
      </Section>

      <h2 className="mt-10 text-xs font-extrabold uppercase tracking-[0.16em] text-ink/50">Activity</h2>
      <ul className="mt-3 divide-y rounded-2xl bg-white text-sm shadow-sm ring-1 ring-black/5">
        {(events ?? []).map((e, i) => {
          const more = e.type === "viewed" ? viewDetail((e as { seconds?: number | null }).seconds, (e as { scroll_pct?: number | null }).scroll_pct) : "";
          return (
            <li key={i} className="flex justify-between gap-3 p-3">
              <span className="font-semibold">{EVENT_LABELS[e.type] ?? e.type}{more && <span className="ml-2 text-xs font-normal text-ink/50">{more}</span>}</span>
              <span className="shrink-0 text-ink/50">{formatSouthAfricaDateTime(e.created_at)}</span>
            </li>
          );
        })}
        {!events?.length && <li className="p-3 text-ink/55">Nothing yet. Once you send this {kind}, every step shows up here.</li>}
      </ul>
    </main>
  );
}
