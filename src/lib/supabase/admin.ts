import "server-only";
import { createClient } from "@supabase/supabase-js";

// Solo servidor: usa la service role key y el schema `salon`.
export function supabaseAdmin() {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key) throw new Error("Falta SUPABASE_SERVICE_ROLE_KEY");
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, key, {
    db: { schema: "salon" },
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export const BUCKET = "salon-turnos";
