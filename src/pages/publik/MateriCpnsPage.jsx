import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft, ArrowRight, BookOpen, Check, ChevronRight, Clock, Landmark, ListChecks, Loader2, RotateCcw, X,
  Brain, Scale, Users, Sigma, CircleCheckBig,
} from "lucide-react";
import { PublicLayout } from "../../components/publik/PublicLayout";
import { Figur, GambarSoal } from "../../components/cpns/Figur";
import { Blok } from "./KelasPage";
import { tautan } from "../../utils/navigasi";
import { t, bahasa } from "../../i18n.js";

/* ------------------------------------------------------------ data & progres */

const NAMA_SUB = {
  TWK: { nama: "Tes Wawasan Kebangsaan", ikon: Scale, ket: "Pancasila, UUD 1945, sejarah, integritas, bela negara, dan bahasa Indonesia" },
  TIU: { nama: "Tes Intelegensia Umum", ikon: Brain, ket: "Berhitung, verbal, logika, figural, dan analisis data" },
  TKP: { nama: "Tes Karakteristik Pribadi", ikon: Users, ket: "Sikap kerja ASN dalam enam aspek yang dinilai" },
};

let cacheMateri = null;
async function muatMateri() {
  if (cacheMateri) return cacheMateri;
  const [twk, tiu, tkp] = await Promise.all([
    import("../../data/cpns/materi/twk.js"),
    import("../../data/cpns/materi/tiu.js"),
    import("../../data/cpns/materi/tkp.js"),
  ]);
  const susun = (sub, daftar) => daftar.default.map((m, i) => ({ ...m, sub, no: i + 1, jumlahSub: daftar.default.length }));
  const semua = [...susun("TWK", twk), ...susun("TIU", tiu), ...susun("TKP", tkp)];
  cacheMateri = semua;
  return semua;
}

const KUNCI = "workly:cpns-materi";
function bacaProgres() {
  try {
    return JSON.parse(localStorage.getItem(KUNCI)) || { kuis: {} };
  } catch {
    return { kuis: {} };
  }
}
function simpanProgres(d) {
  try {
    localStorage.setItem(KUNCI, JSON.stringify(d));
  } catch {
    /* penyimpanan penuh atau diblokir: progres hanya bertahan selama halaman terbuka */
  }
}
const selesaiTema = (m, prog) => {
  const j = prog.kuis[m.slug] || {};
  return m.kuis.length > 0 && m.kuis.every((_, i) => j[i] != null);
};
const benarTema = (m, prog) => {
  const j = prog.kuis[m.slug] || {};
  return m.kuis.filter((_, i) => j[i] === 0).length;
};

/* Urutan pilihan diacak tetap per soal supaya kunci tidak selalu di atas */
function urutan(kunci, n) {
  let h = 2166136261;
  for (let i = 0; i < kunci.length; i++) h = Math.imul(h ^ kunci.charCodeAt(i), 16777619);
  const idx = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0;
    const j = h % (i + 1);
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return idx;
}

const slugJudul = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/* ------------------------------------------------------------ blok tambahan */

function BlokMateri({ b }) {
  switch (b.t) {
    case "h":
      return <h2 id={`bag-${slugJudul(b.judul)}`} className="cp-h">{b.judul}</h2>;
    case "tabel":
      return (
        <figure className="cp-tabel-fig">
          {b.judul && <figcaption>{b.judul}</figcaption>}
          <div className="cp-tabel-wrap">
            <table className="cp-tabel">
              <thead>
                <tr>{b.kolom.map((k) => <th key={k}>{k}</th>)}</tr>
              </thead>
              <tbody>
                {b.baris.map((r, i) => (
                  <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
        </figure>
      );
    case "rumus":
      return (
        <div className="cp-rumus">
          <h3>
            <Sigma size={16} /> {b.judul}
          </h3>
          <dl>
            {b.items.map(([r, ket]) => (
              <div key={r}>
                <dt>{r}</dt>
                <dd>{ket}</dd>
              </div>
            ))}
          </dl>
        </div>
      );
    case "fig":
      return (
        <figure className="cp-fig-blok">
          <figcaption>{b.judul}</figcaption>
          <GambarSoal gambar={b.gambar} />
          {b.ket && <p>{b.ket}</p>}
        </figure>
      );
    default:
      return <Blok b={b} kunciLatihan="" latihan={{}} setLatihan={() => {}} />;
  }
}

/* ------------------------------------------------------------ latihan soal */

const Opsi = ({ o }) => (o && typeof o === "object" && o.fig ? <Figur bentuk={o.fig} ukuran={64} /> : <span>{o}</span>);

function Latihan({ m, jawab, pilih, ulang }) {
  const benar = m.kuis.filter((_, i) => jawab[i] === 0).length;
  const lengkap = m.kuis.every((_, i) => jawab[i] != null);
  return (
    <section className="kl-kuis cp-latihan" id="latihan" aria-label="Latihan soal">
      <h2>
        <ListChecks size={20} /> Latihan soal {m.judul}
      </h2>
      <p className="cp-latihan-ket">
        {m.sub === "TKP"
          ? "Pilih sikap yang paling tepat. Pembahasan menjelaskan pilihan bernilai 5 dan alasan pilihan lain lebih rendah."
          : "Pilih satu jawaban. Pembahasan langsung muncul setelah kamu memilih."}
      </p>
      {m.kuis.map((s, i) => {
        const ur = urutan(`${m.slug}:${i}`, s.o.length);
        const dipilih = jawab[i];
        const adaGambar = s.o.some((o) => o && typeof o === "object" && o.fig);
        return (
          <div key={i} className="kl-soal">
            <p className="kl-soal-q">
              <span>{i + 1}</span>
              {s.q}
            </p>
            {s.gambar && <GambarSoal gambar={s.gambar} />}
            <div className={`kl-opsi ${adaGambar ? "cp-opsi-gambar" : ""}`}>
              {ur.map((oi, urut) => {
                const status = dipilih == null ? "" : oi === 0 ? "benar" : oi === dipilih ? "salah" : "redup";
                return (
                  <button
                    key={oi}
                    type="button"
                    className={`kl-opsi-btn ${status}`}
                    disabled={dipilih != null}
                    onClick={() => pilih(i, oi)}
                  >
                    <b className="cp-huruf">{"ABCDE"[urut]}</b>
                    {status === "benar" && <Check size={15} />}
                    {status === "salah" && <X size={15} />}
                    <Opsi o={s.o[oi]} />
                  </button>
                );
              })}
            </div>
            {dipilih != null && (
              <p className={`kl-pembahasan ${dipilih === 0 ? "ok" : "no"}`}>
                <b>{dipilih === 0 ? (m.sub === "TKP" ? "Nilai tertinggi." : "Tepat.") : m.sub === "TKP" ? "Belum yang tertinggi." : "Belum tepat."}</b> {s.e}
              </p>
            )}
          </div>
        );
      })}
      {lengkap && (
        <div className="kl-skor">
          <span>
            Skor latihan: <b>{benar}</b> dari {m.kuis.length}
          </span>
          <button type="button" className="kl-btn garis kecil" onClick={ulang}>
            <RotateCcw size={14} /> Ulangi latihan
          </button>
        </div>
      )}
    </section>
  );
}

/* ------------------------------------------------------------ halaman */

function Crumb({ m }) {
  return (
    <nav className="pb-crumb" aria-label={t("Lokasi halaman", "Breadcrumb")}>
      <a {...tautan("/")}>{t("Beranda", "Home")}</a>
      <ChevronRight size={14} />
      <a {...tautan("/cpns")}>{t("Persiapan CPNS", "CPNS preparation")}</a>
      <ChevronRight size={14} />
      {m ? <a {...tautan("/cpns/materi")}>Materi SKD</a> : <span>Materi SKD</span>}
    </nav>
  );
}

function Daftar({ semua, prog }) {
  const totalSoal = semua.reduce((n, m) => n + m.kuis.length, 0);
  const selesai = semua.filter((m) => selesaiTema(m, prog)).length;
  const persen = Math.round((selesai / semua.length) * 100);
  return (
    <>
      <div className="pb-wrap pb-pagehead">
        <Crumb />
        <span className="pb-label">
          <Landmark size={14} /> Materi SKD · Gratis
        </span>
        <h1>Materi SKD CPNS lengkap: TWK, TIU, dan TKP</h1>
        <p>
          {semua.length} tema sesuai kisi-kisi Kepmen PANRB Nomor 321 Tahun 2024. Setiap tema berisi ringkasan materi, tabel dan rumus penting,
          jebakan yang sering muncul, dan latihan soal dengan pembahasan.
        </p>
        <div className="kl-meta">
          <span>
            <BookOpen size={15} /> {semua.length} tema
          </span>
          <span>
            <ListChecks size={15} /> {totalSoal} soal latihan
          </span>
          <span className="kl-meta-progres">
            <span className="kl-bar">
              <i style={{ width: `${persen}%` }} />
            </span>
            {selesai} dari {semua.length} tema selesai
          </span>
        </div>
        {bahasa() === "en" && <p className="kl-catatan-en">This material is available in Indonesian only.</p>}
      </div>

      <div className="pb-wrap cp-daftar">
        {["TWK", "TIU", "TKP"].map((sub) => {
          const Ik = NAMA_SUB[sub].ikon;
          const tema = semua.filter((m) => m.sub === sub);
          return (
            <section key={sub} className="cp-daftar-sub" aria-labelledby={`sub-${sub}`}>
              <header>
                <span className="cp-daftar-ikon">
                  <Ik size={20} />
                </span>
                <div>
                  <h2 id={`sub-${sub}`}>
                    {sub} <small>{NAMA_SUB[sub].nama}</small>
                  </h2>
                  <p>{NAMA_SUB[sub].ket}</p>
                </div>
              </header>
              <div className="cp-daftar-grid">
                {tema.map((m) => {
                  const ok = selesaiTema(m, prog);
                  return (
                    <a key={m.slug} className={`pb-panel cp-kartu ${ok ? "ok" : ""}`} {...tautan(`/cpns/materi/${m.slug}`)}>
                      <span className="cp-kartu-no">{ok ? <Check size={14} /> : m.no}</span>
                      <b>{m.judul}</b>
                      <p>{m.ringkas}</p>
                      <small>
                        <Clock size={13} /> {m.menit} menit · {m.kuis.length} soal
                        {ok && <em> · {benarTema(m, prog)}/{m.kuis.length} benar</em>}
                      </small>
                    </a>
                  );
                })}
              </div>
            </section>
          );
        })}

        <div className="pb-panel cp-ajak">
          <CircleCheckBig size={22} />
          <div>
            <b>Sudah belajar? Uji dirimu dengan tryout SKD</b>
            <p>110 soal dalam 100 menit, dinilai seperti CAT BKN lengkap dengan ambang batas tiap subtes.</p>
          </div>
          <a className="pb-btn pb-btn-primary" {...tautan("/dashboard/cpns")}>
            Mulai tryout <ArrowRight size={15} />
          </a>
        </div>
        <p className="cp-sumber">
          Materi dan soal latihan disusun dan ditulis oleh tim Workly berdasarkan kisi-kisi SKD dalam Kepmen PANRB Nomor 321 Tahun 2024 dan
          peraturan perundang-undangan yang berlaku. Selalu cek pengumuman resmi BKN dan instansi tujuan.
        </p>
      </div>
    </>
  );
}

function Tema({ m, semua, prog, ubah }) {
  const idx = semua.findIndex((x) => x.slug === m.slug);
  const seb = semua[idx - 1];
  const ber = semua[idx + 1];
  const bagian = m.isi.filter((b) => b.t === "h");
  const ok = selesaiTema(m, prog);
  const [aktif, setAktif] = useState(bagian[0] ? slugJudul(bagian[0].judul) : "");

  // Sorot subjudul yang sedang dibaca di daftar isi (berdasarkan posisi gulir,
  // supaya tetap benar saat pembaca melompat jauh lewat daftar isi)
  useEffect(() => {
    const id = [...bagian.map((b) => `bag-${slugJudul(b.judul)}`), "latihan"];
    let antre = 0;
    const cek = () => {
      antre = 0;
      const batas = window.innerHeight * 0.35;
      let kini = id[0];
      for (const x of id) {
        const el = document.getElementById(x);
        if (el && el.getBoundingClientRect().top <= batas) kini = x;
      }
      setAktif(kini === "latihan" ? "latihan" : kini.slice(4));
    };
    const saatGulir = () => {
      if (!antre) antre = requestAnimationFrame(cek);
    };
    cek();
    window.addEventListener("scroll", saatGulir, { passive: true });
    return () => {
      window.removeEventListener("scroll", saatGulir);
      if (antre) cancelAnimationFrame(antre);
    };
  }, [m.slug]); // eslint-disable-line react-hooks/exhaustive-deps

  // Di layar kecil daftar isi menjadi baris geser; pastikan item aktif terlihat
  useEffect(() => {
    const nav = document.querySelector(".cp-side");
    const el = nav?.querySelector(".kl-side-item.aktif");
    if (nav && el && nav.scrollWidth > nav.clientWidth) {
      nav.scrollTo({ left: el.offsetLeft - (nav.clientWidth - el.offsetWidth) / 2, behavior: "smooth" });
    }
  }, [aktif]);

  const lompat = (id) => (e) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <div className="pb-wrap pb-pagehead">
        <Crumb m={m} />
        <span className="pb-label">
          {m.sub} · Tema {m.no} dari {m.jumlahSub}
        </span>
        <h1>{m.judul}</h1>
        <p>{m.ringkas}</p>
        <div className="kl-meta">
          <span>
            <Clock size={15} /> {m.menit} menit
          </span>
          <span>
            <BookOpen size={15} /> {bagian.length} subbab
          </span>
          <span>
            <ListChecks size={15} /> {m.kuis.length} soal latihan
          </span>
          {ok && (
            <span className="cp-meta-ok">
              <Check size={15} /> {benarTema(m, prog)}/{m.kuis.length} benar
            </span>
          )}
        </div>
      </div>

      <div className="pb-wrap kl-wrap cp-wrap">
        <nav className="kl-side cp-side" aria-label="Daftar isi tema">
          <span className="cp-side-judul">Di halaman ini</span>
          {bagian.map((b, i) => {
            const id = slugJudul(b.judul);
            return (
              <a key={id} href={`#bag-${id}`} onClick={lompat(`bag-${id}`)} className={`kl-side-item ${aktif === id ? "aktif" : ""}`}>
                <span className="kl-side-no">{i + 1}</span>
                <span>{b.judul}</span>
              </a>
            );
          })}
          <a href="#latihan" onClick={lompat("latihan")} className={`kl-side-item ${ok ? "ok" : ""} ${aktif === "latihan" ? "aktif" : ""}`}>
            <span className="kl-side-no">{ok ? <Check size={14} /> : <ListChecks size={14} />}</span>
            <span>
              Latihan soal
              <small>{m.kuis.length} soal</small>
            </span>
          </a>
        </nav>

        <article className="kl-isi cp-isi">
          <div className="kl-blok">
            {m.isi.map((b, i) => (
              <BlokMateri key={`${m.slug}-${i}`} b={b} />
            ))}
          </div>

          <Latihan
            m={m}
            jawab={prog.kuis[m.slug] || {}}
            pilih={(i, oi) => ubah((d) => ({ ...d, kuis: { ...d.kuis, [m.slug]: { ...(d.kuis[m.slug] || {}), [i]: oi } } }))}
            ulang={() =>
              ubah((d) => {
                const k = { ...d.kuis };
                delete k[m.slug];
                return { ...d, kuis: k };
              })
            }
          />

          <div className="cp-nav">
            {seb ? (
              <a className="cp-nav-btn" {...tautan(`/cpns/materi/${seb.slug}`)}>
                <ArrowLeft size={16} />
                <span>
                  <small>Sebelumnya · {seb.sub}</small>
                  {seb.judul}
                </span>
              </a>
            ) : (
              <a className="cp-nav-btn" {...tautan("/cpns/materi")}>
                <ArrowLeft size={16} />
                <span>
                  <small>Kembali</small>
                  Semua materi SKD
                </span>
              </a>
            )}
            {ber ? (
              <a className="cp-nav-btn kanan" {...tautan(`/cpns/materi/${ber.slug}`)}>
                <span>
                  <small>Berikutnya · {ber.sub}</small>
                  {ber.judul}
                </span>
                <ArrowRight size={16} />
              </a>
            ) : (
              <a className="cp-nav-btn kanan" {...tautan("/dashboard/cpns")}>
                <span>
                  <small>Semua tema selesai dibaca</small>
                  Lanjut ke tryout SKD
                </span>
                <ArrowRight size={16} />
              </a>
            )}
          </div>
        </article>
      </div>
    </>
  );
}

export function MateriCpnsPage({ slug }) {
  const [semua, setSemua] = useState(cacheMateri);
  const [gagal, setGagal] = useState(false);
  const [prog, setProg] = useState(bacaProgres);

  useEffect(() => {
    if (semua) return undefined;
    let batal = false;
    muatMateri()
      .then((d) => !batal && setSemua(d))
      .catch(() => !batal && setGagal(true));
    return () => {
      batal = true;
    };
  }, [semua]);

  const m = useMemo(() => (slug && semua ? semua.find((x) => x.slug === slug) : null), [slug, semua]);

  useEffect(() => {
    document.title = m ? `${m.judul} · Materi ${m.sub} SKD CPNS · Workly` : "Materi SKD CPNS lengkap: TWK, TIU, TKP · Workly";
    // Tautan seperti /cpns/materi#sub-TIU langsung menggulir ke bagiannya
    const hash = window.location.hash.slice(1);
    const el = hash && semua ? document.getElementById(hash) : null;
    if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
    else window.scrollTo(0, 0);
  }, [m, slug, semua]);

  const ubah = (fn) =>
    setProg((d) => {
      const baru = fn(d);
      simpanProgres(baru);
      return baru;
    });

  let isi;
  if (gagal) {
    isi = (
      <div className="pb-wrap pb-pagehead">
        <h1>Materi gagal dimuat</h1>
        <p>Periksa koneksi internet, lalu muat ulang halaman.</p>
      </div>
    );
  } else if (!semua) {
    isi = (
      <div className="pb-wrap kl-muat">
        <Loader2 size={22} className="pb-po-putar" />
      </div>
    );
  } else if (slug && !m) {
    isi = (
      <div className="pb-wrap pb-pagehead">
        <h1>Materi tidak ditemukan</h1>
        <p>
          <a className="pb-link" {...tautan("/cpns/materi")}>
            Lihat semua materi SKD <ArrowRight size={14} />
          </a>
        </p>
      </div>
    );
  } else if (m) {
    isi = <Tema key={m.slug} m={m} semua={semua} prog={prog} ubah={ubah} />;
  } else {
    isi = <Daftar semua={semua} prog={prog} />;
  }

  return <PublicLayout aktif="/cpns">{isi}</PublicLayout>;
}
