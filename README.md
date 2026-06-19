# Portal Berita

Website media portal berita — Next.js (App Router) + Tailwind CSS + Supabase.

## Struktur Folder

```
src/
  app/
    (public)/              # Route grup tampilan publik (pembaca)
      artikel/[slug]/       # Halaman detail artikel
      kategori/[slug]/      # Halaman daftar artikel per kategori
    (admin)/
      admin/
        login/              # Halaman login admin
        artikel/             # CRUD artikel
        kategori/            # CRUD kategori
    api/                    # Route Handler (jika dibutuhkan)
  components/
    layout/                 # Navbar, Footer, dll
    ui/                     # Komponen kecil reusable (Button, Card, dll)
    artikel/                 # Komponen spesifik artikel (Card berita, dll)
    admin/                  # Komponen spesifik dashboard admin
  lib/
    supabase/
      client.ts             # Supabase client untuk Client Component
      server.ts             # Supabase client untuk Server Component/Action
      admin.ts              # Supabase client service-role (server only!)
  types/
    database.ts             # Tipe TypeScript hasil refleksi schema DB
  styles/
    globals.css
supabase/
  migrations/                # SQL schema, RLS, storage (urut sesuai nomor)
```

## Setup Supabase (dashboard)

1. Buat project baru di https://supabase.com/dashboard
2. Buka **SQL Editor**, jalankan isi file di `supabase/migrations/` **berurutan sesuai nomor**:
   - `0001_init_schema.sql` — tabel `kategori` dan `artikel`
   - `0002_rls_policies.sql` — aturan keamanan baca/tulis
   - `0003_storage_setup.sql` — bucket `gambar-artikel` untuk upload gambar
3. Buka **Project Settings > API**, salin:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` key → `SUPABASE_SERVICE_ROLE_KEY` (rahasia!)
4. Buka **Authentication > Users**, buat 1 user manual untuk akun admin (email + password). Karena hanya ada 1 admin, tidak perlu halaman registrasi publik.

## Setup Lokal

```bash
cp .env.local.example .env.local
# isi nilai-nilai di .env.local sesuai langkah di atas

npm install
npm run dev
```

## Skema Database (ringkas)

**kategori**
| kolom | tipe | keterangan |
|---|---|---|
| id | uuid | primary key |
| nama | text | unik |
| slug | text | unik, untuk URL |
| deskripsi | text | opsional |

**artikel**
| kolom | tipe | keterangan |
|---|---|---|
| id | uuid | primary key |
| judul | text | |
| slug | text | unik, untuk URL |
| ringkasan | text | opsional, untuk preview card |
| konten | text | isi artikel |
| gambar_url | text | URL ke Supabase Storage |
| kategori_id | uuid | FK ke kategori |
| penulis_id | uuid | FK ke auth.users |
| status | text | `draft` atau `published` |
| views | integer | jumlah pembaca |
| published_at | timestamptz | waktu tayang |

## Status Pengembangan

- [x] Tahap 1: Struktur project & setup Supabase
- [x] Tahap 2: Layout dasar (Navbar, Footer, mobile menu) & homepage publik (data dummy)
- [x] Tahap 3: Halaman publik lengkap (detail artikel, kategori, pencarian) — data dummy
- [ ] Tahap 4: Integrasi Supabase

## Tahap 3 — Catatan

- `src/lib/dummy-data.ts` dirombak: semua artikel kini dalam satu sumber `semuaArtikelDummy`
  (16 artikel, tersebar di 6 kategori), dengan helper query: `getArtikelBySlug`,
  `getArtikelByKategori`, `getArtikelTerkait`, `getKategoriBySlug`, `cariArtikel`.
  Field `penulis` (nama) ditambahkan sementara — bukan bagian skema asli, akan diganti
  join ke tabel profil saat integrasi Supabase.
- Route halaman baru:
  - `/artikel/[slug]` — detail artikel (featured image, kategori, penulis, tanggal, isi, artikel terkait)
  - `/kategori/[slug]` — daftar artikel per kategori, pagination 4 artikel/halaman lewat `?page=`
  - `/cari?q=...` — hasil pencarian (judul/ringkasan/kategori), dengan empty state
- `not-found.tsx` dibuat khusus untuk segmen `artikel/[slug]` dan `kategori/[slug]` agar selaras brand,
  dipicu lewat `notFound()` saat slug tidak ditemukan di data dummy.
- Komponen baru: `src/components/ui/Pagination.tsx` (reusable, dipakai di halaman kategori;
  siap dipakai juga di halaman pencarian nanti bila datanya banyak).
- Semua halaman baru memakai komponen yang sudah ada di Tahap 2 (`KartuArtikel`, `KategoriBadge`,
  `SidebarKategori`, `SearchBar`) — tidak ada duplikasi komponen.


