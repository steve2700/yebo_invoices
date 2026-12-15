import { createAdminClient } from "@/lib/supabase/admin";
import RateYebo from "./RateYebo";

// On a client's quote or invoice link: shown only until that link has been rated once. Any database problem hides it.
export default async function RateYeboClient({ documentId, token, color }: { documentId: string; token: string; color?: string }) {
  const { count, error } = await createAdminClient().from("yebo_ratings").select("id", { count: "exact", head: true }).eq("kind", "client").eq("document_id", documentId);
  if (error || (count ?? 0) > 0) return null;
  return <div className="mt-6"><RateYebo kind="client" token={token} color={color} /></div>;
}
