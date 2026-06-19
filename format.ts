/**
 * Format tanggal terbit jadi singkat & mudah dibaca, mis. "19 Jun 2026, 07:30"
 */
export function formatTanggal(iso: string): string {
  if (!iso) return "";
  return new Date(iso).toLocaleString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/**
 * Format waktu relatif sederhana, mis. "2 jam lalu", "5 menit lalu".
 * Jatuh kembali ke tanggal singkat jika sudah lebih dari 7 hari.
 */
export function formatWaktuRelatif(iso: string): string {
  if (!iso) return "";
  const target = new Date(iso).getTime();
  const now = Date.now();
  const diffMs = now - target;
  const diffMenit = Math.floor(diffMs / 60000);

  if (diffMenit < 1) return "Baru saja";
  if (diffMenit < 60) return `${diffMenit} menit lalu`;

  const diffJam = Math.floor(diffMenit / 60);
  if (diffJam < 24) return `${diffJam} jam lalu`;

  const diffHari = Math.floor(diffJam / 24);
  if (diffHari < 7) return `${diffHari} hari lalu`;

  return new Date(iso).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/**
 * Format angka pembaca jadi ringkas, mis. 4210 -> "4,2 rb"
 */
export function formatAngkaRingkas(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(".", ",")} jt`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1).replace(".", ",")} rb`;
  return String(n);
}
