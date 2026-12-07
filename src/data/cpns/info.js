/**
 * Informasi seleksi CPNS untuk halaman /cpns.
 *
 * Sumber: Kepmen PANRB Nomor 321 Tahun 2024 (nilai ambang batas SKD),
 * Buku Petunjuk Pendaftaran Seleksi CASN 2024 (BKN), Surat Menteri PANRB
 * B/5457/M.SM.01.00/2024 (materi pokok SKB), dan Surat Menteri PANRB
 * B/1553/M.SM.01.00/2026 (kebutuhan ASN tahun anggaran 2026).
 */
import { t } from "../../i18n.js";

export const ALUR_CPNS = [
  {
    judul: t("Buat akun SSCASN", "Create an SSCASN account"),
    isi: t("Daftar di sscasn.bkn.go.id memakai NIK dan nomor KK, unggah foto KTP dan swafoto, lalu cetak Kartu Informasi Akun.", "Register at sscasn.bkn.go.id with your NIK and family card number, upload your ID photo and a selfie, then print your account card."),
  },
  {
    judul: t("Lengkapi biodata & pilih formasi", "Fill in your details & choose a position"),
    isi: t("Masuk ke akun, isi biodata, pilih jenis seleksi (CPNS), lalu pilih satu jabatan di satu instansi sesuai pendidikan dan program studi.", "Sign in, complete your details, choose the CPNS track, then pick one position at one agency that matches your education."),
  },
  {
    judul: t("Unggah dokumen & akhiri pendaftaran", "Upload documents & submit"),
    isi: t("Unggah dokumen sesuai syarat instansi, periksa resume pendaftaran, lalu akhiri pendaftaran dan cetak kartu pendaftaran. Setelah diakhiri, data tidak bisa diubah.", "Upload the documents the agency requires, check your summary, then submit and print your registration card. Data can't be changed after submitting."),
  },
  {
    judul: t("Seleksi administrasi & masa sanggah", "Document check & appeal period"),
    isi: t("Instansi memeriksa dokumen. Bila dinyatakan tidak memenuhi syarat, kamu bisa mengajukan sanggah satu kali dalam masa sanggah.", "The agency checks your documents. If you're rejected, you can file one appeal during the appeal period."),
  },
  {
    judul: t("Cetak kartu ujian", "Print your test card"),
    isi: t("Peserta yang lulus administrasi mencetak kartu ujian di akun SSCASN dan memilih atau menerima jadwal serta lokasi tes.", "Applicants who pass the document check print their test card from SSCASN and get their test schedule and venue."),
  },
  {
    judul: t("Seleksi Kompetensi Dasar (SKD)", "Basic Competency Test (SKD)"),
    isi: t("Tes berbasis komputer (CAT BKN): 110 soal TWK, TIU, dan TKP dalam 100 menit. Nilai langsung terlihat setelah tes. Peserta harus melewati ambang batas setiap subtes.", "A computer-based test (BKN CAT): 110 TWK, TIU, and TKP items in 100 minutes. You see your score right after. You must pass every subtest's threshold."),
  },
  {
    judul: t("Seleksi Kompetensi Bidang (SKB)", "Field Competency Test (SKB)"),
    isi: t("Peserta dengan peringkat terbaik dari yang lulus ambang batas SKD, umumnya maksimal tiga kali jumlah formasi, mengikuti SKB sesuai jabatan. Bentuknya CAT, dan beberapa instansi menambah wawancara, tes praktik, atau tes fisik.", "Top-ranked applicants who passed SKD, usually up to three times the number of openings, take the SKB for their position. It's a CAT, and some agencies add interviews, practical tests, or physical tests."),
  },
  {
    judul: t("Integrasi nilai & pengumuman akhir", "Final score & announcement"),
    isi: t("Nilai akhir menggabungkan SKD dan SKB (pada seleksi sebelumnya umumnya SKD 40% dan SKB 60%). Peserta dengan nilai tertinggi sesuai jumlah formasi dinyatakan lulus, lalu mengisi DRH untuk penetapan NIP.", "The final score combines SKD and SKB (in past rounds usually 40% SKD and 60% SKB). The highest scorers for each opening pass, then complete their personal data form for NIP assignment."),
  },
];

export const DOKUMEN_CPNS = [
  t("Kartu Keluarga", "Family card (KK)"),
  t("KTP, atau surat keterangan dari Dinas Kependudukan dan Catatan Sipil", "ID card (KTP), or a letter from the civil registry office"),
  t("Ijazah asli yang dipindai", "Scanned original diploma"),
  t("Transkrip nilai", "Academic transcript"),
  t("Pas foto berlatar sesuai ketentuan instansi", "Passport photo with the background the agency specifies"),
  t("Swafoto (selfie) untuk verifikasi akun", "Selfie for account verification"),
  t("Dokumen lain sesuai jenis formasi dan instansi, misalnya surat lamaran, surat pernyataan, sertifikat TOEFL, atau STR untuk tenaga kesehatan", "Other documents for your track and agency, such as an application letter, signed statements, TOEFL certificate, or health worker registration (STR)"),
];

export const KISI_SKD = [
  {
    sub: "TWK",
    nama: t("Tes Wawasan Kebangsaan", "Civics & nationalism"),
    soal: 30,
    bobot: t("Benar 5, salah atau kosong 0", "Correct 5, wrong or blank 0"),
    materi: [
      t("Nasionalisme: mewujudkan kepentingan nasional dengan tetap mempertahankan identitas nasional", "Nationalism: pursuing national interests while keeping national identity"),
      t("Integritas: kejujuran, ketangguhan, komitmen, dan konsistensi", "Integrity: honesty, resilience, commitment, and consistency"),
      t("Bela negara: berperan aktif mempertahankan eksistensi bangsa dan negara", "National defence: actively defending the nation's existence"),
      t("Pilar negara: Pancasila, UUD NRI 1945, NKRI, dan Bhinneka Tunggal Ika", "State pillars: Pancasila, the 1945 Constitution, the unitary state, and Unity in Diversity"),
      t("Bahasa negara: bahasa Indonesia sebagai bahasa persatuan", "National language: Indonesian as the language of unity"),
    ],
  },
  {
    sub: "TIU",
    nama: t("Tes Intelegensia Umum", "General intelligence"),
    soal: 35,
    bobot: t("Benar 5, salah atau kosong 0", "Correct 5, wrong or blank 0"),
    materi: [
      t("Verbal: analogi, silogisme, dan analitis", "Verbal: analogies, syllogisms, and analytical reasoning"),
      t("Numerik: berhitung, deret angka, perbandingan kuantitatif, dan soal cerita", "Numerical: arithmetic, number series, quantitative comparison, and word problems"),
      t("Figural: analogi gambar, ketidaksamaan, dan serial", "Figural: picture analogies, odd-one-out, and series"),
    ],
  },
  {
    sub: "TKP",
    nama: t("Tes Karakteristik Pribadi", "Personal characteristics"),
    soal: 45,
    bobot: t("Setiap pilihan bernilai 1 sampai 5, kosong 0", "Each option scores 1 to 5, blank 0"),
    materi: [
      t("Pelayanan publik", "Public service"),
      t("Jejaring kerja", "Working relationships"),
      t("Sosial budaya", "Social & cultural adaptability"),
      t("Teknologi informasi dan komunikasi", "Information & communication technology"),
      t("Profesionalisme", "Professionalism"),
      t("Anti radikalisme", "Anti-radicalism"),
    ],
  },
];

export const KEBUTUHAN_2026 = {
  judul: t("Kebutuhan ASN tahun anggaran 2026", "2026 civil-service hiring needs"),
  isi: [
    t("Menteri PANRB meminta instansi pemerintah mengusulkan kebutuhan jumlah dan jenis jabatan ASN 2026 melalui formasi.menpan.go.id paling lambat 31 Maret 2026 (surat B/1553/M.SM.01.00/2026, 12 Maret 2026).", "The PANRB Minister asked agencies to submit their 2026 civil-service needs via formasi.menpan.go.id by 31 March 2026 (letter B/1553/M.SM.01.00/2026, 12 March 2026)."),
    t("Usulan memakai prinsip zero growth, kecuali untuk ASN bidang pelayanan dasar pendidikan dan kesehatan, serta mendukung program prioritas nasional.", "Proposals follow a zero-growth principle, except for basic education and health services, and should support national priority programmes."),
    t("Instansi yang tidak mengusulkan sampai batas waktu dinyatakan tidak melaksanakan pengadaan ASN 2026.", "Agencies that miss the deadline won't recruit civil servants in 2026."),
  ],
  catatan: t("Jadwal pendaftaran dan formasi resmi hanya diumumkan di sscasn.bkn.go.id dan kanal resmi BKN serta KemenPANRB. Seleksi CPNS tidak dipungut biaya.", "Official schedules and openings are announced only at sscasn.bkn.go.id and official BKN and PANRB channels. CPNS selection is free of charge."),
};

export const SUMBER_CPNS = [
  ["Kepmen PANRB Nomor 321 Tahun 2024 tentang Nilai Ambang Batas SKD", "https://jdih.menpan.go.id"],
  ["Buku Petunjuk Pendaftaran Seleksi CASN 2024 (BKN)", "https://sscasn.bkn.go.id"],
  ["Surat Menteri PANRB B/5457/M.SM.01.00/2024: Materi Pokok Soal SKB", "https://www.menpan.go.id"],
  ["Surat Menteri PANRB B/1553/M.SM.01.00/2026: Kebutuhan ASN TA 2026", "https://www.menpan.go.id"],
];
