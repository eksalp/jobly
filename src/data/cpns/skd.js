/**
 * Simulasi Seleksi Kompetensi Dasar (SKD) CPNS.
 *
 * Komposisi, bobot, dan nilai ambang batas mengikuti Keputusan Menteri
 * PANRB Nomor 321 Tahun 2024:
 *   - 110 soal dalam 100 menit: TWK 30, TIU 35, TKP 45
 *   - TWK & TIU: benar 5, salah/kosong 0. TKP: bobot 1–5, kosong 0
 *   - Nilai maksimal 550 (TWK 150, TIU 175, TKP 225)
 *   - Ambang batas umum: TWK 65, TIU 80, TKP 166
 *
 * Setiap soal hasil generator: { q, o, a, e, bagian, sub, w? }
 *   sub = "TWK" | "TIU" | "TKP"; w = bobot tiap pilihan (khusus TKP).
 */
import { t } from "../../i18n.js";
import { BANK_TWK_CPNS } from "./bankTwk.js";
import { BANK_TIU_VERBAL, soalTiuNumerik } from "./bankTiu.js";
import { BANK_TKP } from "./bankTkp.js";

export const SKD = {
  menit: 100,
  jumlah: { TWK: 30, TIU: 35, TKP: 45 },
  maks: { TWK: 150, TIU: 175, TKP: 225 },
  ambang: { TWK: 65, TIU: 80, TKP: 166 },
  total: 550,
};

export const NAMA_SUB = {
  TWK: t("Tes Wawasan Kebangsaan", "Civics & nationalism"),
  TIU: t("Tes Intelegensia Umum", "General intelligence"),
  TKP: t("Tes Karakteristik Pribadi", "Personal characteristics"),
};

/** Ambang batas kebutuhan khusus (Diktum KEEMPAT BELAS s.d. KEENAM BELAS). */
export const AMBANG_KHUSUS = [
  {
    nama: t("Lulusan terbaik berpredikat cumlaude & diaspora", "Cum laude graduates & diaspora"),
    syarat: t("Nilai kumulatif SKD minimal 311 dan nilai TIU minimal 85", "Total SKD score at least 311 and TIU at least 85"),
    total: 311,
    tiu: 85,
  },
  {
    nama: t("Penyandang disabilitas, putra/putri Papua, dan putra/putri daerah tertinggal", "Applicants with disabilities, from Papua, or from underdeveloped regions"),
    syarat: t("Nilai kumulatif SKD minimal 286 dan nilai TIU minimal 60", "Total SKD score at least 286 and TIU at least 60"),
    total: 286,
    tiu: 60,
  },
];

export const TIPS_SKD = [
  t("Kerjakan TKP lebih dulu bila kamu cepat di soal sikap: 45 soal TKP menyumbang 225 poin dan semua pilihan bernilai minimal 1, jadi jangan ada yang kosong.", "Consider doing TKP first if you're quick at judgement items: 45 items worth 225 points, and every option scores at least 1, so never leave one blank."),
  t("Nilai TWK dan TIU tidak dikurangi bila salah. Isi semua soal, termasuk yang ragu.", "Wrong TWK and TIU answers aren't penalised. Answer everything, including guesses."),
  t("Ambang batas dihitung per subtes. Total tinggi tetap tidak lulus bila salah satu subtes di bawah ambang.", "Pass marks apply per subtest. A high total still fails if one subtest is below its threshold."),
  t("Di TIU, lewati dulu soal hitungan panjang dan kembali di akhir. Satu soal tetap bernilai 5, mudah atau sulit.", "In TIU, skip long calculations and come back later. Every item is worth 5, easy or hard."),
  t("Di TKP, pilih respons yang menyelesaikan masalah sesuai aturan sambil menjaga pelayanan, kerja sama, dan integritas, bukan sekadar yang paling aman.", "In TKP, pick the response that solves the problem within the rules while keeping service, teamwork, and integrity, not just the safest one."),
];

/** Ambil n soal dari bank; o[0] = kunci, pilihan diacak. */
function dariBank(acak, bank, n, sub) {
  return acak.kocok(bank).slice(0, n).map((x) => {
    const urut = acak.kocok(x.o.map((_, i) => i));
    return { q: x.q, o: urut.map((i) => x.o[i]), a: urut.indexOf(0), e: x.e, bagian: `${sub} · ${x.b}`, sub };
  });
}

/** Ambil soal merata per aspek (b), lalu diacak urutannya. */
function merata(acak, bank, n, sub, ambil = dariBank) {
  const aspek = [...new Set(bank.map((x) => x.b))];
  const per = Math.floor(n / aspek.length);
  let sisa = n - per * aspek.length;
  const hasil = [];
  acak.kocok(aspek).forEach((b) => {
    const k = per + (sisa-- > 0 ? 1 : 0);
    hasil.push(...ambil(acak, bank.filter((x) => x.b === b), k, sub));
  });
  return acak.kocok(hasil);
}

/** TKP: setiap pilihan berbobot (o[0]=5 … o[4]=1), urutan diacak. */
function dariBankTkp(acak, bank, n, sub) {
  return acak.kocok(bank).slice(0, n).map((x) => {
    const urut = acak.kocok(x.o.map((_, i) => i));
    return { q: x.q, o: urut.map((i) => x.o[i]), w: urut.map((i) => 5 - i), a: urut.indexOf(0), e: x.e, bagian: `${sub} · ${x.b}`, sub };
  });
}

export const soalTwkCpns = (acak, n = SKD.jumlah.TWK) => merata(acak, BANK_TWK_CPNS, n, "TWK");
export const soalTkpCpns = (acak, n = SKD.jumlah.TKP) => merata(acak, BANK_TKP, n, "TKP", dariBankTkp);

/** TIU 35 soal: verbal 12, numerik 15, figural 8 (urutan per kelompok, seperti CAT). */
export function soalTiuCpns(acak, { soalCfit, susunPilihan }, n = SKD.jumlah.TIU) {
  const skala = n / SKD.jumlah.TIU;
  const v = Math.max(1, Math.round(4 * skala));
  const verbal = merata(acak, BANK_TIU_VERBAL, v * 3, "TIU");
  const numerik = soalTiuNumerik(acak, {
    berhitung: Math.max(1, Math.round(4 * skala)),
    deret: Math.max(1, Math.round(4 * skala)),
    kuantitatif: Math.max(1, Math.round(3 * skala)),
    cerita: Math.max(1, Math.round(4 * skala)),
  }).map((s) => ({ ...s, bagian: `TIU · ${s.bagian}`, sub: "TIU" }));
  const namaFig = { Seri: "Serial", Klasifikasi: "Ketidaksamaan", Matriks: "Analogi gambar" };
  const figural = soalCfit(acak, susunPilihan, {
    seri: Math.max(1, Math.round(3 * skala)),
    klasifikasi: Math.max(1, Math.round(2 * skala)),
    matriks: Math.max(1, Math.round(3 * skala)),
  }).map((s) => ({ ...s, bagian: `TIU · ${namaFig[s.bagian] || s.bagian}`, sub: "TIU" }));
  return [...verbal, ...numerik, ...figural].slice(0, n);
}

/** Soal untuk jenis tes CPNS. */
export function buatSoalCpns(jenis, acak, alat) {
  if (jenis === "twkcpns") return soalTwkCpns(acak);
  if (jenis === "tiucpns") return soalTiuCpns(acak, alat);
  if (jenis === "tkpcpns") return soalTkpCpns(acak);
  if (/^skd\d$/.test(jenis)) return [...soalTwkCpns(acak), ...soalTiuCpns(acak, alat), ...soalTkpCpns(acak)];
  return [];
}

/** Contoh gratis: dua soal pertama dari setiap subtes. */
export function contohCpns(daftar) {
  const per = {};
  return daftar.filter((s) => {
    per[s.sub] = (per[s.sub] || 0) + 1;
    return per[s.sub] <= 2;
  });
}

/** Poin satu soal sesuai bobot resmi. */
export const poinSoal = (s, j) => (j == null ? 0 : s.w ? s.w[j] ?? 0 : j === s.a ? 5 : 0);

/**
 * Nilai SKD: per subtes (nilai, maksimal, ambang, lulus), total, dan
 * rincian per aspek. `perBagian` untuk TKP berisi poin, bukan jumlah benar.
 */
export function nilaiSkd(soal, jawaban) {
  const sub = {};
  const perBagian = {};
  let benar = 0;
  soal.forEach((s, i) => {
    const j = jawaban[i];
    const p = poinSoal(s, j);
    const x = (sub[s.sub] = sub[s.sub] || { nilai: 0, maks: 0, benar: 0, jumlah: 0, kosong: 0 });
    x.nilai += p;
    x.maks += 5;
    x.jumlah++;
    if (j == null) x.kosong++;
    if (p === 5) {
      x.benar++;
      benar++;
    }
    const b = (perBagian[s.bagian] = perBagian[s.bagian] || { benar: 0, total: 0 });
    if (s.w) {
      b.benar += p;
      b.total += 5;
    } else {
      b.total++;
      if (p === 5) b.benar++;
    }
  });
  let total = 0;
  let maks = 0;
  let lulus = true;
  Object.entries(sub).forEach(([k, x]) => {
    // Ambang disesuaikan bila jumlah soal subtes berbeda dari SKD penuh
    x.ambang = Math.ceil((SKD.ambang[k] * x.maks) / SKD.maks[k]);
    x.lulus = x.nilai >= x.ambang;
    if (!x.lulus) lulus = false;
    total += x.nilai;
    maks += x.maks;
  });
  const lengkap = ["TWK", "TIU", "TKP"].every((k) => sub[k]?.jumlah === SKD.jumlah[k]);
  const khusus = lengkap ? AMBANG_KHUSUS.map((a) => ({ nama: a.nama, lulus: total >= a.total && sub.TIU.nilai >= a.tiu })) : [];
  return {
    benar,
    total: soal.length,
    skor: maks ? Math.round((total / maks) * 100) : 0,
    perBagian,
    skd: { sub, total, maks, lulus, lengkap, khusus },
  };
}
