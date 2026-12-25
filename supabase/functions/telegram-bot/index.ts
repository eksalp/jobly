// @ts-nocheck
// Edge Function: telegram-bot — bot Telegram Workly untuk mencari loker.
//
// Pengguna cukup mengetik, misalnya:
//   "data science"            → loker data science
//   "admin jakarta"           → admin di Jakarta
//   "remote marketing"        → marketing yang bisa remote
//   "freelance desain"        → desain freelance
//   "bumn engineer"           → engineer di BUMN
//   /remote /freelance /bumn /magang /bantuan
//
// Data diambil dari API Workly (workly.id/api/loker), jadi hasil dan
// kecerdasan pencariannya sama persis dengan situs: padanan kata, kota,
// bidang, BUMN, dan seterusnya.
//
// Secret yang dibutuhkan:
//   TELEGRAM_BOT_TOKEN        token dari @BotFather
//   TELEGRAM_WEBHOOK_SECRET   teks acak; dikirim Telegram di setiap pesan
//   JOBLY_URL (opsional)      bawaan https://workly.id
//   TELEGRAM_ADMIN_IDS        ID Telegram admin (dipisah koma) untuk
//                             mengelola sertifikasi; cek lewat /idku
//
// Rekomendasi sertifikasi & pelatihan:
//   /sertifikasi [posisi]     semua orang
//   /sadmin                   daftar perintah admin (lihat sertifikasi.ts)
//
// Urgently hiring:
//   /urgent                   semua orang: daftar loker urgent
//   /urgent <link|kata>       admin: tandai urgent (lihat urgent.ts)
//   /lepasurgent <link>       admin: hapus tanda urgent
//
// Loker manual (admin, lihat manual.ts):
//   /lokerbaru /lokermanual /lokerubah /lokertutup /lokerbuka
//
// Kiriman harian ke grup (lihat harian.ts):
//   /idtopik                  admin: ID grup & topik tempat perintah diketik
//   /kirimharian              admin: kirim 15 loker + 10 freelance sekarang
//   Otomatis setiap pagi lewat pg_cron (header x-workly-jadwal).
//
// Di grup, bot hanya menanggapi perintah (bukan obrolan biasa) dan
// membalas di topik yang sama.

import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
import { AsyncLocalStorage } from "node:async_hooks";
import { bacaPermintaan } from "./parser.ts";
import * as S from "./sertifikasi.ts";
import * as U from "./urgent.ts";
import * as M from "./manual.ts";
import * as P from "./mitra.ts";
import { kabariPerusahaan } from "../_shared/kabarPerusahaan.ts";
import * as H from "./harian.ts";

const TOKEN = Deno.env.get("TELEGRAM_BOT_TOKEN") ?? "";
const RAHASIA = Deno.env.get("TELEGRAM_WEBHOOK_SECRET") ?? "";
const SITUS = (Deno.env.get("JOBLY_URL") ?? "https://workly.id").replace(/\/+$/, "");
const PER_HALAMAN = 5;
const KUNCI_JADWAL = (Deno.env.get("KUNCI_JADWAL") ?? "").trim();

// Pesan dari topik grup: balasan dikirim ke topik yang sama
const utas = new AsyncLocalStorage();

const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

async function tg(metode, isi) {
  const u = utas.getStore();
  if (u && isi?.chat_id === u.chat && isi.message_thread_id === undefined && /^send/.test(metode)) {
    isi = { ...isi, message_thread_id: u.topik };
  }
  const res = await fetch(`https://api.telegram.org/bot${TOKEN}/${metode}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(isi),
  });
  if (!res.ok) console.warn("Telegram", metode, res.status, (await res.text()).slice(0, 200));
}

function judulFilter(f) {
  const bagian = [];
  if (f.q) bagian.push(`"${f.q}"`);
  if (f.tipe) bagian.push(f.tipe);
  if (f.lokasi) bagian.push(f.lokasi);
  if (f.bumn) bagian.push("BUMN");
  if (f.kota) bagian.push(`di ${f.kota}`);
  if (f.urgent) bagian.push("urgently hiring");
  return bagian.join(" · ") || "terbaru";
}

function waktu(iso) {
  if (!iso) return "";
  const hari = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
  if (hari <= 0) return "hari ini";
  if (hari === 1) return "kemarin";
  if (hari < 30) return `${hari} hari lalu`;
  return `${Math.floor(hari / 30)} bulan lalu`;
}

async function cariLoker(f, kursor, n = PER_HALAMAN) {
  // Kerja freelance tersimpan di DB2; pencarian "freelance desain" dan
  // halaman berikutnya ikut diarahkan ke sana.
  if (f.tipe === "freelance" && !f.db) f = { ...f, db: "db2" };
  const p = new URLSearchParams({ aksi: "daftar", n: String(n) });
  Object.entries(f).forEach(([k, v]) => v && p.set(k, v));
  if (kursor) p.set("c", kursor);
  // Kunci bersama supaya lolos penjaga anti-scraping di /api/loker
  const kunci = (Deno.env.get("JOBLY_API_KUNCI") ?? "").trim();
  const res = await fetch(`${SITUS}/api/loker?${p}`, {
    headers: { "User-Agent": "WorklyBot/1.0", ...(kunci ? { "x-jobly-kunci": kunci } : {}) },
  });
  if (!res.ok) {
    const isi = (await res.text().catch(() => "")).slice(0, 160);
    let saran = "";
    if (res.status === 403)
      saran = kunci
        ? " Kunci JOBLY_API_KUNCI di Supabase berbeda dengan di Vercel, atau Vercel belum di-redeploy setelah kunci diisi."
        : " Secret JOBLY_API_KUNCI belum diisi di Supabase.";
    else if (res.status === 429) saran = " Terlalu banyak permintaan; coba lagi 1 menit lagi.";
    throw new Error(`API Workly ${res.status}: ${isi}${saran}`);
  }
  return res.json();
}

// callback_data maks 64 byte: "m|<kursor>|<filter ringkas>"
const kodeFilter = (f) =>
  [f.q || "", f.kota || "", f.lokasi || "", f.tipe || "", f.bumn ? "1" : "", f.urgent ? "1" : ""].join("~").slice(0, 44);
const bacaKode = (s) => {
  const [q, kota, lokasi, tipe, bumn, urgent] = String(s || "").split("~");
  return Object.fromEntries(Object.entries({ q, kota, lokasi, tipe, bumn, urgent }).filter(([, v]) => v));
};

function barisLoker(r, opsi = {}) {
  const posisi = r.title || r.posisi || "Lowongan";
  const pt = r.company || r.perusahaan || "";
  const lokasi = r.location || r.lokasi || "";
  const url = `${SITUS}/loker/${U.kodeLoker(r._s || "db1", r.id)}`;
  const tgl = opsi.tanpaTanggal ? "" : waktu(r.date_posted || r.created_at || r.posted_at);
  const urgent = r.urgent === true && (!r.urgent_sampai || new Date(r.urgent_sampai).getTime() > Date.now());
  const label = r.prioritas ? " · <i>Prioritas</i>" : urgent ? " · <i>Urgently hiring</i>" : "";
  return `<b>${esc(posisi)}</b>${label}\n🏢 ${esc(pt)}${lokasi ? ` · 📍 ${esc(lokasi)}` : ""}${tgl ? ` · 🕒 ${tgl}` : ""}\n<a href="${url}">Lihat & lamar →</a>`;
}

/** 15 loker + 10 freelance ke grup. Mengembalikan ringkasan untuk log / admin. */
/**
 * Cadangan bila /api/loker tidak bisa diakses: ambil loker terbaru langsung
 * dari tabel loker DB1 dengan service role. Hanya untuk bagian loker umum
 * (freelance ada di DB2 yang kuncinya tidak tersedia di sini).
 */
async function cariLokerLangsung(_f, kursor, n = 48) {
  const url = (Deno.env.get("SUPABASE_URL") ?? "").replace(/\/+$/, "");
  const k = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
  const tabel = Deno.env.get("JOBLY_TABEL_LOKER") ?? "jobs";
  const mulai = Number(kursor) || 0;
  const kepala = k.startsWith("sb_") ? { apikey: k } : { apikey: k, Authorization: `Bearer ${k}` };
  let galat = "";
  for (const urut of ["date_posted.desc.nullslast", "created_at.desc.nullslast", "id.desc"]) {
    const res = await fetch(`${url}/rest/v1/${tabel}?select=*&order=${urut}&limit=${n}&offset=${mulai}`, { headers: kepala });
    if (res.ok) {
      const rows = (await res.json()).map((r) => ({ ...r, _s: "db1" }));
      return { rows, kursor: rows.length === n ? String(mulai + n) : null };
    }
    galat = `${res.status}: ${(await res.text()).slice(0, 120)}`;
  }
  throw new Error(`tabel ${tabel} ${galat}`);
}

/** Ringkasan pengaturan untuk /kirimharian, supaya penyebab gagal terlihat. */
function cekPengaturan() {
  const ada = (n) => ((Deno.env.get(n) ?? "").trim() ? "✓" : "✗");
  return [
    `${ada("TELEGRAM_GRUP_ID")} TELEGRAM_GRUP_ID${H.GRUP() ? ` (${H.GRUP()})` : ""}`,
    `${ada("TELEGRAM_GRUP_TOPIK")} TELEGRAM_GRUP_TOPIK${H.TOPIK_LOKER() ? ` (${H.TOPIK_LOKER()})` : " (kosong = topik General)"}`,
    `${ada("JOBLY_API_KUNCI")} JOBLY_API_KUNCI`,
    `Situs: ${SITUS}`,
  ].join("\n");
}

async function kirimHarian() {
  const grup = H.GRUP();
  if (!grup) throw new Error("secret TELEGRAM_GRUP_ID belum di-set");
  const tgl = H.tanggalHariIni();
  const hasil = [];
  const bagian = [
    {
      jenis: "loker",
      jumlah: H.JUMLAH_LOKER,
      filter: {},
      topik: H.TOPIK_LOKER(),
      judul: `💼 <b>Loker pilihan hari ini</b>\n${tgl}`,
      tombol: { text: "Lihat semua loker", url: `${SITUS}/loker` },
    },
    {
      jenis: "freelance",
      jumlah: H.JUMLAH_FREELANCE,
      filter: { db: "db2", tipe: "freelance" },
      topik: H.TOPIK_FREELANCE(),
      judul: `🧑‍💻 <b>Freelance pilihan hari ini</b>\n${tgl}`,
      tombol: { text: "Lihat semua freelance", url: `${SITUS}/freelance` },
      tanpaTanggal: true,
    },
  ];
  for (const b of bagian) {
    try {
      let rows;
      try {
        rows = await H.pilihLoker(cariLoker, b.filter, { freelance: b.jenis === "freelance", jumlah: b.jumlah });
      } catch (e) {
        if (b.jenis !== "loker") throw e;
        // API situs gagal: loker umum tetap dikirim langsung dari database
        hasil.push(`loker: API situs gagal (${e?.message}); memakai database langsung`);
        rows = await H.pilihLoker(cariLokerLangsung, {}, { freelance: false, jumlah: b.jumlah });
      }
      if (!rows.length) {
        hasil.push(`${b.jenis}: tidak ada loker baru`);
        continue;
      }
      // Dipecah per 5 loker supaya tidak melewati batas 4.096 karakter Telegram.
      // Judul di pesan pertama, tombol dan ajakan di pesan terakhir.
      const potongan = [];
      for (let i = 0; i < rows.length; i += H.PER_PESAN) potongan.push(rows.slice(i, i + H.PER_PESAN));
      let terkirim = [];
      let ditolak = "";
      for (let k = 0; k < potongan.length; k++) {
        const awal = k * H.PER_PESAN;
        const daftar = potongan[k].map((r, i) => `${awal + i + 1}. ${barisLoker(r, { tanpaTanggal: b.tanpaTanggal })}`).join("\n\n");
        const akhir = k === potongan.length - 1;
        const res = await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: grup,
            ...(b.topik ? { message_thread_id: b.topik } : {}),
            parse_mode: "HTML",
            disable_web_page_preview: true,
            text: `${k === 0 ? `${b.judul}\n\n` : ""}${daftar}${akhir ? "\n\nCari loker lain langsung di bot: ketik posisi yang kamu cari." : ""}`,
            ...(akhir ? { reply_markup: { inline_keyboard: [[b.tombol]] } } : {}),
          }),
        });
        const j = await res.json().catch(() => ({}));
        if (!j.ok) {
          ditolak = j.description || String(res.status);
          break;
        }
        terkirim = terkirim.concat(potongan[k]);
      }
      await H.catatTerkirim(terkirim, b.jenis);
      hasil.push(ditolak ? `${b.jenis}: ${terkirim.length} terkirim, lalu Telegram menolak (${ditolak})` : `${b.jenis}: ${terkirim.length} terkirim`);
    } catch (e) {
      hasil.push(`${b.jenis}: gagal (${e?.message})`);
    }
  }
  console.log("harian:", hasil.join("; "));
  return hasil;
}

async function kirimHasil(chatId, f, kursor = "", total = null) {
  let d;
  try {
    d = await cariLoker(f, kursor);
  } catch (e) {
    console.error(e);
    return tg("sendMessage", { chat_id: chatId, text: "Maaf, data loker sedang tidak bisa dimuat. Coba lagi sebentar lagi ya." });
  }
  const rows = d.rows || [];
  const jumlah = d.total ?? total;
  const linkSitus = `${SITUS}/loker?${new URLSearchParams(Object.fromEntries(Object.entries(f).filter(([, v]) => v)))}`;

  if (!rows.length) {
    return tg("sendMessage", {
      chat_id: chatId,
      parse_mode: "HTML",
      text: `Belum ada loker untuk <b>${esc(judulFilter(f))}</b>.\n\nCoba kata yang lebih umum, misalnya <i>admin</i>, <i>marketing jakarta</i>, atau <i>remote</i>.`,
    });
  }

  const daftar = rows.map((r) => barisLoker(r)).join("\n\n");

  const kepala = kursor
    ? `🔎 Lanjutan <b>${esc(judulFilter(f))}</b>`
    : `🔎 Loker <b>${esc(judulFilter(f))}</b>${jumlah ? ` · ${Number(jumlah).toLocaleString("id-ID")} lowongan` : ""}`;

  const tombol = [];
  if (d.kursor) tombol.push({ text: `${PER_HALAMAN} berikutnya ›`, callback_data: `m|${String(d.kursor).slice(0, 14)}|${kodeFilter(f)}` });
  tombol.push({ text: "Buka di Workly", url: linkSitus });

  return tg("sendMessage", {
    chat_id: chatId,
    parse_mode: "HTML",
    disable_web_page_preview: true,
    text: `${kepala}\n\n${daftar}`,
    reply_markup: { inline_keyboard: [tombol] },
  });
}

/** Perintah per bidang → slug bidang di situs (src/data/bidang.js). */
const BIDANG_BOT = [
  { slug: "marketing", nama: "Marketing", perintah: ["marketing", "pemasaran"] },
  { slug: "keuangan", nama: "Keuangan & Akuntansi", perintah: ["keuangan", "finance", "akuntansi", "accounting", "pajak"] },
  { slug: "it", nama: "IT & Software", perintah: ["it", "programmer", "developer", "software"] },
  { slug: "data", nama: "Data & AI", perintah: ["data", "ai"] },
  { slug: "sales", nama: "Sales & BD", perintah: ["sales"] },
  { slug: "admin", nama: "Admin & Sekretaris", perintah: ["admin", "sekretaris"] },
  { slug: "hr", nama: "HR", perintah: ["hr", "hrd"] },
  { slug: "desain", nama: "Desain & Kreatif", perintah: ["desain", "design", "kreatif"] },
  { slug: "cs", nama: "Customer Service", perintah: ["cs", "customerservice"] },
  { slug: "logistik", nama: "Operasional & Logistik", perintah: ["logistik", "gudang", "operasional"] },
  { slug: "teknik", nama: "Teknik", perintah: ["teknik", "engineer", "engineering"] },
  { slug: "kesehatan", nama: "Kesehatan", perintah: ["kesehatan", "perawat", "medis"] },
  { slug: "pendidikan", nama: "Pendidikan", perintah: ["pendidikan", "guru"] },
  { slug: "produk", nama: "Produk & Proyek", perintah: ["produk", "pm"] },
  { slug: "hukum", nama: "Hukum & Kepatuhan", perintah: ["hukum", "legal"] },
  { slug: "mt", nama: "MT & Fresh Graduate", perintah: ["mt", "freshgraduate", "fresh"] },
];
/** /freelance: 15 kerja freelance dari DB2 (khusus baris bertipe freelance). */
const FREELANCE_BOT = { nama: "freelance", filter: { db: "db2", tipe: "freelance" }, link: `${SITUS}/freelance`, tanpaTanggal: true };
const PETA_BIDANG = new Map(BIDANG_BOT.flatMap((b) => b.perintah.map((p) => [`/${p}`, b])));
const JUMLAH_BIDANG = 15;

/**
 * Pilih n loker secara acak dari kolam, maksimal 2 loker per perusahaan
 * supaya bervariasi, lalu diurutkan dari yang terbaru.
 */
function pilihAcak(kolam, n) {
  const unik = [...new Map(kolam.map((r) => [r.job_url || r.id, r])).values()];
  for (let i = unik.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [unik[i], unik[j]] = [unik[j], unik[i]];
  }
  const perPt = new Map();
  const pilih = [];
  const sisa = [];
  for (const r of unik) {
    const pt = String(r.company || r.perusahaan || "").toLowerCase().trim();
    const k = perPt.get(pt) || 0;
    if (pilih.length < n && (!pt || k < 2)) {
      pilih.push(r);
      perPt.set(pt, k + 1);
    } else sisa.push(r);
  }
  for (const r of sisa) if (pilih.length < n) pilih.push(r);
  const tgl = (r) => Date.parse(r.date_posted || r.tanggal || r.created_at || "") || 0;
  return pilih.sort((a, b) => tgl(b) - tgl(a));
}

/**
 * 15 loker terbaru satu bidang, dikirim di chat/topik yang sama dengan
 * perintahnya. Dipecah per 5 loker karena batas 4.096 karakter per pesan.
 */
async function kirimBidang(chatId, b, sisaTeks = "") {
  await tg("sendChatAction", { chat_id: chatId, action: "typing" });
  const f = { ...(b.filter || { bidang: b.slug }), ...bacaPermintaan(sisaTeks) };
  // Ambil sampai 96 loker terbaru lalu pilih 15 secara acak, supaya dua orang
  // yang mengetik perintah yang sama tidak selalu mendapat daftar yang sama.
  let kolam = [];
  try {
    const h1 = await cariLoker(f, "", 48);
    kolam = h1.rows || [];
    if (h1.kursor) kolam = kolam.concat((await cariLoker(f, h1.kursor, 48).catch(() => ({ rows: [] }))).rows || []);
  } catch (e) {
    console.error("bidang:", e?.message);
    return kirim(chatId, "Maaf, data loker sedang tidak bisa dimuat. Coba lagi sebentar lagi ya.");
  }
  const rows = pilihAcak(kolam, JUMLAH_BIDANG);
  const linkSitus = b.link || `${SITUS}/loker?${new URLSearchParams(Object.fromEntries(Object.entries(f).filter(([, v]) => v)))}`;
  if (!rows.length) {
    return kirim(chatId, `Belum ada loker ${esc(b.nama)} yang cocok saat ini.`, {
      reply_markup: { inline_keyboard: [[{ text: "Cari di situs", url: linkSitus }]] },
    });
  }
  const judul = `💼 <b>${rows.length} loker ${esc(b.nama)} pilihan</b>${sisaTeks.trim() ? ` · ${esc(sisaTeks.trim())}` : ""}\n<i>Diacak dari ${kolam.length} loker terbaru. Ketik perintahnya lagi untuk daftar lain.</i>`;
  for (let i = 0; i < rows.length; i += 5) {
    const daftar = rows.slice(i, i + 5).map((r, k) => `${i + k + 1}. ${barisLoker(r, { tanpaTanggal: b.tanpaTanggal })}`).join("\n\n");
    const akhir = i + 5 >= rows.length;
    await kirim(chatId, `${i === 0 ? `${judul}\n\n` : ""}${daftar}`, akhir ? { reply_markup: { inline_keyboard: [[{ text: `Lihat semua loker ${b.nama}`, url: linkSitus }]] } } : {});
  }
}

const BANTUAN = `Halo! Aku bot <b>Workly</b> 👋
Ketik saja loker yang kamu cari, contohnya:

• <code>data science</code>
• <code>admin jakarta</code>
• <code>remote marketing</code>
• <code>freelance desain</code>
• <code>bumn engineer</code>
• <code>magang bandung</code>

Perintah cepat:
/remote · /freelance · /bumn · /magang · /terbaru · /urgent

15 loker terbaru per bidang:
/marketing · /keuangan · /it · /data · /sales · /admin · /hr · /desain · /cs · /logistik · /teknik · /kesehatan · /pendidikan · /produk · /hukum · /mt
Bisa ditambah kota, misalnya <code>/marketing jakarta</code>
/freelance juga mengirim 15 kerja freelance sekaligus

Cari sertifikasi & pelatihan yang cocok:
<code>/sertifikasi data analyst</code>

Semua loker diambil dari situs karier perusahaan, BUMN, LinkedIn, Indeed, dan lainnya di ${SITUS.replace("https://", "")}. Gratis.`;

const kirim = (chatId, text, extra = {}) =>
  tg("sendMessage", { chat_id: chatId, text, parse_mode: "HTML", disable_web_page_preview: true, ...extra });

const tombolDraf = (id) => ({ inline_keyboard: [[{ text: "✅ Terbitkan", callback_data: `s|t|${id}` }, { text: "🗑️ Arsipkan", callback_data: `s|a|${id}` }]] });

async function sertifikasiUmum(chatId, kata) {
  const hasil = await S.rekomendasi(kata);
  const link = `${SITUS}/sertifikasi${kata ? `?q=${encodeURIComponent(kata)}` : ""}`;
  if (!hasil.length) {
    return kirim(chatId, `Belum ada rekomendasi untuk <b>${esc(kata)}</b>. Coba kata yang lebih umum, misalnya <i>data</i>, <i>marketing</i>, atau <i>pajak</i>.`, {
      reply_markup: { inline_keyboard: [[{ text: "Lihat semua di Workly", url: `${SITUS}/sertifikasi` }]] },
    });
  }
  return kirim(chatId, `🎓 Sertifikasi & pelatihan${kata ? ` untuk <b>${esc(kata)}</b>` : ""}\n\n${hasil.map((r) => S.kartu(r)).join("\n\n")}`, {
    reply_markup: { inline_keyboard: [[{ text: "Lihat semua di Workly", url: link }]] },
  });
}

/** Perintah admin sertifikasi. Mengembalikan true bila perintah dikenali. */
async function perintahAdmin(chatId, userId, perintah, teks) {
  const baris = teks.split("\n");
  const argumen = baris[0].split(/\s+/).slice(1).join(" ").trim();
  const isi = baris.slice(1).join("\n");
  const id = Number(argumen.match(/\d+/)?.[0] || 0);
  const oleh = userId;

  switch (perintah) {
    case "/sadmin":
      await kirim(chatId, `${S.BANTUAN_ADMIN}\n\n${U.BANTUAN_URGENT}\n\n${M.BANTUAN_MANUAL}\n\n${P.BANTUAN_MITRA}`);
      return true;
    case "/sformat":
      await kirim(chatId, S.FORMAT);
      return true;
    case "/slist": {
      const d = await S.daftar({ kata: argumen, semua: true, batas: 40 });
      if (!d.length) await kirim(chatId, "Belum ada data.");
      else {
        const teksDaftar = d.map((r) => `#${r.id} ${esc(r.nama)}\n   ${S.statusTeks(r)}`).join("\n");
        await kirim(chatId, `<b>Sertifikasi (${d.length})</b>\n${teksDaftar}\n\nDetail: /slihat &lt;nomor&gt;`);
      }
      return true;
    }
    case "/sbaru": {
      const d = (await S.daftar({ semua: false, batas: 300 })).filter((r) => {
        const h = S.hariKe(r.tutup);
        return h !== null && h <= 7;
      });
      await kirim(
        chatId,
        d.length
          ? `<b>Perlu diperbarui</b>\n${d.map((r) => `#${r.id} ${esc(r.nama)}${r.batch ? ` (${esc(r.batch)})` : ""}\n   ${S.statusTeks(r)}`).join("\n")}\n\nPerbarui batch dengan /subah &lt;nomor&gt;, misalnya:\n<code>/subah 12\nbatch: Batch 2 2027\nbuka: 2027-01-05\ntutup: 2027-02-01</code>`
          : "Aman. Tidak ada yang tutup dalam 7 hari ke depan.",
      );
      return true;
    }
    case "/slihat": {
      const r = id && (await S.ambil(id));
      await kirim(chatId, r ? S.kartu(r, { lengkap: true }) : "Nomor tidak ditemukan.", r && !r.aktif ? { reply_markup: tombolDraf(r.id) } : {});
      return true;
    }
    case "/stambah": {
      const { data, galat } = S.bacaBlok(isi || argumen);
      if (!data.nama) {
        await kirim(chatId, `Nama wajib diisi.\n\n${S.FORMAT}`);
        return true;
      }
      const r = await S.tambah(data, oleh);
      await kirim(chatId, `✅ Ditambahkan.\n\n${S.kartu(r, { lengkap: true })}${galat.length ? `\n\n⚠️ Dilewati: ${esc(galat.join("; "))}` : ""}`);
      return true;
    }
    case "/subah": {
      if (!id) {
        await kirim(chatId, "Tulis nomornya, misalnya <code>/subah 12</code> lalu baris kunci: nilai.");
        return true;
      }
      const { data, galat } = S.bacaBlok(isi);
      if (!Object.keys(data).length) {
        await kirim(chatId, `Tidak ada yang diubah.${galat.length ? `\n⚠️ ${esc(galat.join("; "))}` : ""}\n\nContoh:\n<code>/subah ${id}\ntutup: 2026-12-15</code>`);
        return true;
      }
      const r = await S.ubah(id, data, oleh);
      await kirim(chatId, r ? `✏️ Diperbarui.\n\n${S.kartu(r, { lengkap: true })}${galat.length ? `\n\n⚠️ Dilewati: ${esc(galat.join("; "))}` : ""}` : "Nomor tidak ditemukan.");
      return true;
    }
    case "/sterbit":
    case "/sarsip": {
      const r = id && (await S.ubah(id, { aktif: perintah === "/sterbit" }, oleh));
      await kirim(chatId, r ? `${perintah === "/sterbit" ? "✅ Terbit" : "🗄️ Diarsipkan"}: #${r.id} ${esc(r.nama)}` : "Nomor tidak ditemukan.");
      return true;
    }
    case "/sai": {
      const sumber = `${argumen}\n${isi}`.trim();
      if (sumber.length < 30) {
        await kirim(chatId, "Tempel teks pengumumannya setelah /sai (boleh di baris berikutnya).");
        return true;
      }
      await tg("sendChatAction", { chat_id: chatId, action: "typing" });
      const { data, galat } = await S.ekstrakAi(sumber);
      if (!data.nama) {
        await kirim(chatId, "AI tidak menemukan nama program di teks itu. Coba tambahkan dengan /stambah.");
        return true;
      }
      const r = await S.tambah({ ...data, aktif: false }, oleh);
      await kirim(
        chatId,
        `🤖 Draf dari AI. Periksa dulu, ubah dengan <code>/subah ${r.id}</code> bila perlu, lalu terbitkan.\n\n${S.kartu(r, { lengkap: true })}${galat.length ? `\n\n⚠️ ${esc(galat.join("; "))}` : ""}`,
        { reply_markup: tombolDraf(r.id) },
      );
      return true;
    }
  }
  return false;
}

const judulBaris = (r) => `${esc(r.title || "Lowongan")}${r.company ? ` · ${esc(r.company)}` : ""}`;
const linkLoker = (r) => `${SITUS}/loker/${U.kodeLoker(r.db, r.id)}`;

/** /urgent dan /lepasurgent untuk admin. */
async function perintahUrgent(chatId, perintah, teks) {
  const argumen = teks.replace(/^\S+/, "").trim();
  if (perintah === "/lepasurgent") {
    const ruj = U.bacaRujukan(argumen);
    if (!ruj) return kirim(chatId, "Tempel link lokernya, misalnya <code>/lepasurgent https://workly.id/loker/1758392041-admin</code>");
    const r = await U.lepas(ruj);
    return kirim(chatId, r ? `Tanda urgent dihapus: <a href="${linkLoker(r)}">${judulBaris(r)}</a>` : "Loker tidak ditemukan.");
  }
  if (!argumen) {
    const d = await U.daftarUrgent();
    const ok = d.filter((r) => !r.galat);
    const galat = d.filter((r) => r.galat).map((r) => `⚠️ ${esc(r.galat)}`);
    const isi = ok.length
      ? ok.map((r, i) => `${i + 1}. <a href="${linkLoker(r)}">${judulBaris(r)}</a>\n   ${U.sisaTeks(r)}`).join("\n")
      : "Belum ada loker yang ditandai urgent.";
    const tombol = ok.slice(0, 20).map((r, i) => [{ text: `Lepas ${i + 1}`, callback_data: `u|-|${r.db}|${r.id}` }]);
    return kirim(chatId, `<b>Urgently hiring (${ok.length})</b>\n\n${isi}${galat.length ? `\n\n${galat.join("\n")}` : ""}\n\n${U.BANTUAN_URGENT}`, tombol.length ? { reply_markup: { inline_keyboard: tombol } } : {});
  }
  // Link/nomor loker, boleh diakhiri jumlah hari
  const mHari = argumen.match(/^(\S+)\s+(\d{1,3})$/);
  const ruj = U.bacaRujukan(mHari ? mHari[1] : argumen);
  if (ruj) {
    const r = await U.tandai(ruj, mHari ? Number(mHari[2]) : undefined);
    return kirim(chatId, r ? `Ditandai urgent ${U.sisaTeks(r)}:\n<a href="${linkLoker(r)}">${judulBaris(r)}</a>` : "Loker tidak ditemukan.", r ? { reply_markup: { inline_keyboard: [[{ text: "Batalkan", callback_data: `u|-|${r.db}|${r.id}` }]] } } : {});
  }
  // Kata kunci: tampilkan hasil pencarian untuk dipilih
  const d = await cariLoker({ q: argumen }, "");
  const rows = (d.rows || []).map((r) => ({ ...r, db: r._s || "db1" }));
  if (!rows.length) return kirim(chatId, `Tidak ada loker untuk <b>${esc(argumen)}</b>. Coba kata lain atau tempel link lokernya.`);
  const isi = rows.map((r, i) => `${i + 1}. <a href="${linkLoker(r)}">${judulBaris(r)}</a>${r.urgent ? " (urgent)" : ""}`).join("\n");
  const tombol = rows.map((r, i) => ({ text: r.urgent ? `Lepas ${i + 1}` : `Tandai ${i + 1}`, callback_data: `u|${r.urgent ? "-" : "+"}|${r.db}|${r.id}` }));
  return kirim(chatId, `Pilih loker yang ingin ditandai urgent (${U.sisaTeks({ urgent_sampai: new Date(Date.now() + 14 * 86400000).toISOString() })}):\n\n${isi}`, {
    reply_markup: { inline_keyboard: [tombol] },
  });
}

/** Perintah loker manual (admin). */
async function perintahManual(chatId, userId, perintah, teks) {
  const barisPertama = teks.split("\n")[0];
  const argumen = barisPertama.replace(/^\S+/, "").trim();
  const isi = teks.split("\n").slice(1).join("\n");
  const nomor = Number(argumen.match(/\d+/)?.[0] || 0);
  const tombolTutup = (r) => ({ inline_keyboard: [[{ text: "Lihat di Workly", url: M.linkManual(SITUS, r) }, { text: "Tutup loker", callback_data: `l|t|${r.id}` }]] });

  if (perintah === "/lokerbaru") {
    if (!isi.trim() && !argumen) return kirim(chatId, M.TEMPLATE);
    const h = await M.simpanBaru(`${argumen}\n${isi}`, userId);
    if (h.kurang) {
      return kirim(chatId, `Belum lengkap: <b>${h.kurang.join(", ")}</b> wajib diisi.${h.galat.length ? `\n⚠️ ${esc(h.galat.join("; "))}` : ""}\n\nKetik /lokerbaru untuk melihat template.`);
    }
    return kirim(
      chatId,
      `✅ Loker tersimpan dan sudah tampil di Workly.\n\n${M.ringkas(h.r, esc)}${h.urgent ? `\nUrgently hiring ${U.sisaTeks({ urgent_sampai: h.sampai })}` : ""}${h.galat.length ? `\n\n⚠️ Dilewati: ${esc(h.galat.join("; "))}` : ""}`,
      { reply_markup: tombolTutup(h.r) },
    );
  }
  if (perintah === "/lokermanual") {
    const d = await M.daftar();
    if (!d.length) return kirim(chatId, "Belum ada loker manual yang aktif. Tambah dengan /lokerbaru.");
    return kirim(chatId, `<b>Loker manual aktif (${d.length})</b>\n\n${d.map((r) => `${M.ringkas(r, esc)}\n<a href="${M.linkManual(SITUS, r)}">Lihat</a>`).join("\n\n")}\n\nUbah: /lokerubah &lt;nomor&gt; · Tutup: /lokertutup &lt;nomor&gt;`);
  }
  if (!nomor) return kirim(chatId, `Tulis nomornya, misalnya <code>${perintah} 3</code>. Nomor ada di /lokermanual.`);
  if (perintah === "/lokerubah") {
    const h = await M.ubah(nomor, isi);
    if (h.kosong) return kirim(chatId, `Tidak ada yang diubah. Contoh:\n<code>/lokerubah ${nomor}\ngaji: 7-9 jt\nurgent: ya 30</code>`);
    if (!h.r) return kirim(chatId, "Nomor tidak ditemukan.");
    return kirim(chatId, `✏️ Diperbarui.\n\n${M.ringkas(h.r, esc)}${h.urgent ? `\nUrgently hiring ${U.sisaTeks({ urgent_sampai: h.sampai })}` : ""}${h.galat.length ? `\n\n⚠️ Dilewati: ${esc(h.galat.join("; "))}` : ""}`, { reply_markup: tombolTutup(h.r) });
  }
  const r = await M.setAktif(nomor, perintah === "/lokerbuka");
  return kirim(chatId, r ? `${perintah === "/lokerbuka" ? "Dibuka kembali" : "Ditutup, sudah hilang dari situs"}: #${r.id} ${esc(r.posisi)}` : "Nomor tidak ditemukan.");
}

serve(async (req) => {
  if (req.method !== "POST") return new Response("ok");
  if (!TOKEN) return new Response("TELEGRAM_BOT_TOKEN belum di-set", { status: 500 });
  // Kiriman harian dari pg_cron
  if (req.headers.get("x-workly-jadwal") !== null) {
    if (!KUNCI_JADWAL || (req.headers.get("x-workly-jadwal") ?? "").trim() !== KUNCI_JADWAL) {
      console.warn(`jadwal ditolak: ${KUNCI_JADWAL ? "kunci tidak cocok" : "secret KUNCI_JADWAL kosong"}`);
      return new Response(KUNCI_JADWAL ? "forbidden: kunci jadwal tidak cocok" : "forbidden: secret KUNCI_JADWAL kosong", { status: 403 });
    }
    const hasil = await kirimHarian().catch((e) => [`gagal: ${e?.message}`]);
    return new Response(JSON.stringify({ hasil }), { headers: { "Content-Type": "application/json" } });
  }
  if (RAHASIA && req.headers.get("x-telegram-bot-api-secret-token") !== RAHASIA) return new Response("forbidden", { status: 403 });

  let upd;
  try {
    upd = await req.json();
  } catch {
    return new Response("ok");
  }

  const sumber = upd.message || upd.callback_query?.message;
  const diTopik = sumber?.is_topic_message && sumber?.message_thread_id;
  const konteks = diTopik ? { chat: sumber.chat.id, topik: sumber.message_thread_id } : undefined;
  return utas.run(konteks, () => tangani(upd));
});

async function tangani(upd) {
  try {
    // Tombol "berikutnya"
    if (upd.callback_query) {
      const cq = upd.callback_query;
      const [jenis, kursor, kode, ekstra] = String(cq.data || "").split("|");
      if (jenis === "m" && (kursor === "s" || kursor === "t") && /^\d+$/.test(kode || "")) {
        // Moderasi loker pemberi kerja: m|s|id (setujui), m|t|id (tolak).
        // Tombol "berikutnya" juga berawalan m| tetapi kodenya filter, bukan angka.
        if (!S.adalahAdmin(cq.from?.id)) {
          await tg("answerCallbackQuery", { callback_query_id: cq.id, text: "Khusus admin." });
          return new Response("ok");
        }
        const chat = cq.message?.chat?.id;
        // Lepas tombol dari pesan asal supaya tidak diklik dua kali
        const lepasTombol = () =>
          chat && cq.message?.message_id
            ? tg("editMessageReplyMarkup", { chat_id: chat, message_id: cq.message.message_id, reply_markup: { inline_keyboard: [] } })
            : null;
        try {
          const m = await P.ambil(kode);
          if (!m) {
            await tg("answerCallbackQuery", { callback_query_id: cq.id, text: "Loker tidak ditemukan" });
            return new Response("ok");
          }
          if (kursor === "s") {
            await P.setujui(kode);
            await tg("answerCallbackQuery", { callback_query_id: cq.id, text: "Disetujui" });
            await lepasTombol();
            const email = await kabariPerusahaan(kode);
            if (chat) await kirim(chat, `Disetujui dan sudah tayang: #${kode} ${esc(m.posisi)} · ${esc(m.perusahaan)}
${P.teksEmail(email, esc)}`);
          } else {
            // Tolak: minta alasan dulu, admin membalas pesan ini
            if (m.status !== "menunggu" && m.status !== "tayang") {
              await tg("answerCallbackQuery", { callback_query_id: cq.id, text: `Status loker: ${m.status}` });
              return new Response("ok");
            }
            await tg("answerCallbackQuery", { callback_query_id: cq.id, text: "Tulis alasannya" });
            if (chat)
              await kirim(chat, `${P.PROMPT_ALASAN}${kode} (${esc(m.posisi)} · ${esc(m.perusahaan)})

Balas pesan ini dengan alasan penolakan. Alasan dikirim ke email perusahaan dan tampil di dasbornya.
Tanpa alasan khusus: <code>/tolakloker ${kode}</code>`, {
                reply_markup: { force_reply: true, input_field_placeholder: "Tulis alasan penolakan..." },
              });
          }
        } catch (e) {
          await tg("answerCallbackQuery", { callback_query_id: cq.id, text: "Gagal" });
          if (chat) await kirim(chat, `Gagal: ${esc(e?.message)}`);
        }
        return new Response("ok");
      }
      if (jenis === "l") {
        // Tombol loker manual: l|t|id (tutup)
        if (!S.adalahAdmin(cq.from?.id)) {
          await tg("answerCallbackQuery", { callback_query_id: cq.id, text: "Khusus admin." });
          return new Response("ok");
        }
        const r = await M.setAktif(Number(kode), false).catch(() => null);
        await tg("answerCallbackQuery", { callback_query_id: cq.id, text: r ? "Loker ditutup" : "Gagal" });
        if (r && cq.message?.chat?.id) await kirim(cq.message.chat.id, `Ditutup, sudah hilang dari situs: #${r.id} ${esc(r.posisi)}\nBuka lagi dengan /lokerbuka ${r.id}`);
        return new Response("ok");
      }
      if (jenis === "u") {
        // Tombol urgent: u|+|db1|id (tandai) atau u|-|db1|id (lepas)
        if (!S.adalahAdmin(cq.from?.id)) {
          await tg("answerCallbackQuery", { callback_query_id: cq.id, text: "Khusus admin." });
          return new Response("ok");
        }
        const ruj = { db: kode, id: Number(ekstra) };
        try {
          const r = kursor === "+" ? await U.tandai(ruj) : await U.lepas(ruj);
          await tg("answerCallbackQuery", { callback_query_id: cq.id, text: r ? (kursor === "+" ? "Ditandai urgent" : "Tanda urgent dihapus") : "Tidak ditemukan" });
          if (r && cq.message?.chat?.id) {
            await kirim(cq.message.chat.id, `${kursor === "+" ? `Urgent ${U.sisaTeks(r)}` : "Tanda urgent dihapus"}: <a href="${linkLoker(r)}">${judulBaris(r)}</a>`);
          }
        } catch (e) {
          await tg("answerCallbackQuery", { callback_query_id: cq.id, text: "Gagal" });
          if (cq.message?.chat?.id) await kirim(cq.message.chat.id, `Gagal: ${esc(e?.message)}`);
        }
        return new Response("ok");
      }
      if (jenis === "s") {
        // Tombol admin sertifikasi: s|t|id (terbitkan) atau s|a|id (arsipkan)
        if (!S.adalahAdmin(cq.from?.id)) {
          await tg("answerCallbackQuery", { callback_query_id: cq.id, text: "Khusus admin." });
          return new Response("ok");
        }
        const r = await S.ubah(Number(kode), { aktif: kursor === "t" }, cq.from.id);
        await tg("answerCallbackQuery", { callback_query_id: cq.id, text: r ? (kursor === "t" ? "Diterbitkan" : "Diarsipkan") : "Tidak ditemukan" });
        if (r && cq.message?.chat?.id) await kirim(cq.message.chat.id, `${kursor === "t" ? "✅ Terbit" : "🗄️ Diarsipkan"}: #${r.id} ${esc(r.nama)}`);
        return new Response("ok");
      }
      await tg("answerCallbackQuery", { callback_query_id: cq.id });
      if (jenis === "m" && cq.message?.chat?.id) await kirimHasil(cq.message.chat.id, bacaKode(kode), kursor);
      return new Response("ok");
    }

    const pesan = upd.message;
    const chatId = pesan?.chat?.id;
    const teks = String(pesan?.text || "").trim();
    if (!chatId || !teks) return new Response("ok");

    const perintah = teks.split(/\s+/)[0].toLowerCase().replace(/@.*$/, "");
    const userId = pesan?.from?.id;
    const diGrup = pesan?.chat?.type === "group" || pesan?.chat?.type === "supergroup";
    // Di grup: abaikan obrolan biasa (termasuk balasan ke pesan bot)
    if (diGrup && !teks.startsWith("/")) return new Response("ok");

    if (perintah === "/idtopik") {
      if (!S.adalahAdmin(userId)) return new Response("ok");
      await kirim(
        chatId,
        `ID grup: <code>${esc(chatId)}</code>\nID topik: ${pesan?.message_thread_id && pesan?.is_topic_message ? `<code>${pesan.message_thread_id}</code>` : "(bukan di dalam topik / topik General)"}`,
      );
      return new Response("ok");
    }
    if (perintah === "/kirimharian") {
      if (!S.adalahAdmin(userId)) {
        await kirim(chatId, `Perintah ini khusus admin. ID Telegram-mu <code>${esc(userId)}</code> belum ada di secret TELEGRAM_ADMIN_IDS.`);
        return new Response("ok");
      }
      // Ringkasan pengaturan hanya ditampilkan bila ada yang belum diisi
      const cek = cekPengaturan();
      await kirim(chatId, cek.includes("✗") ? `Mengirim loker harian ke grup…\n\nPengaturan yang belum lengkap:\n${esc(cek)}` : "Mengirim loker harian ke grup…");
      const hasil = await kirimHarian().catch((e) => [`gagal: ${e?.message}`]);
      await kirim(chatId, `Selesai:\n${hasil.map((x) => `• ${esc(x)}`).join("\n")}`);
      return new Response("ok");
    }

    // Balasan admin atas permintaan alasan penolakan loker
    const asal = String(pesan?.reply_to_message?.text || "");
    if (asal.startsWith(P.PROMPT_ALASAN) && !teks.startsWith("/")) {
      if (!S.adalahAdmin(userId)) return new Response("ok");
      const nomor = asal.slice(P.PROMPT_ALASAN.length).match(/^\d+/)?.[0];
      try {
        await P.tolak(nomor, teks);
        const email = await kabariPerusahaan(nomor);
        await kirim(chatId, `Loker #${nomor} ditolak.
Alasan: ${esc(teks)}
${P.teksEmail(email, esc)}`);
      } catch (e) {
        await kirim(chatId, `Gagal menolak #${nomor}: ${esc(e?.message)}`);
      }
      return new Response("ok");
    }

    if (perintah === "/idku") {
      await kirim(chatId, `ID Telegram-mu: <code>${esc(userId)}</code>`);
      return new Response("ok");
    }
    if (perintah === "/sertifikasi" || perintah === "/sertif" || perintah === "/pelatihan") {
      await sertifikasiUmum(chatId, teks.split("\n")[0].split(/\s+/).slice(1).join(" ").trim());
      return new Response("ok");
    }
    if (/^\/s(admin|format|list|baru|lihat|tambah|ubah|terbit|arsip|ai)$/.test(perintah)) {
      if (!S.adalahAdmin(userId)) {
        await kirim(chatId, "Perintah ini khusus admin Workly.");
      } else {
        try {
          await perintahAdmin(chatId, userId, perintah, teks);
        } catch (e) {
          console.error("admin sertifikasi:", e?.message);
          await kirim(chatId, `Gagal: ${esc(e?.message || "galat tidak dikenal")}${/sertifikasi/.test(e?.message || "") ? "\nSudah menjalankan supabase/sql/10_sertifikasi.sql?" : ""}`);
        }
      }
      return new Response("ok");
    }

    if (perintah === "/antreanloker" || perintah === "/tolakloker") {
      if (!S.adalahAdmin(userId)) {
        await kirim(chatId, "Perintah ini khusus admin Workly.");
        return new Response("ok");
      }
      try {
        if (perintah === "/antreanloker") {
          const d = await P.antrean();
          await kirim(
            chatId,
            d.length
              ? `<b>Menunggu persetujuan (${d.length})</b>\n\n${d.map((r) => `#${r.id} <b>${esc(r.posisi)}</b> · ${esc(r.perusahaan)}`).join("\n")}`
              : "Tidak ada loker yang menunggu persetujuan.",
            d.length
              ? { reply_markup: { inline_keyboard: d.slice(0, 15).map((r) => [{ text: `Setujui #${r.id}`, callback_data: `m|s|${r.id}` }, { text: `Tolak #${r.id}`, callback_data: `m|t|${r.id}` }]) } }
              : {},
          );
        } else {
          const m = teks.match(/^\S+\s+(\d+)\s*([\s\S]*)$/);
          if (!m) await kirim(chatId, "Contoh: <code>/tolakloker 12 Link lamaran tidak bisa dibuka</code>");
          else {
            await P.tolak(m[1], m[2].trim() || P.ALASAN_BAWAAN);
            const email = await kabariPerusahaan(m[1]);
            await kirim(chatId, `Loker #${m[1]} ditolak. Alasan terlihat di dasbor pemberi kerja.\n${P.teksEmail(email, esc)}`);
          }
        }
      } catch (e) {
        await kirim(chatId, `Gagal: ${esc(e?.message)}`);
      }
      return new Response("ok");
    }

    if (/^\/loker(baru|manual|ubah|tutup|buka)$/.test(perintah)) {
      if (!S.adalahAdmin(userId)) {
        await kirim(chatId, "Perintah ini khusus admin Workly.");
      } else {
        try {
          await perintahManual(chatId, userId, perintah, teks);
        } catch (e) {
          console.error("loker manual:", e?.message);
          await kirim(chatId, `Gagal: ${esc(e?.message || "galat tidak dikenal")}`);
        }
      }
      return new Response("ok");
    }

    if (perintah === "/urgent" || perintah === "/lepasurgent") {
      if (S.adalahAdmin(userId)) {
        try {
          await perintahUrgent(chatId, perintah, teks);
        } catch (e) {
          console.error("urgent:", e?.message);
          await kirim(chatId, `Gagal: ${esc(e?.message || "galat tidak dikenal")}`);
        }
      } else if (perintah === "/urgent") {
        await kirimHasil(chatId, { urgent: "1", ...bacaPermintaan(teks.slice(7)) });
      } else {
        await kirim(chatId, "Perintah ini khusus admin Workly.");
      }
      return new Response("ok");
    }

    if (perintah === "/start" || perintah === "/bantuan" || perintah === "/help") {
      await tg("sendMessage", { chat_id: chatId, parse_mode: "HTML", text: BANTUAN, disable_web_page_preview: true });
    } else if (perintah === "/remote") {
      await kirimHasil(chatId, { lokasi: "remote", ...bacaPermintaan(teks.slice(7)) });
    } else if (perintah === "/freelance") {
      await kirimBidang(chatId, FREELANCE_BOT, teks.split(/\s+/).slice(1).join(" "));
    } else if (perintah === "/bumn") {
      await kirimHasil(chatId, { bumn: "1", ...bacaPermintaan(teks.slice(5)) });
    } else if (perintah === "/magang") {
      await kirimHasil(chatId, { tipe: "magang", ...bacaPermintaan(teks.slice(7)) });
    } else if (perintah === "/terbaru") {
      await kirimHasil(chatId, {});
    } else if (PETA_BIDANG.has(perintah)) {
      await kirimBidang(chatId, PETA_BIDANG.get(perintah), teks.split(/\s+/).slice(1).join(" "));
    } else if (teks.startsWith("/")) {
      if (!diGrup) await tg("sendMessage", { chat_id: chatId, parse_mode: "HTML", text: BANTUAN, disable_web_page_preview: true });
    } else {
      await tg("sendChatAction", { chat_id: chatId, action: "typing" });
      await kirimHasil(chatId, bacaPermintaan(teks));
    }
  } catch (e) {
    console.error("telegram-bot:", e?.message);
  }
  // Selalu 200 supaya Telegram tidak mengirim ulang pesan yang sama
  return new Response("ok");
}
