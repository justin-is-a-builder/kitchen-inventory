import { createClient } from "@supabase/supabase-js";
import type { Database } from "./types";

export function getClient() {
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
  if (!supabaseUrl || !supabaseKey) {
    throw new Error("The Supabase URL and/or API key are not set in env");
  }
  return createClient<Database>(supabaseUrl, supabaseKey);
}
