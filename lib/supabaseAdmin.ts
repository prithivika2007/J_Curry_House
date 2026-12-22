import { createClient } from "@supabase/supabase-js";

// Server-only client. Never import this in a "use client" file.
export const supabaseAdmin = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SECRET_KEY!,
  { auth: { persistSession: false } }
);