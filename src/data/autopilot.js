/**
 * Akses Autopilot Lamar per paket.
 *
 * Tanpa paket (termasuk tanpa akun): analisis CV dan 3 loker teratas.
 * Setelah membeli paket, Autopilot penuh (semua hasil + draf email AI)
 * terbuka selama AKSES_HARI sejak masa paket dimulai. Email AI tetap
 * dibatasi per hari supaya biaya AI terkendali.
 *
 * Angka yang sama dipakai edge function tulis-email-lamaran; ubah keduanya.
 */
export const AKSES_HARI = { coba: 14, aktif: 30, serius: 90 };
export const EMAIL_PER_HARI = { coba: 6, aktif: 12, serius: 30 };
export const TERLIHAT_GRATIS = 3;

/**
 * Hitung akses dari baris subscriptions milik pengguna
 * ({ paket, status, mulai_at }). Mengembalikan { aktif, paket, sampai }.
 */
export function hitungAkses(subs, kini = Date.now()) {
  let terbaik = { aktif: false, paket: null, sampai: null };
  for (const s of subs || []) {
    if (s.status !== "aktif" || !s.mulai_at || !AKSES_HARI[s.paket]) continue;
    const mulai = new Date(s.mulai_at).getTime();
    const sampai = mulai + AKSES_HARI[s.paket] * 86400000;
    if (mulai <= kini && kini < sampai && (!terbaik.sampai || sampai > terbaik.sampai)) {
      terbaik = { aktif: true, paket: s.paket, sampai };
    }
  }
  return terbaik;
}
