/**
 * Titipan berkas CV dari beranda ke halaman /mulai (Autopilot Lamar).
 * Navigasi Workly tidak memuat ulang halaman, jadi berkas cukup disimpan
 * di memori sampai halaman /mulai mengambilnya.
 */
let titipan = null;

export function titipCv(file) {
  titipan = file || null;
}

export function ambilCv() {
  const f = titipan;
  titipan = null;
  return f;
}
