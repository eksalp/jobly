/**
 * Penyusun blok materi SKD. Melanjutkan blok Kelas Dasar (src/data/kelas/_blok.js)
 * dan menambah blok khusus materi CPNS.
 *
 *  H(judul)                         subjudul; masuk daftar isi halaman tema
 *  P(teks)                          paragraf
 *  POIN(judul, [butir])             daftar berpoin
 *  ISTILAH([[istilah, arti], …])    kamus istilah
 *  KOTAK(gaya, judul, teks)         gaya: "tips" | "awas" | "fakta"
 *  LANGKAH([[judul, isi], …])       langkah bernomor
 *  TABEL(judul, [kolom], [[sel]])   tabel ringkas
 *  RUMUS(judul, [[rumus, ket]])     kartu rumus / pola
 *  FIG(judul, [gambar], ket)        gambar figural (lihat components/cpns/Figur.jsx)
 *  K(soal, benar, [salah], alasan, gambar?)  soal latihan pilihan ganda, o[0] kunci
 *
 * Semua materi dan soal ditulis sendiri oleh Workly berdasarkan kisi-kisi
 * SKD dalam Keputusan Menteri PANRB Nomor 321 Tahun 2024.
 */
export { P, POIN, ISTILAH, KOTAK, LANGKAH } from "../../kelas/_blok.js";

export const H = (judul) => ({ t: "h", judul });
export const TABEL = (judul, kolom, baris) => ({ t: "tabel", judul, kolom, baris });
export const RUMUS = (judul, items) => ({ t: "rumus", judul, items });
export const FIG = (judul, gambar, ket) => ({ t: "fig", judul, gambar, ket });
export const K = (q, benar, salah, e, gambar) => ({ q, o: [benar, ...salah], e, ...(gambar ? { gambar } : {}) });
