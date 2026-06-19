import type { Artikel, Kategori } from "@/types/database";

/**
 * DATA DUMMY — sementara, sampai integrasi Supabase di tahap berikutnya.
 * Bentuknya sengaja mengikuti tipe Artikel & Kategori asli (src/types/database.ts)
 * supaya saat nanti diganti query Supabase, komponen di bawahnya tinggal menerima
 * data asli tanpa perlu diubah strukturnya.
 *
 * Tambahan dari skema asli (hanya dipakai sementara, tidak ada di DB):
 * - `penulis`: nama penulis untuk ditampilkan (nanti diganti join ke tabel profil).
 */

export const kategoriDummy: Kategori[] = [
  { id: "1", nama: "Nasional", slug: "nasional", deskripsi: "Kabar seputar pemerintahan, kebijakan, dan isu nasional.", created_at: "" },
  { id: "2", nama: "Ekonomi", slug: "ekonomi", deskripsi: "Berita bisnis, pasar, dan kebijakan ekonomi.", created_at: "" },
  { id: "3", nama: "Teknologi", slug: "teknologi", deskripsi: "Perkembangan teknologi, startup, dan inovasi digital.", created_at: "" },
  { id: "4", nama: "Olahraga", slug: "olahraga", deskripsi: "Liputan pertandingan dan dunia olahraga.", created_at: "" },
  { id: "5", nama: "Gaya Hidup", slug: "gaya-hidup", deskripsi: "Tren hidup sehari-hari, kerja, dan kesehatan.", created_at: "" },
  { id: "6", nama: "Hiburan", slug: "hiburan", deskripsi: "Film, musik, dan budaya populer.", created_at: "" },
];

export interface ArtikelDummy extends Artikel {
  kategori: Kategori;
  penulis: string;
}

function kategoriById(id: string): Kategori {
  return kategoriDummy.find((k) => k.id === id)!;
}

const paragrafIsi = (judul: string) => `
Pengembangan ini menjadi sorotan dalam beberapa hari terakhir setelah pengumuman resmi disampaikan oleh pihak terkait. Berbagai kalangan memberikan tanggapan yang beragam, mulai dari pengamat hingga masyarakat yang terdampak langsung.

"${judul}" dinilai sebagai langkah yang cukup signifikan dibandingkan kebijakan-kebijakan sebelumnya. Sejumlah pihak menilai perlu ada evaluasi berkala agar implementasinya berjalan sesuai dengan target yang sudah ditetapkan.

Dalam keterangannya, narasumber menjelaskan bahwa proses ini telah melalui kajian yang cukup panjang. "Kami ingin memastikan setiap keputusan yang diambil benar-benar berdampak positif bagi masyarakat luas," ujar salah satu pihak yang terlibat dalam proses tersebut.

Ke depan, berbagai pemangku kepentingan diharapkan dapat terus melakukan koordinasi agar pelaksanaannya berjalan optimal. Pemantauan akan dilakukan secara berkala untuk memastikan setiap tahapan sesuai dengan rencana awal.

Masyarakat diimbau untuk terus mengikuti perkembangan informasi resmi melalui saluran-saluran yang telah disediakan, guna menghindari simpang siur informasi yang tidak bertanggung jawab.
`.trim();

interface ArtikelSeed {
  id: string;
  judul: string;
  slug: string;
  ringkasan: string;
  gambar_url: string;
  kategori_id: string;
  penulis: string;
  views: number;
  published_at: string;
}

const seedArtikel: ArtikelSeed[] = [
  // Nasional
  { id: "a1", judul: "Pemerintah Umumkan Paket Kebijakan Baru untuk Dorong Investasi Daerah", slug: "paket-kebijakan-baru-investasi-daerah", ringkasan: "Kebijakan ini menyasar percepatan perizinan dan insentif pajak bagi investor di luar Pulau Jawa, dengan target realisasi sebelum akhir tahun.", gambar_url: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?w=1200&q=80", kategori_id: "1", penulis: "Dimas Pratama", views: 4210, published_at: "2026-06-19T07:30:00+07:00" },
  { id: "a8", judul: "DPR Sahkan Revisi Undang-Undang Pelayanan Publik", slug: "dpr-sahkan-revisi-uu-pelayanan-publik", ringkasan: "Revisi ini bertujuan mempercepat proses administrasi di tingkat daerah.", gambar_url: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=600&q=80", kategori_id: "1", penulis: "Sari Wulandari", views: 1530, published_at: "2026-06-17T10:00:00+07:00" },
  { id: "a9", judul: "Program Bantuan Sosial Tahap Dua Mulai Disalurkan Pekan Ini", slug: "bansos-tahap-dua-disalurkan", ringkasan: "Penyaluran menyasar lebih dari dua juta keluarga penerima manfaat.", gambar_url: "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=600&q=80", kategori_id: "1", penulis: "Dimas Pratama", views: 2710, published_at: "2026-06-15T09:00:00+07:00" },

  // Ekonomi
  { id: "a2", judul: "Harga Komoditas Ekspor Naik, Petani Kopi Robusta Panen Untung", slug: "harga-komoditas-ekspor-naik-petani-kopi", ringkasan: "Kenaikan harga global mendorong pendapatan petani di sentra produksi kopi.", gambar_url: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600&q=80", kategori_id: "2", penulis: "Rian Hidayat", views: 1820, published_at: "2026-06-19T06:10:00+07:00" },
  { id: "a7", judul: "Bank Sentral Tahan Suku Bunga, Pasar Respons Positif", slug: "bank-sentral-tahan-suku-bunga", ringkasan: "Keputusan ini sejalan dengan ekspektasi pelaku pasar di tengah inflasi yang melandai.", gambar_url: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&q=80", kategori_id: "2", penulis: "Rian Hidayat", views: 2210, published_at: "2026-06-18T14:00:00+07:00" },
  { id: "a10", judul: "Nilai Tukar Rupiah Stabil di Tengah Sentimen Global", slug: "nilai-tukar-rupiah-stabil", ringkasan: "Analis menilai fundamental ekonomi domestik masih cukup kuat.", gambar_url: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=600&q=80", kategori_id: "2", penulis: "Maya Anggraini", views: 1390, published_at: "2026-06-14T11:20:00+07:00" },

  // Teknologi
  { id: "a3", judul: "Startup Lokal Luncurkan Asisten Belajar Berbasis AI untuk Sekolah Dasar", slug: "startup-lokal-asisten-belajar-ai-sd", ringkasan: "Aplikasi ini dirancang untuk membantu guru memetakan kemampuan siswa secara individual.", gambar_url: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80", kategori_id: "3", penulis: "Anissa Putri", views: 3025, published_at: "2026-06-19T05:45:00+07:00" },
  { id: "a11", judul: "Adopsi Pembayaran Digital di Pasar Tradisional Meningkat Pesat", slug: "adopsi-pembayaran-digital-pasar-tradisional", ringkasan: "Lebih dari 60% pedagang kini menerima pembayaran nontunai.", gambar_url: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80", kategori_id: "3", penulis: "Anissa Putri", views: 1980, published_at: "2026-06-16T13:30:00+07:00" },
  { id: "a12", judul: "Perusahaan Teknologi Lokal Mulai Kembangkan Pusat Data Ramah Lingkungan", slug: "pusat-data-ramah-lingkungan", ringkasan: "Inisiatif ini diklaim mampu memangkas konsumsi energi hingga 30 persen.", gambar_url: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80", kategori_id: "3", penulis: "Bagas Saputra", views: 1240, published_at: "2026-06-12T08:15:00+07:00" },

  // Olahraga
  { id: "a4", judul: "Timnas Amankan Tiket Semifinal Usai Menang Dramatis Lewat Adu Penalti", slug: "timnas-tiket-semifinal-adu-penalti", ringkasan: "Pertandingan berjalan ketat hingga babak tambahan sebelum ditentukan lewat titik putih.", gambar_url: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=600&q=80", kategori_id: "4", penulis: "Fajar Nugroho", views: 8930, published_at: "2026-06-18T22:15:00+07:00" },
  { id: "a13", judul: "Atlet Bulu Tangkis Muda Indonesia Raih Gelar Juara di Turnamen Asia", slug: "atlet-bulu-tangkis-muda-juara-asia", ringkasan: "Kemenangan ini menjadi gelar internasional pertama di kategori tunggal putra.", gambar_url: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=600&q=80", kategori_id: "4", penulis: "Fajar Nugroho", views: 4150, published_at: "2026-06-13T17:00:00+07:00" },
  { id: "a14", judul: "Liga Basket Nasional Buka Musim Baru dengan Format Kompetisi Diperluas", slug: "liga-basket-nasional-musim-baru", ringkasan: "Jumlah tim peserta bertambah dari 12 menjadi 16 klub musim ini.", gambar_url: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&q=80", kategori_id: "4", penulis: "Reza Firmansyah", views: 990, published_at: "2026-06-10T15:00:00+07:00" },

  // Gaya Hidup
  { id: "a5", judul: "Tren Kerja Hybrid Bentuk Ulang Cara Kantor Menata Ruang", slug: "tren-kerja-hybrid-ruang-kantor", ringkasan: "Lebih banyak perusahaan memilih ruang kolaboratif ketimbang bilik kerja permanen.", gambar_url: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80", kategori_id: "5", penulis: "Citra Dewi", views: 1540, published_at: "2026-06-18T19:00:00+07:00" },
  { id: "a15", judul: "Kebiasaan Tidur Cukup Terbukti Tingkatkan Produktivitas Kerja", slug: "tidur-cukup-tingkatkan-produktivitas", ringkasan: "Studi terbaru menyoroti dampak kualitas tidur terhadap performa harian.", gambar_url: "https://images.unsplash.com/photo-1455642305367-68834a9d4337?w=600&q=80", kategori_id: "5", penulis: "Citra Dewi", views: 2030, published_at: "2026-06-11T07:45:00+07:00" },

  // Hiburan
  { id: "a6", judul: "Festival Film Independen Tahun Ini Soroti Karya Sineas Muda Daerah", slug: "festival-film-independen-sineas-muda", ringkasan: "Sebanyak 40 film pendek dari 18 provinsi masuk daftar seleksi tahun ini.", gambar_url: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&q=80", kategori_id: "6", penulis: "Indah Lestari", views: 980, published_at: "2026-06-18T16:30:00+07:00" },
  { id: "a16", judul: "Konser Musik Tahunan Catat Rekor Penonton Terbanyak", slug: "konser-musik-tahunan-rekor-penonton", ringkasan: "Lebih dari 50 ribu penonton hadir selama tiga hari pelaksanaan.", gambar_url: "https://images.unsplash.com/photo-1493676304819-0d7a8d026dcf?w=600&q=80", kategori_id: "6", penulis: "Indah Lestari", views: 3680, published_at: "2026-06-09T20:00:00+07:00" },
];

export const semuaArtikelDummy: ArtikelDummy[] = seedArtikel.map((a) => ({
  id: a.id,
  judul: a.judul,
  slug: a.slug,
  ringkasan: a.ringkasan,
  konten: paragrafIsi(a.judul),
  gambar_url: a.gambar_url,
  kategori_id: a.kategori_id,
  penulis_id: null,
  status: "published",
  views: a.views,
  published_at: a.published_at,
  created_at: a.published_at,
  updated_at: a.published_at,
  kategori: kategoriById(a.kategori_id),
  penulis: a.penulis,
}));

/** Artikel utama untuk hero homepage — artikel dengan published_at terbaru */
export const artikelUtamaDummy: ArtikelDummy = semuaArtikelDummy[0];

/** Berita terbaru untuk homepage (selain berita utama), dibatasi 6 */
export const artikelTerbaruDummy: ArtikelDummy[] = semuaArtikelDummy.slice(1, 7);

/** Cari satu artikel berdasarkan slug */
export function getArtikelBySlug(slug: string): ArtikelDummy | undefined {
  return semuaArtikelDummy.find((a) => a.slug === slug);
}

/** Ambil semua artikel dalam satu kategori (selain artikel itu sendiri jika excludeId diisi) */
export function getArtikelByKategori(kategoriSlug: string): ArtikelDummy[] {
  return semuaArtikelDummy.filter((a) => a.kategori.slug === kategoriSlug);
}

/** Ambil beberapa artikel terkait: kategori sama, kecualikan artikel saat ini */
export function getArtikelTerkait(artikel: ArtikelDummy, jumlah = 3): ArtikelDummy[] {
  return semuaArtikelDummy
    .filter((a) => a.kategori.slug === artikel.kategori.slug && a.id !== artikel.id)
    .slice(0, jumlah);
}

/** Cari kategori berdasarkan slug */
export function getKategoriBySlug(slug: string): Kategori | undefined {
  return kategoriDummy.find((k) => k.slug === slug);
}

/** Pencarian sederhana di judul & ringkasan (case-insensitive) */
export function cariArtikel(keyword: string): ArtikelDummy[] {
  const q = keyword.trim().toLowerCase();
  if (!q) return [];
  return semuaArtikelDummy.filter(
    (a) =>
      a.judul.toLowerCase().includes(q) ||
      (a.ringkasan ?? "").toLowerCase().includes(q) ||
      a.kategori.nama.toLowerCase().includes(q)
  );
}
