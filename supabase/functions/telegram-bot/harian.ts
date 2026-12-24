// @ts-nocheck
// Kiriman loker harian ke grup Telegram: 15 loker + 10 loker freelance.
//
// Dipicu pg_cron setiap pagi (supabase/sql/24_loker_harian.sql) dengan
// header x-workly-jadwal = secret KUNCI_JADWAL, atau manual oleh admin
// lewat /kirimharian. Loker yang sudah pernah dikirim (tabel kiriman_grup,
// kunci job_url) tidak dikirim lagi. Khusus freelance (dibuka sepanjang
// waktu dan jumlahnya terbatas) dipakai giliran: yang belum pernah dikirim
// didahulukan, kekurangannya diisi yang paling lama tidak dikirim.
//
// Secret:
//   TELEGRAM_GRUP_ID               ID grup, misalnya -1001234567890 (cek: /idtopik)
//   TELEGRAM_GRUP_TOPIK            ID topik untuk loker (cek: /idtopik di topiknya)
//   TELEGRAM_GRUP_TOPIK_FREELANCE  opsional; bawaan sama dengan TELEGRAM_GRUP_TOPIK
//   KUNCI_JADWAL                   teks acak, sama dengan yang disimpan di Vault

const URL_DB = (Deno.env.get("SUPABASE_URL") ?? "").replace(/\/+$/, "");
const KUNCI = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
const kepala = () => (KUNCI.startsWith("sb_") ? { apikey: KUNCI } : { apikey: KUNCI, Authorization: `Bearer ${KUNCI}` });

export const JUMLAH_LOKER = 15;
export const JUMLAH_FREELANCE = 10;
/** Loker per pesan: pesan Telegram dibatasi 4.096 karakter. */
export const PER_PESAN = 5;
export const GRUP = () => (Deno.env.get("TELEGRAM_GRUP_ID") ?? "").trim();
const topik = (nama) => {
  const v = Number((Deno.env.get(nama) ?? "").trim());
  return v > 0 ? v : null;
};
export const TOPIK_LOKER = () => topik("TELEGRAM_GRUP_TOPIK");
export const TOPIK_FREELANCE = () => topik("TELEGRAM_GRUP_TOPIK_FREELANCE") ?? topik("TELEGRAM_GRUP_TOPIK");

const urlLoker = (r) => r.job_url || r.link || r.url || r.job_url_direct || "";
const tipeFreelance = (r) => /freelance/i.test(`${r.employment_type || ""} ${r.tipe || ""}`);

/** Kunci (job_url) yang sudah pernah dikirim → waktu terakhir dikirim. */
async function sudahTerkirim(kunci) {
  if (!kunci.length) return new Map();
  const isi = kunci.map((k) => `"${k.replace(/"/g, '\\"')}"`).join(",");
  const res = await fetch(`${URL_DB}/rest/v1/kiriman_grup?select=kunci,dikirim_at&kunci=in.(${encodeURIComponent(isi)})`, { headers: kepala() });
  if (!res.ok) throw new Error(`kiriman_grup ${res.status}: ${(await res.text()).slice(0, 120)}`);
  return new Map((await res.json()).map((r) => [r.kunci, r.dikirim_at]));
}

export async function catatTerkirim(rows, jenis) {
  if (!rows.length) return;
  const res = await fetch(`${URL_DB}/rest/v1/kiriman_grup?on_conflict=kunci`, {
    method: "POST",
    // merge: waktu kirim diperbarui supaya giliran freelance berputar
    headers: { ...kepala(), "Content-Type": "application/json", Prefer: "resolution=merge-duplicates" },
    body: JSON.stringify(rows.map((r) => ({ kunci: urlLoker(r), jenis, judul: String(r.title || r.posisi || "").slice(0, 200), dikirim_at: new Date().toISOString() }))),
  });
  if (!res.ok) console.error(`harian: gagal mencatat kiriman ${res.status}: ${(await res.text()).slice(0, 120)}`);
}

/**
 * Pilih loker yang belum pernah dikirim. Satu perusahaan maksimal satu
 * loker per kiriman supaya bervariasi. Membuka sampai 6 halaman API.
 * @param cari fungsi (filter, kursor) → { rows, kursor } (cariLoker milik bot)
 */
export async function pilihLoker(cari, filter, { freelance, jumlah = JUMLAH_LOKER }) {
  const JUMLAH = jumlah;
  const terpilih = [];
  const cadangan = []; // perusahaan yang sudah terwakili, dipakai bila kurang
  const pernah = []; // freelance yang sudah pernah dikirim: [baris, waktu]
  const perusahaan = new Set();
  let kursor = "";
  for (let hal = 0; hal < 6 && terpilih.length < JUMLAH; hal++) {
    const d = await cari(filter, kursor, 48);
    const rows = (d.rows || []).filter((r) => urlLoker(r) && (freelance ? true : !tipeFreelance(r)));
    const sudah = await sudahTerkirim(rows.map(urlLoker));
    for (const r of rows) {
      if (terpilih.length >= JUMLAH) break;
      const pt = String(r.company || r.perusahaan || "").toLowerCase().trim();
      if (sudah.has(urlLoker(r))) {
        if (freelance) pernah.push([r, sudah.get(urlLoker(r)) || ""]);
        continue;
      }
      if (pt && perusahaan.has(pt)) {
        cadangan.push(r);
        continue;
      }
      terpilih.push(r);
      if (pt) perusahaan.add(pt);
    }
    if (!d.kursor) break;
    kursor = d.kursor;
  }
  const giliran = pernah.sort((a, b) => String(a[1]).localeCompare(String(b[1]))).map(([r]) => r);
  return [...terpilih, ...cadangan, ...giliran].slice(0, JUMLAH);
}

export const tanggalHariIni = () =>
  new Date().toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" });
