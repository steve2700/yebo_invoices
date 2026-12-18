"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

// "Not yet" on the Home screen row: hides that document for a week.
export async function notYet(fd: FormData) {
  const id = String(fd.get("id") ?? "");
  if (!id) return;
  const sb = await createClient();
  const { data: doc } = await sb.from("documents").select("id,business_id").eq("id", id).maybeSingle();
  if (!doc) return;
  const { error } = await sb.from("payment_checks").insert({ document_id: doc.id, business_id: doc.business_id, channel: "app", answered: "not_yet", answered_at: new Date().toISOString() });
  if (error) console.error("[pay-check] could not save 'not yet':", error.message);
  revalidatePath("/app");
}
