/**
 * Tipe-tipe ini merefleksikan schema di supabase/migrations/0001_init_schema.sql
 * Idealnya nanti di-generate otomatis lewat:
 *   supabase gen types typescript --project-id <id> > src/types/database.ts
 * Untuk sekarang ditulis manual agar pengembangan bisa jalan duluan.
 */

export type ArtikelStatus = "draft" | "published";

export interface Kategori {
  id: string;
  nama: string;
  slug: string;
  deskripsi: string | null;
  created_at: string;
}

export interface Artikel {
  id: string;
  judul: string;
  slug: string;
  ringkasan: string | null;
  konten: string;
  gambar_url: string | null;
  kategori_id: string | null;
  penulis_id: string | null;
  status: ArtikelStatus;
  views: number;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

/** Artikel dengan relasi kategori sudah di-join (hasil select dengan .select('*, kategori(*)')) */
export interface ArtikelDenganKategori extends Artikel {
  kategori: Kategori | null;
}

/**
 * Bentuk lengkap Database type ala Supabase generated types.
 * Memungkinkan: createClient<Database>(...)
 */
export interface Database {
  public: {
    Tables: {
      kategori: {
        Row: Kategori;
        Insert: Omit<Kategori, "id" | "created_at">;
        Update: Partial<Omit<Kategori, "id" | "created_at">>;
      };
      artikel: {
        Row: Artikel;
        Insert: Omit<
          Artikel,
          "id" | "created_at" | "updated_at" | "views"
        > & { views?: number };
        Update: Partial<
          Omit<Artikel, "id" | "created_at" | "updated_at">
        >;
      };
    };
  };
}
