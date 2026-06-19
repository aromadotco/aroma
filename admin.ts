import { createClient } from "@supabase/supabase-js";

/**
 * PERINGATAN: Client ini memakai Service Role Key dan melewati Row Level
 * Security (RLS). JANGAN PERNAH diimpor di Client Component atau dikirim
 * ke browser. Hanya untuk Server Action / Route Handler yang sudah
 * memverifikasi user adalah admin (mis. operasi upload/hapus gambar,
 * atau task admin yang butuh akses penuh).
 */
export function createSupabaseAdminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );
}
