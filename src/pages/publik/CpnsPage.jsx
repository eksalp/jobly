import React, { useEffect, useMemo, useState } from "react";
import { ArrowRight, BookOpen, Check, ChevronDown, FileText, Landmark, ListChecks, Loader2, Search, ShieldCheck, Timer } from "lucide-react";
import { PublicLayout } from "../../components/publik/PublicLayout";
import { tautan } from "../../utils/navigasi";
import { SKD, AMBANG_KHUSUS } from "../../data/cpns/skd.js";
import { ALUR_CPNS, DOKUMEN_CPNS, KISI_SKD, KEBUTUHAN_2026, SUMBER_CPNS } from "../../data/cpns/info.js";
import { t } from "../../i18n.js";

const MAKS_HASIL = 30;
const normal = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

/** Pencarian materi pokok SKB per jabatan (data dimuat saat dibutuhkan). */
function CariSkb() {
  const [data, setData] = useState(null);
  const [galat, setGalat] = useState(false);
  const [q, setQ] = useState("");
  const [buka, setBuka] = useState(null);

  useEffect(() => {
    let batal = false;
    import("../../data/cpns/materiSkb.json")
      .then((m) => !batal && setData(m.default))
      .catch(() => !batal && setGalat(true));
    return () => {
      batal = true;
    };
  }, []);

  const hasil = useMemo(() => {
    if (!data) return [];
    const kata = normal(q).split(/\s+/).filter(Boolean);
    const cocok = kata.length ? data.filter(([nama]) => kata.every((k) => normal(nama).includes(k))) : data;
    return cocok.slice(0, MAKS_HASIL);
  }, [data, q]);
  const jumlahCocok = useMemo(() => {
    if (!data) return 0;
    const kata = normal(q).split(/\s+/).filter(Boolean);
    return kata.length ? data.filter(([nama]) => kata.every((k) => normal(nama).includes(k))).length : data.length;
  }, [data, q]);

  return (
    <div className="pb-cp-skb">
      <div className="pb-cp-cari">
        <Search size={17} />
        <input
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setBuka(null);
          }}
          placeholder={t("Cari jabatan, misalnya analis kebijakan, pranata komputer, guru…", "Search a position, e.g. policy analyst, computer officer, teacher…")}
          aria-label={t("Cari jabatan", "Search positions")}
        />
      </div>
      {galat ? (
        <p className="pb-cp-redup">{t("Data materi SKB gagal dimuat. Muat ulang halaman.", "Couldn't load SKB topics. Reload the page.")}</p>
      ) : !data ? (
        <p className="pb-cp-redup">
          <Loader2 size={15} className="pb-po-putar" /> {t("Memuat 460 jabatan…", "Loading 460 positions…")}
        </p>
      ) : (
        <>
          <p className="pb-cp-redup">
            {q
              ? t(`${jumlahCocok} jabatan cocok${jumlahCocok > MAKS_HASIL ? `, menampilkan ${MAKS_HASIL} pertama` : ""}`, `${jumlahCocok} matching positions${jumlahCocok > MAKS_HASIL ? `, showing the first ${MAKS_HASIL}` : ""}`)
              : t(`${data.length} jabatan. Ketik nama jabatan untuk mencari.`, `${data.length} positions. Type a position name to search.`)}
          </p>
          <div className="pb-cp-daftar">
            {hasil.map(([nama, materi]) => {
              const on = buka === nama;
              return (
                <div key={nama} className={`pb-cp-jab ${on ? "on" : ""}`}>
                  <button type="button" onClick={() => setBuka(on ? null : nama)} aria-expanded={on}>
                    <span>{nama}</span>
                    <ChevronDown size={16} />
                  </button>
                  {on && (
                    <div className="isi">
                      {materi.map(([k, items], i) => (
                        <div key={i}>
                          {k && <b>{k}</b>}
                          <ol>
                            {items.map((x, j) => (
                              <li key={j}>{x}</li>
                            ))}
                          </ol>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          {jumlahCocok === 0 && <p className="pb-cp-redup">{t("Jabatan tidak ditemukan. Coba kata kunci lain, misalnya hanya 'analis' atau 'pranata'.", "No positions found. Try another keyword.")}</p>}
        </>
      )}
      <p className="pb-cp-sumber">
        {t(
          "Sumber: Lampiran Surat Menteri PANRB B/5457/M.SM.01.00/2024 tentang Materi Pokok Soal SKB dengan CAT untuk seleksi CPNS TA 2024. Materi seleksi berikutnya bisa berbeda; cek pengumuman instansi tujuan.",
          "Source: Appendix to PANRB Minister's letter B/5457/M.SM.01.00/2024 on SKB CAT topics for the 2024 CPNS selection. Later rounds may differ; check your target agency's notice.",
        )}
      </p>
    </div>
  );
}

export function CpnsPage() {
  useEffect(() => {
    document.title = t("Persiapan CPNS: alur, SKD, SKB & tryout · Workly", "CPNS preparation: steps, SKD, SKB & tryouts · Workly");
    if (window.location.hash === "#skb") setTimeout(() => document.getElementById("skb")?.scrollIntoView({ behavior: "smooth" }), 300);
  }, []);

  return (
    <PublicLayout aktif="/cpns">
      <div className="pb-wrap pb-pagehead pb-cp-head">
        <span className="pb-label">
          <Landmark size={14} /> {t("Persiapan CPNS", "CPNS preparation")}
        </span>
        <h1>{t("Semua yang perlu kamu siapkan untuk lolos seleksi CPNS", "Everything you need to pass the CPNS selection")}</h1>
        <p>
          {t(
            "Alur pendaftaran SSCASN, dokumen, cara penilaian SKD dan ambang batasnya, materi SKB untuk 460 jabatan, sampai tryout SKD dengan 110 soal, 100 menit, dan penilaian seperti CAT BKN.",
            "SSCASN registration steps, documents, how SKD is scored and its pass marks, SKB topics for 460 positions, and SKD tryouts with 110 items, 100 minutes, and BKN-style scoring.",
          )}
        </p>
        <div className="pb-cp-aksi">
          <a className="pb-btn pb-btn-primary" {...tautan("/dashboard/cpns")}>
            <ListChecks size={16} /> {t("Mulai tryout SKD", "Start an SKD tryout")}
          </a>
          <a className="pb-btn pb-btn-outline" {...tautan("/cpns/materi")}>
            <BookOpen size={16} /> {t("Pelajari materi SKD", "Study SKD material")}
          </a>
          <a className="pb-btn pb-btn-outline" href="#skb">
            <Search size={16} /> {t("Cari materi SKB", "Find SKB topics")}
          </a>
        </div>
      </div>

      <div className="pb-wrap pb-cp">
        {/* ---------------------------------------------------- SKD */}
        <section className="pb-cp-bagian">
          <h2>{t("Seleksi Kompetensi Dasar (SKD)", "Basic Competency Test (SKD)")}</h2>
          <p className="pb-cp-intro">
            {t(
              `SKD terdiri atas ${SKD.jumlah.TWK + SKD.jumlah.TIU + SKD.jumlah.TKP} soal yang dikerjakan dalam ${SKD.menit} menit (130 menit bagi pelamar disabilitas sensorik netra). Nilai maksimal ${SKD.total}.`,
              `SKD has ${SKD.jumlah.TWK + SKD.jumlah.TIU + SKD.jumlah.TKP} items in ${SKD.menit} minutes (130 minutes for visually impaired applicants). Maximum score ${SKD.total}.`,
            )}
          </p>
          <div className="pb-cp-skd">
            {KISI_SKD.map((k) => (
              <div key={k.sub} className="pb-panel pb-cp-sub">
                <div className="atas">
                  <b>{k.sub}</b>
                  <span>{k.nama}</span>
                </div>
                <div className="angka">
                  <div>
                    <b>{k.soal}</b>
                    <small>{t("soal", "items")}</small>
                  </div>
                  <div>
                    <b>{SKD.maks[k.sub]}</b>
                    <small>{t("nilai maks.", "max score")}</small>
                  </div>
                  <div className="ambang">
                    <b>{SKD.ambang[k.sub]}</b>
                    <small>{t("ambang batas", "pass mark")}</small>
                  </div>
                </div>
                <small className="bobot">{k.bobot}</small>
                <ul>
                  {k.materi.map((m) => (
                    <li key={m}>
                      <Check size={13} /> {m}
                    </li>
                  ))}
                </ul>
                <a className="pb-link pb-cp-materi" {...tautan(`/cpns/materi#sub-${k.sub}`)}>
                  {t(`Pelajari materi ${k.sub}`, `Study ${k.sub} material`)} <ArrowRight size={14} />
                </a>
              </div>
            ))}
          </div>
          <div className="pb-panel pb-cp-khusus">
            <b>{t("Ambang batas kebutuhan khusus", "Special-category pass marks")}</b>
            <p>
              {t(
                "Ambang batas umum di atas berlaku untuk formasi umum dan putra/putri Kalimantan. Untuk kebutuhan khusus berikut, yang dihitung adalah nilai kumulatif dan nilai TIU:",
                "The pass marks above apply to general openings and the Kalimantan quota. For these special categories, the total score and TIU score are used instead:",
              )}
            </p>
            <ul>
              {AMBANG_KHUSUS.map((a) => (
                <li key={a.nama}>
                  <b>{a.nama}</b>
                  <span>{a.syarat}</span>
                </li>
              ))}
            </ul>
            <small>{t("Dasar: Keputusan Menteri PANRB Nomor 321 Tahun 2024.", "Basis: PANRB Ministerial Decree 321/2024.")}</small>
          </div>

          <div className="pb-panel pb-cp-tryout">
            <Timer size={22} />
            <div>
              <b>{t("Tryout SKD dengan penilaian seperti CAT BKN", "SKD tryouts scored like the BKN CAT")}</b>
              <span>
                {t(
                  "3 tryout lengkap (110 soal, 100 menit) dan latihan per subtes TWK, TIU, TKP. Hasilnya langsung menunjukkan nilai per subtes, status ambang batas, bobot setiap pilihan TKP, dan pembahasan setiap soal. Contoh soal bisa dicoba gratis.",
                  "3 full tryouts (110 items, 100 minutes) and practice sets for TWK, TIU, and TKP. Results show per-subtest scores, pass-mark status, TKP option weights, and explanations for every item. Sample questions are free.",
                )}
              </span>
            </div>
            <a className="pb-btn pb-btn-primary pb-btn-sm" {...tautan("/dashboard/cpns")}>
              {t("Buka tryout", "Open tryouts")} <ArrowRight size={14} />
            </a>
          </div>
        </section>

        {/* -------------------------------------------------- alur */}
        <section className="pb-cp-bagian">
          <h2>{t("Alur seleksi CPNS", "CPNS selection steps")}</h2>
          <ol className="pb-cp-alur">
            {ALUR_CPNS.map((a, i) => (
              <li key={a.judul}>
                <span className="no">{i + 1}</span>
                <div>
                  <b>{a.judul}</b>
                  <p>{a.isi}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ------------------------------------------------ dokumen */}
        <section className="pb-cp-bagian pb-cp-dua">
          <div className="pb-panel">
            <h3>
              <FileText size={18} /> {t("Dokumen yang perlu disiapkan", "Documents to prepare")}
            </h3>
            <ul className="pb-cp-centang">
              {DOKUMEN_CPNS.map((d) => (
                <li key={d}>
                  <Check size={14} /> {d}
                </li>
              ))}
            </ul>
            <small className="pb-cp-redup">{t("Ketentuan ukuran dan format berkas mengikuti pengumuman setiap instansi.", "File size and format rules follow each agency's announcement.")}</small>
          </div>
          <div className="pb-panel">
            <h3>
              <ShieldCheck size={18} /> {KEBUTUHAN_2026.judul}
            </h3>
            <ul className="pb-cp-centang">
              {KEBUTUHAN_2026.isi.map((d) => (
                <li key={d}>
                  <Check size={14} /> {d}
                </li>
              ))}
            </ul>
            <p className="pb-cp-peringatan">{KEBUTUHAN_2026.catatan}</p>
          </div>
        </section>

        {/* -------------------------------------------------- SKB */}
        <section className="pb-cp-bagian" id="skb">
          <h2>{t("Materi pokok SKB per jabatan", "SKB topics by position")}</h2>
          <p className="pb-cp-intro">
            {t(
              "SKB menilai kompetensi bidang sesuai jabatan yang dilamar. Cari jabatanmu untuk melihat materi pokok yang diujikan dengan CAT, lalu susun rencana belajar dari daftar itu.",
              "SKB tests the field competencies of the position you applied for. Find your position to see the CAT topics, then plan your study from that list.",
            )}
          </p>
          <CariSkb />
        </section>

        <section className="pb-cp-bagian">
          <h3 className="pb-cp-kecil">{t("Sumber resmi", "Official sources")}</h3>
          <ul className="pb-cp-tautan">
            {SUMBER_CPNS.map(([n, u]) => (
              <li key={n}>
                <a href={u} target="_blank" rel="noreferrer">
                  {n}
                </a>
              </li>
            ))}
          </ul>
          <p className="pb-cp-redup">
            {t(
              "Workly bukan bagian dari BKN atau KemenPANRB. Informasi di halaman ini dirangkum dari dokumen resmi dan bisa berubah di periode seleksi berikutnya.",
              "Workly isn't affiliated with BKN or the PANRB Ministry. This page summarises official documents, and details may change in later rounds.",
            )}
          </p>
        </section>
      </div>
    </PublicLayout>
  );
}
