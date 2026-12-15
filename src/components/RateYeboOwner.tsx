import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import RateYebo from "./RateYebo";

// On the owner's home screen: only after they have sent something, and only until they have rated once.
export default async function RateYeboOwner() {
  const sb = await createClient();
  const { data: biz } = await sb.from("businesses").select("id").maybeSingle();
  if (!biz) return null;
  const { count: sent } = await sb.from("documents").select("id", { count: "exact", head: true }).neq("status", "draft");
  if ((sent ?? 0) < 1) return null;
  const { count, error } = await createAdminClient().from("yebo_ratings").select("id", { count: "exact", head: true }).eq("kind", "owner").eq("business_id", biz.id);
  if (error || (count ?? 0) > 0) return null;
  return <RateYebo kind="owner" dismissable />;
}
