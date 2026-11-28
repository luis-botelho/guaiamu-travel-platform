import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "@/lib/supabase/database.types";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(url && anonKey);

/** Cliente Supabase para componentes client. Retorna null quando o projeto roda em modo demo. */
export function createClient() {
  if (!url || !anonKey) return null;
  return createBrowserClient<Database>(url, anonKey);
}
