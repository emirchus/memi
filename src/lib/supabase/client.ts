import { createClient } from "@supabase/supabase-js";

// Cliente público: solo se usa para subir fotos con URLs firmadas.
export const supabaseBrowser = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
);
