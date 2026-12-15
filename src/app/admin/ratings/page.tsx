import { createAdminClient } from "@/lib/supabase/admin";
import { loadAdminData } from "@/lib/admin-data";
import { formatSouthAfricaDateTime } from "@/lib/time";
import { card, PageHead, Section, td, th } from "../ui";

type Row = { kind: string; stars: number; comment: string | null; business_id: string | null; created_at: string };

const avg = (rows: Row[]) => (rows.length ? (rows.reduce((s, r) => s + r.stars, 0) / rows.length).toFixed(1) : "-");

export default async function Ratings() {
  const d = await loadAdminData();
  const { data, error } = await createAdminClient().from("yebo_ratings").select("kind,stars,comment,business_id,created_at").order("created_at", { ascending: false }).limit(2000);
  if (error) return (<><PageHead title="Ratings" note="" /><p className="rounded-xl bg-red-50 p-4 text-sm font-bold text-red-800">Run the yebo_ratings SQL in Supabase first, then reload this page.</p></>);
  const rows = (data ?? []) as Row[];
  const owners = rows.filter((r) => r.kind === "owner");
  const clients = rows.filter((r) => r.kind === "client");
  const names = new Map(d.businesses.map((b) => [b.id, b.name]));
  const dist = (list: Row[]) => [5, 4, 3, 2, 1].map((n) => `${n}★ ${list.filter((r) => r.stars === n).length}`).join("   ");

  return (
    <>
      <PageHead title="Ratings of Yebo" note="What business owners and their clients think of Yebo. Each owner and each quote or invoice link can rate once." />
      <Section title="Summary">
        <div className={card + " grid gap-4 sm:grid-cols-3"}>
          <div><p className="text-xs font-bold uppercase text-yebo-deep/60">All ratings</p><p className="text-3xl font-extrabold">{avg(rows)} <span className="text-base font-bold text-yebo-deep/60">from {rows.length}</span></p></div>
          <div><p className="text-xs font-bold uppercase text-yebo-deep/60">Business owners</p><p className="text-3xl font-extrabold">{avg(owners)} <span className="text-base font-bold text-yebo-deep/60">from {owners.length}</span></p><p className="mt-1 text-xs text-yebo-deep/60">{dist(owners)}</p></div>
          <div><p className="text-xs font-bold uppercase text-yebo-deep/60">Clients</p><p className="text-3xl font-extrabold">{avg(clients)} <span className="text-base font-bold text-yebo-deep/60">from {clients.length}</span></p><p className="mt-1 text-xs text-yebo-deep/60">{dist(clients)}</p></div>
        </div>
      </Section>
      <Section title="Latest" note="Newest first, with comments.">
        <div className={card + " overflow-x-auto"}>
          {rows.length === 0 ? <p className="text-sm text-yebo-deep/60">No ratings yet.</p> : (
            <table className="w-full min-w-[620px]">
              <thead><tr><th className={th}>When</th><th className={th}>From</th><th className={th}>Business</th><th className={th}>Stars</th><th className={th}>Comment</th></tr></thead>
              <tbody>
                {rows.slice(0, 200).map((r, i) => (
                  <tr key={i} className="border-t border-yebo-deep/10">
                    <td className={td}>{formatSouthAfricaDateTime(r.created_at)}</td>
                    <td className={td}>{r.kind === "owner" ? "Owner" : "Client"}</td>
                    <td className={td}>{r.business_id ? names.get(r.business_id) ?? "-" : "-"}</td>
                    <td className={td + " font-bold"}>{"★".repeat(r.stars)}</td>
                    <td className={td}>{r.comment ?? ""}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </Section>
    </>
  );
}
