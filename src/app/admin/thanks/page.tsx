import { createAdminClient } from "@/lib/supabase/admin";
import { loadAdminData } from "@/lib/admin-data";
import { waLink } from "@/lib/dates";
import { appUrl } from "@/lib/url";
import { isEmail } from "@/lib/email";
import { THANKS_CAMPAIGN, thanksWhatsApp } from "@/lib/thanks";
import { card, link, PageHead, Section, td, th } from "../ui";
import { sendBatch, sendTest } from "./actions";

export const maxDuration = 60;

export default async function Thanks({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const q = await searchParams;
  const d = await loadAdminData();
  const { data, error } = await createAdminClient().from("campaign_sends").select("business_id,channel").eq("campaign", THANKS_CAMPAIGN);
  const tableMissing = !!error;
  const emailed = new Set((data ?? []).filter((r: { channel: string }) => r.channel === "email").map((r: { business_id: string }) => r.business_id));
  const base = appUrl();
  const rows = d.businesses.map((b) => ({ b, mail: (b.email || d.userEmail.get(b.owner_id) || "").trim() }));
  const left = rows.filter((r) => isEmail(r.mail) && !emailed.has(r.b.id)).length;

  return (
    <>
      <PageHead title="Thank you and share" note="Thank everyone for joining, give them their Yebo Wrapped link and ask them to share Yebo with someone who has a business. Email goes out in batches of 40 and nobody is ever emailed twice. WhatsApp is one tap each, you press send." />
      {tableMissing && <p className="mb-4 rounded-xl bg-red-50 p-4 text-sm font-bold text-red-800">Run the campaign_sends SQL in Supabase first, then reload this page. Sending is switched off until then.</p>}
      {q.test && <p className="mb-4 rounded-xl bg-yebo-chalk p-4 text-sm font-bold">{q.test === "ok" ? "Test email sent to you. Check your inbox." : "The test email could not be sent. Check the Resend settings."}</p>}
      {q.sent && <p className="mb-4 rounded-xl bg-yebo-chalk p-4 text-sm font-bold">Sent {q.sent}. Failed {q.failed ?? 0}. Failed ones were not marked as sent, so a later batch tries them again.</p>}
      {q.err === "confirm" && <p className="mb-4 rounded-xl bg-red-50 p-4 text-sm font-bold text-red-800">Type SEND in the box to confirm.</p>}
      {q.err === "table" && <p className="mb-4 rounded-xl bg-red-50 p-4 text-sm font-bold text-red-800">The campaign_sends table is missing. Run the SQL first.</p>}

      <Section title="Email everyone" note={`${left} businesses still to email. Send yourself a test first.`}>
        <div className={card + " flex flex-col gap-4"}>
          <form action={sendTest}><button className="rounded-full border border-yebo-deep/30 px-5 py-2.5 text-sm font-bold">Send a test to me</button></form>
          <form action={sendBatch} className="flex flex-wrap items-center gap-3">
            <input name="confirm" placeholder="Type SEND" className="w-32 rounded-lg border border-yebo-deep/30 px-3 py-2 text-sm" autoComplete="off" />
            <button disabled={tableMissing || left === 0} className="rounded-full bg-yebo px-5 py-2.5 text-sm font-extrabold text-white disabled:opacity-40">Send the next {Math.min(40, left)}</button>
          </form>
        </div>
      </Section>

      <Section title={"Everyone (" + rows.length + ")"} note="Tap WhatsApp to open a ready-made message.">
        <div className={card + " overflow-x-auto"}>
          <table className="w-full min-w-[560px]">
            <thead><tr><th className={th}>Business</th><th className={th}>Email</th><th className={th}>WhatsApp</th></tr></thead>
            <tbody>
              {rows.map(({ b, mail }) => (
                <tr key={b.id} className="border-t border-yebo-deep/10">
                  <td className={td + " font-bold"}>{b.name}</td>
                  <td className={td}>{emailed.has(b.id) ? "Sent" : isEmail(mail) ? "Not yet" : "no email"}</td>
                  <td className={td}>{b.phone ? <a className={link} target="_blank" rel="noreferrer" href={waLink(b.phone, thanksWhatsApp(b.name, base))}>WhatsApp</a> : "no phone"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    </>
  );
}
