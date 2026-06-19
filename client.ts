import { createBrowserClient } from "@supabase/ssr";

/**
 * Gunakan client ini di dalam Client Component ("use client").
 * Contoh: form interaktif, tombol like, search bar realtime, dll.
 */
export function createSupabaseBrowserClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
