"use server";

import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export type RateResult = { ok: boolean; message?: string };

// Saves one rating of Yebo. Owners are checked by their login, clients by the secret token in their link.
// Rating twice is blocked by the database, so a second try simply counts as done.
export async function submitRating(kind: "owner" | "client", token: string | null, stars: number, comment: string): Promise<RateResult> {
  if (kind !== "owner" && kind !== "client") return { ok: false, message: "Something went wrong." };
  if (!Number.isInteger(stars) || stars < 1 || stars > 5) return { ok: false, message: "Pick 1 to 5 stars." };
  const text = String(comment ?? "").trim().slice(0, 500) || null;
  const admin = createAdminClient();

  let row: { kind: string; stars: number; comment: string | null; business_id: string | null; document_id: string | null };
  if (kind === "owner") {
    const sb = await createClient();
    const { data: { user } } = await sb.auth.getUser();
    if (!user) return { ok: false, message: "Please log in again." };
    const { data: biz } = await sb.from("businesses").select("id").maybeSingle();
    if (!biz) return { ok: false, message: "Something went wrong." };
    row = { kind, stars, comment: text, business_id: biz.id, document_id: null };
  } else {
    if (typeof token !== "string" || !/^[A-Za-z0-9_-]{10,100}$/.test(token)) return { ok: false, message: "Something went wrong." };
    const { data: doc } = await admin.from("documents").select("id,business_id,status").eq("public_token", token).maybeSingle();
    if (!doc || doc.status === "draft") return { ok: false, message: "Something went wrong." };
    row = { kind, stars, comment: text, business_id: doc.business_id, document_id: doc.id };
  }

  const { error } = await admin.from("yebo_ratings").insert(row);
  if (error && error.code !== "23505") {
    console.error("[rating] could not save:", error.message);
    return { ok: false, message: "Could not save that. Please try again." };
  }
  return { ok: true };
}
