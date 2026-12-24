import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight, Check, ChevronDown, Copy, ExternalLink, FileUp, Link2, Loader2, Lock, Mail, RotateCcw, Sparkles, Wand2, X,
} from "lucide-react";
import { PublicLayout } from "../../components/publik/PublicLayout";
import { LogoKotak } from "../../components/publik/LogoKotak";
import { useAuth } from "../../context/AuthContext";
import { useJobs } from "../../context/JobsContext";
import { supabase } from "../../lib/supabaseClient";
import { bacaDokumen, FORMAT_DITERIMA } from "../../utils/bacaDokumen";
import { panggilApi, keJob } from "../../utils/apiLoker";
import { detectCategory, kataKunciPencarian, rankJobs, lengkapiKecocokan } from "../../utils/jobMatching";
import { labelTampil } from "../../data/taxonomy";
import { logoPerusahaan, urlDetail, kotaDari } from "../../utils/sumberLoker";
import { keHalaman, tautan } from "../../utils/navigasi";
import { ambilCv } from "../../utils/titipAutopilot";
import { AKSES_HARI, TERLIHAT_GRATIS, hitungAkses } from "../../data/autopilot";
import { PAKET } from "../../data/paket";
import { t } from "../../i18n.js";

const SIMPAN = "workly:autopilot";
const JUMLAH_HASIL = 20;
const TAMPIL_AWAL = 10;
const MAKS_PRIORITAS_ATAS = 2;
const PERSEN_MIN_PRIORITAS = 60;
const EMAIL_AWAL = 3;
const rp = (n) => `Rp${Number(n).toLocaleString("id-ID")}`;
const lamaAkses = (paket) => {
  const h = AKSES_HARI[paket];
  return h % 30 === 0 ? t(`${h / 30} bulan`, `${h / 30} month${h > 30 ? "s" : ""}`) : h % 7 === 0 ? t(`${h / 7} minggu`, `${h / 7} weeks`) : t(`${h} hari`, `${h} days`);
};

/** Status akses Autopilot dari tabel subscriptions milik pengguna. */
function useAkses(session) {
  const [akses, setAkses] = useState({ aktif: false, paket: null, sampai: null, siap: !session });
  useEffect(() => {
    if (!session) {
      setAkses({ aktif: false, paket: null, sampai: null, siap: true });
      return;
    }
    let batal = false;
    supabase
      .from("subscriptions")
      .select("paket, status, mulai_at")
      .eq("user_id", session.user.id)
      .eq("status", "aktif")
      .then(({ data }) => !batal && setAkses({ ...hitungAkses(data), siap: true }), () => !batal && setAkses((x) => ({ ...x, siap: true })));
    return () => {
      batal = true;
    };
  }, [session?.user?.id]);
  return akses;
}

/** Kartu loker yang terkunci: hanya persen kecocokan yang terlihat. */
function KartuBuram({ j, no }) {
  return (
    <article className="pb-ap-kartu buram" style={{ "--i": no }} aria-hidden="true">
      <div className="atas">
        <span className="no">{no}</span>
        <span className="pb-ap-logo-buram" />
        <div className="judul">
          <b>{t("Posisi yang cocok untukmu", "A role that fits you")}</b>
          <span>{t("Nama perusahaan · Kota", "Company · City")}</span>
          <div className="lencana">
            <span className="baru">{t("Tayang baru", "Recent")}</span>
            <span>keahlian</span>
            <span>keahlian</span>
          </div>
        </div>
        <div className="cincin" style={{ "--p": j.persen || 0 }}>
          <b>{j.persen}%</b>
          <small>{t("cocok", "match")}</small>
        </div>
      </div>
    </article>
  );
}

/** Ajakan membuka hasil lengkap dengan paket. */
function KunciPaket({ sisa }) {
  return (
    <div className="pb-ap-kunci">
      <span className="ikon">
        <Lock size={18} />
      </span>
      <b>{sisa > 0 ? t(`Buka ${sisa} loker lainnya dan email lamaran untuk perekrut`, `Unlock ${sisa} more jobs and recruiter emails`) : t("Buka email lamaran untuk perekrut", "Unlock recruiter emails")}</b>
      <p>{t("Semua paket membuka Autopilot penuh: seluruh hasil, draf email AI per loker, dan analisis ulang kapan saja selama masa aksesnya.", "Every plan unlocks the full Autopilot: all results, an AI email draft per job, and re-runs any time during the access period.")}</p>
      <div className="paket">
        {["coba", "aktif", "serius"].map((id) => (
          <a key={id} className={id === "aktif" ? "populer" : ""} {...tautan(`/harga`)}>
            <b>{PAKET[id].nama}</b>
            <span>{rp(PAKET[id].harga)}</span>
            <small>{t(`Autopilot ${lamaAkses(id)}`, `Autopilot for ${lamaAkses(id)}`)}</small>
          </a>
        ))}
      </div>
    </div>
  );
}

const jeda = (ms) => new Promise((r) => setTimeout(r, ms));
/** Jalankan pekerjaan, tetapi tampilkan langkahnya minimal `ms` supaya terbaca. */
async function minimal(janji, ms) {
  const [hasil] = await Promise.all([janji, jeda(ms)]);
  return hasil;
}
const muat = () => {
  try {
    return JSON.parse(sessionStorage.getItem(SIMPAN) || "null");
  } catch {
    return null;
  }
};
const simpan = (x) => {
  try {
    sessionStorage.setItem(SIMPAN, JSON.stringify(x));
  } catch {
    /* penyimpanan sesi penuh atau diblokir */
  }
};

/** Normalisasi link LinkedIn; null bila bukan link profil. */
export function rapikanLinkedin(v) {
  const m = String(v || "").trim().match(/^(?:https?:\/{1,2})?(?:[a-z]{2,3}\.)?linkedin\.com\/in\/([^/?#\s]+)/i);
  return m ? `https://www.linkedin.com/in/${m[1]}` : null;
}

/** Tebakan nama dari baris awal CV atau PDF LinkedIn. */
function tebakNama(teks) {
  const abaikan = /^(contact|kontak|top skills|keahlian|summary|ringkasan|experience|pengalaman|education|pendidikan|curriculum vitae|resume|cv|languages|bahasa|certifications|profil|profile)$/i;
  for (const baris of teks.split("\n").slice(0, 40)) {
    const b = baris.trim();
    if (!b || abaikan.test(b) || /[@\d/:|•]/.test(b)) continue;
    const kata = b.split(/\s+/);
    if (kata.length >= 2 && kata.length <= 4 && kata.every((k) => /^[A-Z][A-Za-z'.-]+$/.test(k) || /^[A-Z]+$/.test(k))) {
      return kata.map((k) => k[0] + k.slice(1).toLowerCase()).join(" ");
    }
  }
  return "";
}

/** Perkiraan lama pengalaman dari rentang tahun di CV. */
function tebakPengalaman(teks) {
  const kini = new Date().getFullYear();
  const sekolah = /universitas|university|universitiy|institut|politeknik|akademi|sekolah|\bsm[ak]\b|\bs[123]\b|\bd[34]\b|sarjana|bachelor|master|diploma|pendidikan|education|kuliah/i;
  let awal = Infinity;
  let akhir = 0;
  for (const baris of teks.split("\n")) {
    if (sekolah.test(baris)) continue;
    const m = baris.match(/\b((?:19|20)\d\d)\s*[-–—]\s*((?:19|20)\d\d|sekarang|saat ini|present|current|now)\b/i);
    if (!m) continue;
    const a = Number(m[1]);
    const b = /\d/.test(m[2]) ? Number(m[2]) : kini;
    if (a > kini || b < a) continue;
    awal = Math.min(awal, a);
    akhir = Math.max(akhir, b);
  }
  return awal === Infinity ? 0 : Math.max(0, Math.min(40, akhir - awal));
}

const KATA_UMUM = new Set(["menyusun", "bulanan", "harian", "tahunan", "mengelola", "membuat", "melakukan", "menangani", "menyiapkan", "bertanggung", "jawab", "selesai", "baik"]);

const hariLalu = (tgl) => {
  if (!tgl) return null;
  const d = new Date(tgl);
  if (Number.isNaN(d.getTime())) return null;
  const awal = (x) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
  return Math.max(0, Math.round((awal(new Date()) - awal(d)) / 86400000));
};
const labelBaru = (h) =>
  h == null ? null : h === 0 ? t("Tayang hari ini", "Posted today") : h === 1 ? t("Tayang kemarin", "Posted yesterday") : h <= 7 ? t(`${h} hari lalu`, `${h} days ago`) : null;

/** Data loker yang cukup untuk ditampilkan lagi dari sessionStorage. */
const ringkasLoker = (j) => ({
  id: j.id, posisi: j.posisi, perusahaan: j.perusahaan, lokasi: j.lokasi, link: j.link, tanggal: j.tanggal,
  logoPerusahaan: j.logoPerusahaan, situsPerusahaan: j.situsPerusahaan, site: j.site, sumber: j.sumber,
  persen: j.persen, alasanTerms: j.alasanTerms, prioritas: j.prioritas, ditutup: j.ditutup, kode: j.kode,
});

/* ======================================================= langkah analisis */

const LANGKAH = [
  { id: "baca", judul: t("Membaca dokumenmu", "Reading your document") },
  { id: "profil", judul: t("Mengenali keahlian & pengalaman", "Identifying your skills & experience") },
  { id: "pindai", judul: t("Memindai loker terbaru", "Scanning the latest jobs") },
  { id: "cocok", judul: t("Mencocokkan & memeringkat", "Matching & ranking") },
  { id: "email", judul: t("Menulis email untuk perekrut", "Writing emails to recruiters") },
];

function Hitung({ nilai, durasi = 1400 }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let raf;
    const mulai = performance.now();
    const langkah = (k) => {
      const p = Math.min(1, (k - mulai) / durasi);
      setN(Math.round(nilai * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(langkah);
    };
    raf = requestAnimationFrame(langkah);
    return () => cancelAnimationFrame(raf);
  }, [nilai, durasi]);
  return <>{n.toLocaleString("id-ID")}</>;
}

function Analisis({ status, info }) {
  return (
    <div className="pb-ap-analisis">
      <ol className="pb-ap-langkah">
        {LANGKAH.map((l, i) => {
          const s = status[l.id] || "tunggu";
          return (
            <li key={l.id} className={s}>
              <span className="ikon">{s === "selesai" ? <Check size={14} /> : s === "jalan" ? <Loader2 size={14} className="pb-po-putar" /> : s === "lewati" ? <X size={13} /> : i + 1}</span>
              <div>
                <b>{l.judul}</b>
                {info[l.id] && <small>{info[l.id]}</small>}
              </div>
            </li>
          );
        })}
      </ol>
      <div className="pb-ap-layar" aria-live="polite">
        <div className="pindai" />
        {info.nama !== undefined && (
          <div className="blok muncul">
            <span className="label">{t("Profil", "Profile")}</span>
            <b className="nama">{info.nama || t("Pelamar", "Applicant")}</b>
            <span>
              {[info.bidang, info.pengalaman ? t(`±${info.pengalaman} tahun pengalaman`, `±${info.pengalaman} years' experience`) : null].filter(Boolean).join(" · ")}
            </span>
          </div>
        )}
        {info.kata?.length > 0 && (
          <div className="blok">
            <span className="label">{t("Keahlian yang terbaca", "Skills detected")}</span>
            <div className="chip">
              {info.kata.map((k, i) => (
                <span key={k} style={{ "--i": i }}>
                  {k}
                </span>
              ))}
            </div>
          </div>
        )}
        {info.dipindai !== undefined && (
          <div className="blok muncul">
            <span className="label">{t("Loker dipindai", "Jobs scanned")}</span>
            <div className="angka">
              <b>
                <Hitung nilai={info.dipindai} />
              </b>
              {info.total ? <span>{t(`loker relevan dari ${info.total.toLocaleString("id-ID")} loker aktif`, `relevant out of ${info.total.toLocaleString("en-US")} active jobs`)}</span> : null}
            </div>
            {info.ticker?.length > 0 && (
              <div className="ticker">
                <div>
                  {[...info.ticker, ...info.ticker].map((x, i) => (
                    <span key={i}>{x}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
        {info.teratas && (
          <div className="blok muncul">
            <span className="label">{t("Paling cocok sejauh ini", "Best match so far")}</span>
            <div className="teratas">
              <b>{info.teratas.posisi}</b>
              <span>{info.teratas.perusahaan}</span>
              <em>{info.teratas.persen}%</em>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ========================================================= kartu hasil */

function KartuHasil({ j, no, email, onTulis, menulis, bolehTulis, terkunci }) {
  const [buka, setBuka] = useState(no <= 3);
  const [tersalin, setTersalin] = useState(false);
  const baru = labelBaru(hariLalu(j.tanggal));
  const tujuan = String(j.link || "").startsWith("mailto:") ? decodeURIComponent(j.link.slice(7).split("?")[0]) : "";
  const salin = async () => {
    try {
      await navigator.clipboard.writeText(`${email.subjek}\n\n${email.isi}`);
      setTersalin(true);
      setTimeout(() => setTersalin(false), 1800);
    } catch {
      /* clipboard tidak diizinkan */
    }
  };
  const gmail = email ? `https://mail.google.com/mail/?view=cm&fs=1${tujuan ? `&to=${encodeURIComponent(tujuan)}` : ""}&su=${encodeURIComponent(email.subjek)}&body=${encodeURIComponent(email.isi)}` : "";
  return (
    <article className="pb-ap-kartu" style={{ "--i": no }}>
      <div className="atas">
        <span className="no">{no}</span>
        <LogoKotak src={logoPerusahaan(j)} nama={j.perusahaan} ukuran={42} />
        <div className="judul">
          <a {...tautan(urlDetail(j))}>
            <b>{j.posisi}</b>
          </a>
          <span>
            {j.perusahaan}
            {kotaDari(j.lokasi) ? ` · ${kotaDari(j.lokasi)}` : ""}
          </span>
          <div className="lencana">
            {baru && <span className={`baru ${hariLalu(j.tanggal) === 0 ? "hari-ini" : ""}`}>{baru}</span>}
            {j.prioritas && <span className="prio">{t("Dipasang langsung oleh perusahaan", "Posted by the employer")}</span>}
            {(j.alasanTerms || []).slice(0, 3).map((k) => (
              <span key={k}>{k}</span>
            ))}
          </div>
        </div>
        <div className="cincin" style={{ "--p": j.persen || 0 }}>
          <b>{j.persen}%</b>
          <small>{t("cocok", "match")}</small>
        </div>
      </div>

      {email ? (
        <div className={`pb-ap-email ${buka ? "buka" : ""}`}>
          <button type="button" className="kepala" onClick={() => setBuka(!buka)}>
            <Mail size={15} />
            <span>
              <small>{t("Subjek", "Subject")}</small>
              {email.subjek}
            </span>
            <ChevronDown size={16} />
          </button>
          {buka && (
            <>
              <pre>{email.isi}</pre>
              <div className="aksi">
                <button type="button" className="pb-btn pb-btn-primary pb-btn-sm" onClick={salin}>
                  {tersalin ? <Check size={14} /> : <Copy size={14} />} {tersalin ? t("Tersalin", "Copied") : t("Salin email", "Copy email")}
                </button>
                <a className="pb-btn pb-btn-outline pb-btn-sm" href={gmail} target="_blank" rel="noreferrer">
                  <ExternalLink size={14} /> {t("Buka di Gmail", "Open in Gmail")}
                </a>
                <a className="pb-btn pb-btn-ghost pb-btn-sm" {...tautan(urlDetail(j))}>
                  {t("Lihat loker", "View job")} <ArrowRight size={14} />
                </a>
              </div>
              <small className="catatan">
                {tujuan
                  ? t(`Perusahaan menerima lamaran di ${tujuan}. Lampirkan CV-mu sebelum mengirim.`, `This company accepts applications at ${tujuan}. Attach your CV before sending.`)
                  : t("Alamat email perekrut tidak dicantumkan di lowongan. Kirim lewat kontak HR di situs perusahaan atau pesan LinkedIn ke recruiter-nya, lalu tetap lamar di sumber lowongan.", "The recruiter's email isn't listed. Send it via the HR contact on the company site or a LinkedIn message to the recruiter, and still apply at the source.")}
              </small>
            </>
          )}
        </div>
      ) : (
        <div className="pb-ap-tanpa">
          <a className="pb-btn pb-btn-ghost pb-btn-sm" {...tautan(urlDetail(j))}>
            {t("Lihat loker", "View job")} <ArrowRight size={14} />
          </a>
          {terkunci ? (
            <a className="pb-btn pb-btn-outline pb-btn-sm" {...tautan("/harga")}>
              <Lock size={14} /> {t("Email lamaran: buka dengan paket", "Recruiter email: unlock with a plan")}
            </a>
          ) : (
            <button type="button" className="pb-btn pb-btn-outline pb-btn-sm" onClick={() => onTulis(j)} disabled={menulis}>
              {menulis ? <Loader2 size={14} className="pb-po-putar" /> : <Wand2 size={14} />} {bolehTulis ? t("Tulis email", "Write email") : t("Masuk untuk tulis email", "Sign in to write email")}
            </button>
          )}
        </div>
      )}
    </article>
  );
}

/* ============================================================== halaman */

export function MulaiPage({ linkedin: linkedinAwal = "" }) {
  const { session, peran } = useAuth();
  const { penuh, siap } = useJobs();
  const akses = useAkses(session);
  const awal = useRef(muat());
  const [tahap, setTahap] = useState(awal.current?.hasil ? "hasil" : linkedinAwal ? "linkedin" : "isi");
  const [linkedin, setLinkedin] = useState(rapikanLinkedin(linkedinAwal) || awal.current?.linkedin || "");
  const [tanya, setTanya] = useState({ posisi: "", keahlian: "", pengalaman: "", kota: "" });
  const [galat, setGalat] = useState("");
  const [status, setStatus] = useState({});
  const [info, setInfo] = useState({});
  const [hasil, setHasil] = useState(awal.current?.hasil || null);
  const [tampil, setTampil] = useState(TAMPIL_AWAL);
  const [email, setEmail] = useState(awal.current?.email || {});
  const [menulis, setMenulis] = useState(null); // id loker / "awal"
  const [jatah, setJatah] = useState(awal.current?.jatah || null);
  const [galatEmail, setGalatEmail] = useState("");
  const teksRef = useRef(awal.current?.teks || "");
  const fileRef = useRef(null);
  const [seret, setSeret] = useState(false);

  useEffect(() => {
    document.title = t("Autopilot Lamar: loker cocok + email lamaran · Workly", "Apply Autopilot: matched jobs + outreach emails · Workly");
  }, []);

  // Simpan agar hasil tidak hilang saat pengguna masuk akun lalu kembali
  useEffect(() => {
    if (hasil) simpan({ teks: teksRef.current, linkedin, hasil, email, jatah });
  }, [hasil, email, jatah, linkedin]);

  const setS = (id, s, teks) => {
    setStatus((x) => ({ ...x, [id]: s }));
    if (teks !== undefined) setInfo((x) => ({ ...x, [id]: teks }));
  };

  /** Minta email AI untuk beberapa loker. */
  const tulisEmail = async (daftar, teks = teksRef.current, nama = hasil?.profil?.nama) => {
    if (!session) {
      try {
        sessionStorage.setItem("jobly:tujuan", "/mulai");
        sessionStorage.setItem(`${SIMPAN}:minta`, "1");
      } catch {
        /* abaikan */
      }
      keHalaman("/login");
      return null;
    }
    setGalatEmail("");
    // Teks lowongan lengkap membuat email lebih spesifik
    const detail = await Promise.all(
      daftar.map((j) =>
        panggilApi("detail", { id: j.id }, { penuh })
          .then((d) => d?.row?.description || "")
          .catch(() => ""),
      ),
    );
    const { data, error } = await supabase.functions.invoke("tulis-email-lamaran", {
      body: {
        cv: teks,
        nama,
        loker: daftar.map((j, i) => ({ id: j.id, posisi: j.posisi, perusahaan: j.perusahaan, lokasi: j.lokasi, deskripsi: detail[i] })),
      },
    });
    let b = data;
    if (error) {
      try {
        b = await error.context?.json?.();
      } catch {
        b = null;
      }
    }
    if (b?.batas) setJatah({ terpakai: b.terpakai, batas: b.batas, berbayar: b.berbayar });
    if (error || b?.error) {
      setGalatEmail(b?.error || t("Email belum berhasil dibuat. Coba lagi sebentar.", "Couldn't write the email. Try again shortly."));
      return null;
    }
    const baru = Object.fromEntries((b.email || []).map((e) => [e.id, { subjek: e.subjek, isi: e.isi }]));
    setEmail((x) => ({ ...x, ...baru }));
    return baru;
  };

  // Kembali dari halaman masuk: lanjutkan membuat email
  useEffect(() => {
    if (!session || !hasil || peran === "perusahaan" || !akses.siap) return;
    let minta = false;
    try {
      minta = sessionStorage.getItem(`${SIMPAN}:minta`) === "1";
      sessionStorage.removeItem(`${SIMPAN}:minta`);
    } catch {
      /* abaikan */
    }
    if (!minta || !akses.aktif) return;
    const belum = hasil.loker.filter((j) => !email[j.id]).slice(0, EMAIL_AWAL);
    if (!belum.length) return;
    setMenulis("awal");
    tulisEmail(belum).finally(() => setMenulis(null));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session, hasil, akses.siap]);

  /** Seluruh proses analisis, dengan langkah yang terlihat. */
  const jalankan = async ({ file, teksLangsung }) => {
    setGalat("");
    setTahap("analisis");
    setStatus({});
    setInfo({});
    setEmail({});
    try {
      // 1. Baca dokumen
      setS("baca", "jalan", file ? file.name : t("Jawaban singkatmu", "Your quick answers"));
      const teks = await minimal(
        file
          ? bacaDokumen(file, (i, n) => setInfo((x) => ({ ...x, baca: t(`Halaman ${i} dari ${n}`, `Page ${i} of ${n}`) })))
          : Promise.resolve(teksLangsung),
        1300,
      );
      const kataTeks = teks.split(/\s+/).filter(Boolean).length;
      if (kataTeks < 30) throw new Error(t("Isi dokumen terlalu sedikit untuk dianalisis. Pastikan CV-mu berisi teks, bukan gambar.", "The document has too little text. Make sure your CV contains text, not an image."));
      teksRef.current = teks.slice(0, 12000);
      setS("baca", "selesai", t(`${kataTeks.toLocaleString("id-ID")} kata terbaca`, `${kataTeks.toLocaleString("en-US")} words read`));

      // 2. Profil
      setS("profil", "jalan");
      const kat = detectCategory(teks);
      const nama = tebakNama(teks);
      const kataNama = new Set(nama.toLowerCase().split(/\s+/));
      const kata = kataKunciPencarian(teks).filter((k) => !kataNama.has(k) && !KATA_UMUM.has(k));
      const pengalaman = tebakPengalaman(teks);
      const bidang = kat.score > 0 ? labelTampil(kat.label) : "";
      setInfo((x) => ({ ...x, nama, bidang, pengalaman }));
      await jeda(500);
      setInfo((x) => ({ ...x, kata: kata.slice(0, 12) }));
      await jeda(Math.min(1800, 200 + kata.slice(0, 12).length * 120));
      if (!kata.length) throw new Error(t("Keahlian di dokumen ini belum terbaca. Coba CV lain atau isi pertanyaan singkat.", "Couldn't read any skills from this document. Try another CV or the quick questions."));
      setS("profil", "selesai", [bidang, t(`${kata.length} kata kunci`, `${kata.length} keywords`)].filter(Boolean).join(" · "));

      // 3. Pindai loker
      setS("pindai", "jalan");
      const [kand, ringkas] = await minimal(
        Promise.all([
          panggilApi("kandidat", { kata: kata.join(","), n: 300 }, { penuh }),
          panggilApi("daftar", { n: 1 }, { penuh }).catch(() => ({})),
        ]),
        900,
      );
      const semua = (kand?.rows || []).map(keJob).filter((j) => j && !j.ditutup);
      const ticker = [...new Set(semua.map((j) => j.perusahaan).filter((p) => p && p !== "Tidak disebutkan"))].slice(0, 24);
      setInfo((x) => ({ ...x, dipindai: semua.length, total: ringkas?.total || 0, ticker }));
      await jeda(2000);
      setS("pindai", "selesai", t(`${semua.length.toLocaleString("id-ID")} loker relevan`, `${semua.length} relevant jobs`));

      // 4. Cocokkan: kecocokan dulu, lalu loker yang lebih baru diberi nilai tambah
      setS("cocok", "jalan");
      // Mode ketat: loker wajib menyebut bidang CV di judul/kategorinya.
      // Bila hasilnya terlalu sedikit, sisanya diisi dari pencocokan biasa.
      let dasar = rankJobs(semua, teks, 150, kat, { ketat: true });
      if (dasar.length < JUMLAH_HASIL) {
        const ada = new Set(dasar.map((j) => j.id));
        dasar = [...dasar, ...rankJobs(semua, teks, 150, kat).filter((j) => !ada.has(j.id)).map((j) => ({ ...j, _luar: 1 }))];
      }
      const peringkat = lengkapiKecocokan(dasar)
        .map((j) => {
          const h = hariLalu(j.tanggal);
          const bonus = h == null ? 0 : h <= 1 ? 8 : h <= 3 ? 5 : h <= 7 ? 2 : 0;
          return { ...j, nilaiAkhir: (j.persen || 0) + bonus + (j.prioritas ? 4 : 0) };
        })
        .sort((a, b) => (a._luar || 0) - (b._luar || 0) || b.nilaiAkhir - a.nilaiAkhir);
      // Loker yang dipasang langsung oleh perusahaan dan cukup cocok
      // ditaruh paling atas (maks. 2), sama seperti di halaman pencarian.
      const dipilih = peringkat
        .filter((j) => j.prioritas && (j.persen || 0) >= PERSEN_MIN_PRIORITAS)
        .slice(0, MAKS_PRIORITAS_ATAS);
      const pt = new Set(dipilih.map((j) => String(j.perusahaan).toLowerCase()));
      for (const j of peringkat) {
        if (dipilih.includes(j)) continue;
        const k = String(j.perusahaan).toLowerCase();
        if (pt.has(k) && peringkat.length > JUMLAH_HASIL * 2) continue; // variasi perusahaan
        pt.add(k);
        dipilih.push(j);
        if (dipilih.length >= JUMLAH_HASIL) break;
      }
      if (dipilih[0]) setInfo((x) => ({ ...x, teratas: dipilih[0] }));
      // Bidang dari CV kadang tidak terdeteksi; pakai bidang yang paling sering di loker teratas
      let bidangAkhir = bidang;
      if (!bidangAkhir) {
        const hit = {};
        dipilih.forEach((j) => j.kategoriLoker && (hit[j.kategoriLoker] = (hit[j.kategoriLoker] || 0) + 1));
        const top = Object.entries(hit).sort((a, b) => b[1] - a[1])[0];
        if (top && !/umum|lainnya/i.test(top[0])) {
          bidangAkhir = labelTampil(top[0]);
          setInfo((x) => ({ ...x, bidang: bidangAkhir }));
        }
      }
      await jeda(1500);
      if (!dipilih.length) throw new Error(t("Belum ada loker yang cukup cocok saat ini. Coba lagi besok, karena loker baru masuk setiap hari.", "No good matches right now. Try again tomorrow; new jobs arrive daily."));
      const baruHariIni = dipilih.filter((j) => hariLalu(j.tanggal) === 0).length;
      setS("cocok", "selesai", baruHariIni ? t(`${dipilih.length} loker terbaik · ${baruHariIni} tayang hari ini`, `${dipilih.length} best jobs · ${baruHariIni} posted today`) : t(`${dipilih.length} loker terbaik`, `${dipilih.length} best jobs`));

      const ringkasHasil = {
        profil: { nama, bidang: bidangAkhir, pengalaman, kata: kata.slice(0, 12) },
        dipindai: semua.length,
        total: ringkas?.total || 0,
        loker: dipilih.map(ringkasLoker),
        waktu: Date.now(),
      };

      // 5. Email (hanya bila sudah masuk akun pencari kerja)
      if (session && peran !== "perusahaan" && akses.aktif) {
        setS("email", "jalan", t(`Untuk ${Math.min(EMAIL_AWAL, dipilih.length)} loker teratas`, `For the top ${Math.min(EMAIL_AWAL, dipilih.length)} jobs`));
        setHasil(null);
        const baru = await tulisEmail(dipilih.slice(0, EMAIL_AWAL), teks.slice(0, 12000), nama);
        setS("email", baru ? "selesai" : "lewati", baru ? t(`${Object.keys(baru).length} email siap dikirim`, `${Object.keys(baru).length} emails ready`) : t("Belum berhasil, bisa dicoba lagi di hasil", "Not done yet, retry from the results"));
      } else {
        setS("email", "lewati", t("Tersedia mulai paket Starter", "Available from the Starter plan"));
      }
      await jeda(700);
      setHasil(ringkasHasil);
      setTampil(TAMPIL_AWAL);
      setTahap("hasil");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (e) {
      setGalat(e.message || String(e));
      setTahap(file ? "isi" : "tanya");
    }
  };

  // CV yang diunggah dari beranda langsung dianalisis
  const mulaiDariBeranda = useRef(false);
  useEffect(() => {
    if (!siap || mulaiDariBeranda.current) return;
    mulaiDariBeranda.current = true;
    const f = ambilCv();
    if (f) jalankan({ file: f });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [siap]);

  const pilihFile = (file) => {
    if (!file) return;
    jalankan({ file });
  };

  const kirimTanya = (e) => {
    e.preventDefault();
    if (!tanya.posisi.trim() || !tanya.keahlian.trim()) {
      setGalat(t("Isi posisi dan keahlian terlebih dahulu.", "Fill in the role and skills first."));
      return;
    }
    const teks = [
      `Posisi yang dicari: ${tanya.posisi}`,
      `Keahlian: ${tanya.keahlian}`,
      tanya.pengalaman ? `Pengalaman: ${tanya.pengalaman} tahun di bidang ${tanya.posisi}` : "",
      tanya.kota ? `Domisili dan lokasi kerja yang diinginkan: ${tanya.kota}` : "",
      `Saya berpengalaman sebagai ${tanya.posisi} dengan keahlian ${tanya.keahlian}. Saya terbiasa bekerja dengan target, berkoordinasi dengan tim, dan menyusun laporan pekerjaan.`,
    ]
      .filter(Boolean)
      .join("\n");
    jalankan({ teksLangsung: teks });
  };

  const ulangi = () => {
    try {
      sessionStorage.removeItem(SIMPAN);
    } catch {
      /* abaikan */
    }
    setHasil(null);
    setEmail({});
    setStatus({});
    setInfo({});
    setGalat("");
    setTahap("isi");
  };

  const unggah = (
    <div
      className={`pb-ap-unggah ${seret ? "seret" : ""}`}
      onDragOver={(e) => {
        e.preventDefault();
        setSeret(true);
      }}
      onDragLeave={() => setSeret(false)}
      onDrop={(e) => {
        e.preventDefault();
        setSeret(false);
        pilihFile(e.dataTransfer.files?.[0]);
      }}
      onClick={() => fileRef.current?.click()}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && fileRef.current?.click()}
    >
      <FileUp size={22} />
      <b>{t("Unggah CV atau PDF profil LinkedIn", "Upload your CV or LinkedIn profile PDF")}</b>
      <span>{t("PDF atau DOCX, maks. 10 MB. Dibaca di perangkatmu, tidak disimpan di server.", "PDF or DOCX, max 10 MB. Read on your device, not stored on our servers.")}</span>
      <input ref={fileRef} type="file" accept={FORMAT_DITERIMA} hidden onChange={(e) => pilihFile(e.target.files?.[0])} />
    </div>
  );

  let isi;
  if (tahap === "analisis") {
    isi = (
      <div className="pb-wrap pb-ap-wrap">
        <div className="pb-ap-judul-analisis">
          <Sparkles size={18} />
          <h1>{t("Workly sedang bekerja untukmu", "Workly is working for you")}</h1>
        </div>
        <Analisis status={status} info={info} />
      </div>
    );
  } else if (tahap === "hasil" && hasil) {
    const jumlahEmail = hasil.loker.filter((j) => email[j.id]).length;
    const belum = hasil.loker.filter((j) => !email[j.id]);
    isi = (
      <div className="pb-wrap pb-ap-wrap">
        <div className="pb-ap-ringkas">
          <div>
            <span className="pb-label">
              <Sparkles size={14} /> {t("Hasil Autopilot", "Autopilot results")}
            </span>
            <h1>
              {hasil.profil.nama ? t(`${hasil.profil.nama.split(" ")[0]}, ini ${hasil.loker.length} loker paling cocok untukmu`, `${hasil.profil.nama.split(" ")[0]}, here are your ${hasil.loker.length} best-matched jobs`) : t(`${hasil.loker.length} loker paling cocok untukmu`, `Your ${hasil.loker.length} best-matched jobs`)}
            </h1>
            <p>
              {t(
                `Dipilih dari ${hasil.dipindai.toLocaleString("id-ID")} loker relevan${hasil.total ? ` di antara ${hasil.total.toLocaleString("id-ID")} loker aktif` : ""}. Loker yang lebih baru diprioritaskan.`,
                `Picked from ${hasil.dipindai} relevant jobs${hasil.total ? ` among ${hasil.total.toLocaleString("en-US")} active ones` : ""}. Newer jobs are ranked higher.`,
              )}
            </p>
            <div className="profil">
              {hasil.profil.bidang && <span className="bidang">{hasil.profil.bidang}</span>}
              {hasil.profil.pengalaman > 0 && <span className="bidang">{t(`±${hasil.profil.pengalaman} tahun pengalaman`, `±${hasil.profil.pengalaman} years' experience`)}</span>}
              {hasil.profil.kata.slice(0, 8).map((k) => (
                <span key={k}>{k}</span>
              ))}
            </div>
          </div>
          <div className="aksi">
            {akses.aktif && belum.length > 0 && peran !== "perusahaan" && !(jatah && jatah.terpakai >= jatah.batas) && (
              <button
                type="button"
                className="pb-btn pb-btn-primary"
                disabled={!!menulis}
                onClick={() => {
                  setMenulis("awal");
                  tulisEmail(belum.slice(0, 3)).finally(() => setMenulis(null));
                }}
              >
                {menulis === "awal" ? <Loader2 size={15} className="pb-po-putar" /> : <Wand2 size={15} />} {jumlahEmail ? t("Tulis 3 email berikutnya", "Write 3 more emails") : t("Tulis email untuk 3 teratas", "Write emails for the top 3")}
              </button>
            )}
            {!akses.aktif && akses.siap && (
              <a className="pb-btn pb-btn-primary" {...tautan("/harga")}>
                <Lock size={15} /> {t("Buka semua hasil & email", "Unlock all results & emails")}
              </a>
            )}
            {akses.aktif && (
              <small className="jatah">
                {t(`Autopilot ${PAKET[akses.paket]?.nama} aktif sampai ${new Date(akses.sampai).toLocaleDateString("id-ID", { day: "numeric", month: "long" })}`, `${PAKET[akses.paket]?.nama} Autopilot active until ${new Date(akses.sampai).toLocaleDateString("en-GB", { day: "numeric", month: "long" })}`)}
              </small>
            )}
            <button type="button" className="pb-btn pb-btn-ghost" onClick={ulangi}>
              <RotateCcw size={15} /> {t("Pakai CV lain", "Use another CV")}
            </button>
            {jatah && (
              <small className="jatah">
                {t(`Email hari ini: ${jatah.terpakai}/${jatah.batas}`, `Emails today: ${jatah.terpakai}/${jatah.batas}`)}
                {jatah.terpakai >= jatah.batas && ` · ${t("terisi lagi besok", "resets tomorrow")}`}
              </small>
            )}
          </div>
        </div>
        {menulis === "awal" && (
          <p className="pb-ap-info">
            <Loader2 size={15} className="pb-po-putar" /> {t("Menulis email berdasarkan CV dan teks lowongan…", "Writing emails from your CV and the job posts…")}
          </p>
        )}
        {galatEmail && <p className="pb-ap-galat">{galatEmail}</p>}
        <div className="pb-ap-daftar">
          {hasil.loker.slice(0, akses.aktif ? tampil : TERLIHAT_GRATIS).map((j, i) =>
            (
              <KartuHasil
                key={j.id}
                j={j}
                no={i + 1}
                email={email[j.id]}
                bolehTulis={!!session}
                terkunci={!akses.aktif}
                menulis={menulis === j.id || menulis === "awal"}
                onTulis={(x) => {
                  setMenulis(x.id);
                  tulisEmail([x]).finally(() => setMenulis(null));
                }}
              />
            ),
          )}
          {akses.aktif && hasil.loker.length > tampil && (
            <button type="button" className="pb-btn pb-btn-outline pb-ap-lagi" onClick={() => setTampil(hasil.loker.length)}>
              {t(`Tampilkan ${hasil.loker.length - tampil} loker lagi`, `Show ${hasil.loker.length - tampil} more jobs`)}
            </button>
          )}
          {!akses.aktif && akses.siap && (
            <div className="pb-ap-terkunci">
              <div className="buram-daftar">
                {hasil.loker.slice(TERLIHAT_GRATIS, TERLIHAT_GRATIS + 6).map((j, i) => (
                  <KartuBuram key={j.id} j={j} no={TERLIHAT_GRATIS + i + 1} />
                ))}
              </div>
              <KunciPaket sisa={Math.max(0, hasil.loker.length - TERLIHAT_GRATIS)} />
            </div>
          )}
        </div>
        <p className="pb-ap-kaki">
          {t(
            "Email ditulis AI dari isi CV-mu dan teks lowongan, tanpa menambah pengalaman yang tidak ada. Baca dan sesuaikan dulu sebelum dikirim. Tetap lamar juga melalui sumber lowongannya.",
            "Emails are written by AI from your CV and the job post, without adding experience you don't have. Read and adjust before sending, and still apply through the job's source.",
          )}
        </p>
      </div>
    );
  } else {
    // isi / linkedin / tanya
    isi = (
      <div className="pb-wrap pb-ap-wrap pb-ap-depan">
        <span className="pb-label">
          <Sparkles size={14} /> {t("Autopilot Lamar", "Apply Autopilot")}
        </span>
        <h1>{t("Pencarian kerja yang berjalan sendiri.", "Your job search, on autopilot.")}</h1>
        <p className="pb-lede">
          {t(
            "Workly membaca CV-mu, memilih loker terbaru yang paling cocok dari puluhan ribu lowongan, lalu menuliskan email singkat untuk perekrutnya.",
            "Workly reads your CV, picks the newest best-matched jobs out of tens of thousands, then writes a short email to the recruiter.",
          )}
        </p>

        <div className="pb-ap-kotak">
          {tahap === "tanya" ? (
            <form className="pb-ap-tanya" onSubmit={kirimTanya}>
              <b>{t("Jawab singkat, Workly yang mencarikan", "Answer briefly, Workly does the search")}</b>
              <label>
                <span>{t("Posisi yang kamu cari *", "Role you're looking for *")}</span>
                <input value={tanya.posisi} onChange={(e) => setTanya({ ...tanya, posisi: e.target.value })} placeholder={t("Contoh: Staff Accounting", "e.g. Staff Accountant")} />
              </label>
              <label>
                <span>{t("Keahlian utama *", "Key skills *")}</span>
                <input value={tanya.keahlian} onChange={(e) => setTanya({ ...tanya, keahlian: e.target.value })} placeholder={t("Contoh: Excel, pajak, laporan keuangan, Accurate", "e.g. Excel, tax, financial reports")} />
              </label>
              <div className="dua">
                <label>
                  <span>{t("Pengalaman (tahun)", "Experience (years)")}</span>
                  <input inputMode="numeric" value={tanya.pengalaman} onChange={(e) => setTanya({ ...tanya, pengalaman: e.target.value.replace(/\D/g, "").slice(0, 2) })} placeholder="2" />
                </label>
                <label>
                  <span>{t("Kota", "City")}</span>
                  <input value={tanya.kota} onChange={(e) => setTanya({ ...tanya, kota: e.target.value })} placeholder="Surabaya" />
                </label>
              </div>
              <button className="pb-btn pb-btn-primary">
                {t("Mulai", "Start")} <ArrowRight size={15} />
              </button>
              <button type="button" className="pb-ap-tautan" onClick={() => setTahap("isi")}>
                {t("Kembali, saya punya CV", "Back, I have a CV")}
              </button>
            </form>
          ) : tahap === "linkedin" && linkedin ? (
            <div className="pb-ap-li">
              <b>
                <Link2 size={16} /> {t("Satu langkah lagi untuk profil LinkedIn-mu", "One more step for your LinkedIn profile")}
              </b>
              <p>{t("LinkedIn tidak mengizinkan profil dibaca otomatis. Unduh profilmu sebagai PDF, prosesnya kurang dari 30 detik:", "LinkedIn doesn't allow profiles to be read automatically. Download yours as a PDF, it takes under 30 seconds:")}</p>
              <ol>
                <li>
                  <a href={linkedin} target="_blank" rel="noreferrer">
                    {t("Buka profilmu", "Open your profile")} <ExternalLink size={12} />
                  </a>
                </li>
                <li>{t("Klik tombol \u201cLainnya\u201d (Resources) di bawah foto profil", "Click \u201cMore\u201d (Resources) under your profile photo")}</li>
                <li>{t("Pilih \u201cSimpan ke PDF\u201d (Save to PDF)", "Choose \u201cSave to PDF\u201d")}</li>
                <li>{t("Unggah PDF-nya di bawah ini", "Upload the PDF below")}</li>
              </ol>
              {unggah}
              <button type="button" className="pb-ap-tautan" onClick={() => setTahap("isi")}>
                {t("Ganti cara", "Choose another way")}
              </button>
            </div>
          ) : (
            <>
              <form
                className="pb-ap-tempel"
                onSubmit={(e) => {
                  e.preventDefault();
                  const l = rapikanLinkedin(linkedin);
                  if (!l) return setGalat(t("Tempel link profil LinkedIn, contohnya linkedin.com/in/namamu", "Paste a LinkedIn profile link, e.g. linkedin.com/in/yourname"));
                  setLinkedin(l);
                  setGalat("");
                  setTahap("linkedin");
                }}
              >
                <Link2 size={18} />
                <input value={linkedin} onChange={(e) => setLinkedin(e.target.value)} placeholder="linkedin.com/in/namamu" aria-label={t("Link profil LinkedIn", "LinkedIn profile link")} inputMode="url" autoComplete="url" spellCheck={false} />
                <button className="pb-btn pb-btn-primary">
                  {t("Mulai", "Start")} <ArrowRight size={15} />
                </button>
              </form>
              <div className="pb-ap-atau">
                <span>{t("atau", "or")}</span>
              </div>
              {unggah}
              <button type="button" className="pb-ap-tautan" onClick={() => setTahap("tanya")}>
                {t("Tidak punya CV? Jawab pertanyaan singkat", "No CV? Answer a few quick questions")}
              </button>
            </>
          )}
          {galat && <p className="pb-ap-galat">{galat}</p>}
        </div>

        <ul className="pb-ap-cara">
          <li>
            <b>1</b>
            <span>{t("CV-mu dibaca di perangkatmu untuk mengenali keahlian dan pengalaman", "Your CV is read on your device to identify skills and experience")}</span>
          </li>
          <li>
            <b>2</b>
            <span>{t("Workly memindai loker dari situs karier, BUMN, LinkedIn, dan Indeed, lalu memeringkatnya", "Workly scans jobs from career sites, state firms, LinkedIn, and Indeed, then ranks them")}</span>
          </li>
          <li>
            <b>3</b>
            <span>{t("Untuk loker teratas, AI menulis email singkat yang siap kamu kirim ke perekrut", "For the top jobs, AI writes a short email ready to send to the recruiter")}</span>
          </li>
        </ul>
        <p className="pb-ap-kecil">
          {t(
            `Gratis tanpa akun: analisis CV dan ${TERLIHAT_GRATIS} loker teratas. Semua hasil dan email lamaran terbuka dengan paket: Starter ${lamaAkses("coba")}, Pro ${lamaAkses("aktif")}, Max ${lamaAkses("serius")}.`,
            `Free, no account needed: CV analysis and the top ${TERLIHAT_GRATIS} jobs. All results and recruiter emails unlock with a plan: Starter ${lamaAkses("coba")}, Pro ${lamaAkses("aktif")}, Max ${lamaAkses("serius")}.`,
          )}
        </p>
      </div>
    );
  }

  return (
    <PublicLayout aktif="/mulai">
      {siap ? isi : (
        <div className="pb-wrap pb-ap-wrap">
          <Loader2 size={18} className="pb-po-putar" />
        </div>
      )}
    </PublicLayout>
  );
}
