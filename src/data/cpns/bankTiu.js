/**
 * Bank soal & generator Tes Intelegensia Umum (TIU) SKD CPNS.
 *
 * Kisi-kisi Kepmen PANRB 321/2024:
 *   verbal  : analogi, silogisme, analitis        (bank soal tetap)
 *   numerik : berhitung, deret angka, perbandingan kuantitatif, soal cerita
 *             (dibuat acak setiap tes, jadi tidak bisa dihafal)
 *   figural : analogi, ketidaksamaan, serial      (dari generator gambar CFIT)
 *
 * Soal ditulis sendiri oleh Workly. Format sama dengan bank lain:
 * o[0] = kunci, diacak saat ditampilkan. Bobot: benar 5, salah/kosong 0.
 */
const V = (b, q, o, e) => ({ b, q, o, e });
const ANALOGI = "Analogi";
const SILOGISME = "Silogisme";
const ANALITIS = "Analitis";

export const BANK_TIU_VERBAL = [
  // ------------------------------------------------------------- Analogi
  V(ANALOGI, "PENA : MENULIS = … : …", ["Gunting : memotong", "Kertas : melipat", "Meja : kayu", "Pisau : tajam", "Mata : kacamata"], "Pena adalah alat untuk menulis. Gunting adalah alat untuk memotong. Hubungannya alat dan fungsinya."),
  V(ANALOGI, "HAUS : MINUM = … : …", ["Lapar : makan", "Lelah : berlari", "Kenyang : makan", "Sakit : dokter", "Mengantuk : bangun"], "Rasa haus diatasi dengan minum, rasa lapar diatasi dengan makan. Hubungannya kebutuhan dan cara memenuhinya."),
  V(ANALOGI, "PADI : LUMBUNG = … : …", ["Uang : brankas", "Buku : penulis", "Mobil : jalan", "Ikan : kail", "Baju : penjahit"], "Padi disimpan di lumbung, uang disimpan di brankas. Hubungannya benda dan tempat penyimpanannya."),
  V(ANALOGI, "DAUN : POHON = … : …", ["Jari : tangan", "Kaki : sepatu", "Roda : jalan", "Atap : genteng", "Air : gelas"], "Daun adalah bagian dari pohon, jari adalah bagian dari tangan. 'Atap : genteng' terbalik karena genteng bagian dari atap."),
  V(ANALOGI, "GURU : SEKOLAH = … : …", ["Dokter : rumah sakit", "Pasien : obat", "Polisi : penjahat", "Petani : padi", "Hakim : hukum"], "Guru bekerja di sekolah, dokter bekerja di rumah sakit. Hubungannya profesi dan tempat kerjanya."),
  V(ANALOGI, "HUJAN DERAS : BANJIR = … : …", ["Kemarau panjang : kekeringan", "Banjir : hujan", "Angin : topan", "Sungai : air", "Mendung : awan"], "Hujan deras menyebabkan banjir, kemarau panjang menyebabkan kekeringan. Hubungannya sebab dan akibat, dengan urutan yang sama."),
  V(ANALOGI, "SAMUDRA : DANAU = … : …", ["Gunung : bukit", "Langit : bumi", "Sungai : jembatan", "Pantai : ombak", "Tanah : pohon"], "Samudra dan danau sama-sama genangan air, yang pertama jauh lebih besar. Gunung dan bukit sama-sama dataran tinggi, yang pertama lebih besar."),
  V(ANALOGI, "ULAT : KUPU-KUPU = … : …", ["Kecebong : katak", "Ayam : telur", "Anak : ibu", "Kepompong : sutra", "Bunga : lebah"], "Ulat berubah bentuk (metamorfosis) menjadi kupu-kupu, kecebong menjadi katak."),
  V(ANALOGI, "TERANG : GELAP = … : …", ["Rajin : malas", "Pintar : cerdas", "Tinggi : jangkung", "Lambat : pelan", "Indah : cantik"], "Terang dan gelap berlawanan makna (antonim). Pilihan lain berpasangan sinonim."),
  V(ANALOGI, "BUKU : PERPUSTAKAAN = … : …", ["Lukisan : galeri", "Pena : kertas", "Pelukis : kuas", "Kamus : kata", "Sekolah : murid"], "Buku dikoleksi dan dipajang di perpustakaan, lukisan dikoleksi dan dipajang di galeri."),
  V(ANALOGI, "WARTAWAN : BERITA = … : …", ["Penulis : novel", "Pembaca : koran", "Guru : murid", "Pelukis : kanvas", "Penyanyi : mikrofon"], "Wartawan menghasilkan berita, penulis menghasilkan novel. Hubungannya pelaku dan karyanya. Kanvas adalah media, bukan karya."),
  V(ANALOGI, "… : AIR = LAPAR : …", ["Haus ; makanan", "Minum ; kenyang", "Gelas ; piring", "Haus ; kenyang", "Dahaga ; lapar"], "Haus dipenuhi dengan air, lapar dipenuhi dengan makanan. Kedua pasangan harus memiliki hubungan yang sama: keadaan dan pemenuhnya."),
  V(ANALOGI, "JAM : WAKTU = … : …", ["Termometer : suhu", "Penggaris : garis", "Timbangan : pasar", "Kalender : libur", "Kompas : peta"], "Jam mengukur waktu, termometer mengukur suhu. Hubungannya alat ukur dan besaran yang diukur. Penggaris mengukur panjang, bukan garis."),
  V(ANALOGI, "MOBIL : BENSIN = … : …", ["Manusia : makanan", "Kapal : pelabuhan", "Sepeda : jalan", "Pesawat : pilot", "Lampu : kabel"], "Mobil membutuhkan bensin sebagai sumber tenaga, manusia membutuhkan makanan sebagai sumber energi."),

  // ----------------------------------------------------------- Silogisme
  V(SILOGISME, "Semua ASN wajib menjaga netralitas dalam pemilu.\nBudi adalah ASN.\nKesimpulan yang tepat adalah …", ["Budi wajib menjaga netralitas dalam pemilu", "Budi boleh tidak netral bila tidak sedang bertugas", "Sebagian ASN tidak wajib netral", "Budi bukan peserta pemilu", "Tidak dapat ditarik kesimpulan"], "Premis umum berlaku untuk semua ASN, dan Budi termasuk ASN, sehingga Budi wajib menjaga netralitas."),
  V(SILOGISME, "Semua peserta yang lulus SKD mengikuti SKB.\nSebagian peserta dari Kota A lulus SKD.\nKesimpulan yang tepat adalah …", ["Sebagian peserta dari Kota A mengikuti SKB", "Semua peserta dari Kota A mengikuti SKB", "Tidak ada peserta dari Kota A yang mengikuti SKB", "Semua peserta yang mengikuti SKB berasal dari Kota A", "Sebagian peserta dari Kota A tidak mengikuti SKD"], "Sebagian peserta Kota A lulus SKD, dan semua yang lulus SKD mengikuti SKB. Jadi sebagian peserta Kota A mengikuti SKB."),
  V(SILOGISME, "Jika hujan turun, jalan menjadi basah.\nJalan tidak basah.\nKesimpulan yang tepat adalah …", ["Hujan tidak turun", "Hujan turun", "Jalan basah karena hal lain", "Hujan turun tetapi jalan kering", "Tidak dapat ditarik kesimpulan"], "Modus tollens: jika p maka q; bukan q; maka bukan p. Karena jalan tidak basah, hujan tidak turun."),
  V(SILOGISME, "Jika Sinta rajin belajar, ia lulus seleksi.\nJika Sinta lulus seleksi, ia diangkat menjadi CPNS.\nKesimpulan yang tepat adalah …", ["Jika Sinta rajin belajar, ia diangkat menjadi CPNS", "Jika Sinta diangkat menjadi CPNS, ia rajin belajar", "Sinta rajin belajar dan diangkat menjadi CPNS", "Jika Sinta tidak rajin belajar, ia tidak diangkat menjadi CPNS", "Sinta lulus seleksi"], "Silogisme hipotetis: p → q dan q → r, maka p → r. Pilihan 'jika tidak rajin maka tidak diangkat' adalah kesalahan menyangkal anteseden."),
  V(SILOGISME, "Semua pegawai yang disiplin mendapat tunjangan kinerja penuh.\nRina tidak mendapat tunjangan kinerja penuh.\nKesimpulan yang tepat adalah …", ["Rina bukan pegawai yang disiplin", "Rina adalah pegawai yang disiplin", "Rina bukan pegawai", "Sebagian pegawai disiplin tidak mendapat tunjangan penuh", "Tidak dapat ditarik kesimpulan"], "Jika semua yang disiplin mendapat tunjangan penuh, maka yang tidak mendapat tunjangan penuh pasti tidak termasuk pegawai yang disiplin."),
  V(SILOGISME, "Tidak ada kucing yang bisa terbang.\nSemua hewan peliharaan Bu Ani adalah kucing.\nKesimpulan yang tepat adalah …", ["Tidak ada hewan peliharaan Bu Ani yang bisa terbang", "Sebagian hewan peliharaan Bu Ani bisa terbang", "Semua hewan yang tidak bisa terbang adalah peliharaan Bu Ani", "Bu Ani tidak memelihara burung karena bisa terbang", "Tidak dapat ditarik kesimpulan"], "Semua peliharaan Bu Ani termasuk kucing, dan tidak ada kucing yang bisa terbang, sehingga tidak ada peliharaannya yang bisa terbang."),
  V(SILOGISME, "Jika harga BBM naik, ongkos angkut naik.\nHarga BBM naik atau tarif listrik naik.\nOngkos angkut tidak naik.\nKesimpulan yang tepat adalah …", ["Tarif listrik naik", "Harga BBM naik", "Tarif listrik tidak naik", "Harga BBM dan tarif listrik naik", "Ongkos angkut akan naik bulan depan"], "Dari premis 1 dan 3 (modus tollens), harga BBM tidak naik. Dari premis 2 (silogisme disjungtif), maka tarif listrik naik."),
  V(SILOGISME, "Semua dokter adalah lulusan perguruan tinggi.\nSebagian lulusan perguruan tinggi bekerja di luar negeri.\nKesimpulan yang tepat adalah …", ["Tidak dapat ditarik kesimpulan yang pasti", "Sebagian dokter bekerja di luar negeri", "Semua dokter bekerja di luar negeri", "Tidak ada dokter yang bekerja di luar negeri", "Semua yang bekerja di luar negeri adalah dokter"], "'Sebagian lulusan' yang bekerja di luar negeri belum tentu dokter. Karena tidak ada hubungan pasti, kesimpulan tidak dapat ditarik."),
  V(SILOGISME, "Sebagian peserta pelatihan gemar matematika.\nSemua yang gemar matematika pandai berhitung.\nKesimpulan yang tepat adalah …", ["Sebagian peserta pelatihan pandai berhitung", "Semua peserta pelatihan pandai berhitung", "Semua yang pandai berhitung gemar matematika", "Tidak ada peserta pelatihan yang pandai berhitung", "Sebagian peserta pelatihan tidak gemar membaca"], "Peserta yang gemar matematika pasti pandai berhitung, sehingga setidaknya sebagian peserta pandai berhitung."),
  V(SILOGISME, "Semua kendaraan dinas wajib menjalani uji emisi.\nSebagian mobil di parkiran kantor bukan kendaraan dinas.\nKesimpulan yang tepat adalah …", ["Tidak dapat ditarik kesimpulan yang pasti tentang kewajiban uji emisi mobil nondinas", "Sebagian mobil di parkiran kantor tidak wajib uji emisi", "Semua mobil di parkiran kantor wajib uji emisi", "Tidak ada mobil di parkiran kantor yang wajib uji emisi", "Semua kendaraan dinas diparkir di kantor"], "Premis hanya mengatur kendaraan dinas. Tentang mobil nondinas, premis tidak memberi informasi, jadi tidak dapat disimpulkan apakah mereka wajib atau tidak."),
  V(SILOGISME, "Ingkaran (negasi) dari pernyataan 'Semua peserta hadir tepat waktu' adalah …", ["Ada peserta yang tidak hadir tepat waktu", "Semua peserta tidak hadir tepat waktu", "Tidak ada peserta yang hadir tepat waktu", "Sebagian peserta hadir tepat waktu", "Semua peserta hadir terlambat"], "Negasi dari 'semua … ' adalah 'ada (sebagian) … yang tidak …'."),
  V(SILOGISME, "Ingkaran dari 'Jika Dimas lulus, maka ia bekerja di kementerian' adalah …", ["Dimas lulus dan ia tidak bekerja di kementerian", "Jika Dimas tidak lulus, maka ia tidak bekerja di kementerian", "Dimas tidak lulus dan ia bekerja di kementerian", "Jika Dimas bekerja di kementerian, maka ia lulus", "Dimas tidak lulus atau ia bekerja di kementerian"], "Negasi dari p → q adalah p ∧ ¬q: Dimas lulus dan tidak bekerja di kementerian."),
  V(SILOGISME, "Kontraposisi dari 'Jika jalan macet, maka Dina terlambat' adalah …", ["Jika Dina tidak terlambat, maka jalan tidak macet", "Jika Dina terlambat, maka jalan macet", "Jika jalan tidak macet, maka Dina tidak terlambat", "Jalan macet dan Dina tidak terlambat", "Jika Dina terlambat, maka jalan tidak macet"], "Kontraposisi dari p → q adalah ¬q → ¬p, dan nilainya setara dengan pernyataan awal."),
  V(SILOGISME, "Jika Andi lulus seleksi, ia akan merantau ke Jakarta.\nAndi tidak merantau ke Jakarta.\nKesimpulan yang tepat adalah …", ["Andi tidak lulus seleksi", "Andi lulus seleksi", "Andi merantau ke kota lain", "Andi tidak mengikuti seleksi", "Tidak dapat ditarik kesimpulan"], "Modus tollens: karena Andi tidak merantau, berarti ia tidak lulus seleksi."),

  // ------------------------------------------------------------ Analitis
  V(ANALITIS, "Lima orang (A, B, C, D, E) duduk berderet dari kiri ke kanan. D duduk paling kiri. C duduk tepat di sebelah kiri B. A duduk di kursi tengah. E duduk bersebelahan dengan D.\nSiapa yang duduk paling kanan?", ["B", "A", "C", "D", "E"], "Urutan: D (1), E (2) karena bersebelahan dengan D, A (3) di tengah, lalu C (4) dan B (5) karena C tepat di kiri B. Paling kanan adalah B."),
  V(ANALITIS, "Nilai Wati lebih tinggi daripada Rudi. Nilai Rudi lebih tinggi daripada Sari. Nilai Tono lebih rendah daripada Sari. Nilai Yani berada di antara Rudi dan Sari.\nSiapa yang nilainya tertinggi ketiga?", ["Yani", "Rudi", "Sari", "Wati", "Tono"], "Urutan dari tertinggi: Wati, Rudi, Yani, Sari, Tono. Tertinggi ketiga adalah Yani."),
  V(ANALITIS, "Lima bidang (P, Q, R, S, T) masing-masing rapat satu kali dari Senin sampai Jumat, satu bidang per hari. Q rapat sehari setelah P. R rapat hari Jumat. T rapat hari Rabu. S tidak rapat hari Senin.\nBidang S rapat pada hari …", ["Kamis", "Senin", "Selasa", "Rabu", "Jumat"], "Rabu = T dan Jumat = R. P dan Q harus berurutan di hari yang tersisa (Senin, Selasa, Kamis), jadi P Senin dan Q Selasa. S mendapat Kamis."),
  V(ANALITIS, "Ani lebih tua daripada Beni. Citra lebih muda daripada Beni. Dodi lebih tua daripada Ani.\nPernyataan yang pasti benar adalah …", ["Dodi lebih tua daripada Citra", "Beni yang paling muda", "Ani yang paling tua", "Citra lebih tua daripada Beni", "Dodi lebih muda daripada Beni"], "Urutan dari tertua: Dodi, Ani, Beni, Citra. Jadi Dodi pasti lebih tua daripada Citra."),
  V(ANALITIS, "Setiap pegawai yang bertugas di loket juga mendapat jadwal piket hari Sabtu. Tidak ada pegawai piket Sabtu yang mengambil cuti bulan ini. Lia mengambil cuti bulan ini.\nKesimpulan yang tepat adalah …", ["Lia tidak bertugas di loket", "Lia bertugas di loket", "Lia mendapat jadwal piket Sabtu", "Semua pegawai loket mengambil cuti", "Lia akan piket Sabtu setelah cuti"], "Lia cuti, jadi ia bukan petugas piket Sabtu. Karena setiap petugas loket pasti piket Sabtu, Lia juga bukan petugas loket."),
  V(ANALITIS, "Jika KAMIS disandikan menjadi LBNJT, maka SENIN disandikan menjadi …", ["TFOJO", "TFOHO", "RDMHM", "TEOJO", "TFNJO"], "Setiap huruf digeser satu huruf ke depan: K→L, A→B, M→N, I→J, S→T. Maka S→T, E→F, N→O, I→J, N→O: TFOJO."),
  V(ANALITIS, "Jika hari ini Rabu, maka 100 hari lagi adalah hari …", ["Jumat", "Kamis", "Sabtu", "Rabu", "Selasa"], "100 dibagi 7 sisa 2. Dua hari setelah Rabu adalah Jumat."),
  V(ANALITIS, "Dari kota A ke kota B ada 3 jalan, dan dari kota B ke kota C ada 4 jalan. Seseorang pergi dari A ke C melalui B, lalu kembali ke A melalui B tanpa memakai jalan yang sama dengan saat berangkat. Banyak rute yang mungkin adalah …", ["72", "144", "84", "36", "48"], "Berangkat: 3 × 4 = 12 cara. Pulang tanpa jalan yang sama: 3 × 2 = 6 cara (sisa jalan C–B 3, B–A 2). Total 12 × 6 = 72."),
  V(ANALITIS, "Sebuah gedung memiliki lima lantai, masing-masing ditempati satu kantor (P, Q, R, S, T). R berada di lantai 1. S tepat di atas R. T di lantai paling atas. P berada di atas Q.\nKantor di lantai 3 adalah …", ["Q", "P", "S", "R", "T"], "R lantai 1, S lantai 2, T lantai 5. Sisa lantai 3 dan 4 untuk P dan Q; karena P di atas Q, Q di lantai 3."),
  V(ANALITIS, "Hanya pegawai yang telah lulus pelatihan dasar (latsar) yang dapat diangkat menjadi PNS. Doni sudah diangkat menjadi PNS.\nKesimpulan yang tepat adalah …", ["Doni sudah lulus latsar", "Doni belum lulus latsar", "Semua yang lulus latsar diangkat menjadi PNS", "Doni akan mengikuti latsar", "Tidak dapat ditarik kesimpulan"], "'Hanya yang lulus latsar dapat diangkat' berarti setiap PNS yang diangkat pasti lulus latsar. Namun tidak semua yang lulus latsar pasti diangkat."),
  V(ANALITIS, "Tinggi Ari 165 cm. Budi 5 cm lebih tinggi daripada Ari. Cici 3 cm lebih pendek daripada Budi. Dedi 2 cm lebih tinggi daripada Cici.\nSelisih tinggi Dedi dan Ari adalah …", ["4 cm", "2 cm", "3 cm", "5 cm", "6 cm"], "Ari 165, Budi 170, Cici 167, Dedi 169. Selisih Dedi dan Ari 169 − 165 = 4 cm."),
  V(ANALITIS, "Dalam satu tim ada 6 orang. Sebanyak 4 orang mahir Excel, 3 orang mahir desain grafis, dan 2 orang mahir keduanya.\nBerapa orang yang tidak mahir keduanya?", ["1", "0", "2", "3", "4"], "Yang mahir minimal satu: 4 + 3 − 2 = 5 orang. Yang tidak mahir keduanya: 6 − 5 = 1 orang."),
];

/* ----------------------------------------------------- generator numerik */

const BERHITUNG = "Berhitung";
const DERET = "Deret angka";
const KUANT = "Perbandingan kuantitatif";
const CERITA = "Soal cerita";
const fmt = (x) => (Number.isInteger(x) ? String(x) : String(Math.round(x * 100) / 100).replace(".", ","));

/** 5 pilihan: kunci + 4 pengecoh unik, diacak. */
function lima(acak, benar, pengecoh) {
  const b = fmt(benar);
  const unik = [...new Set(pengecoh.map(fmt))].filter((x) => x !== b);
  let tambah = 1;
  while (unik.length < 4) {
    const c = fmt(benar + tambah * (tambah % 2 ? 1 : -1) * (Number.isInteger(benar) ? 1 : 0.5));
    if (c !== b && !unik.includes(c)) unik.push(c);
    tambah++;
  }
  const o = acak.kocok([b, ...unik.slice(0, 4)]);
  return { o, a: o.indexOf(b) };
}

function berhitung(acak, ke = acak.int(0, 3)) {
  const jenis = ke % 4;
  if (jenis === 0) {
    const p = acak.pilih([12.5, 25, 37.5, 40, 60, 75]);
    const b = acak.pilih([160, 240, 320, 480, 640, 800]);
    const c = acak.pilih([3, 5]) / 4;
    const d = acak.pilih([48, 64, 72, 96]);
    const benar = (p / 100) * b + c * d;
    return { q: `${fmt(p)}% × ${b} + ${c === 0.75 ? "3/4" : "5/4"} × ${d} = …`, ...lima(acak, benar, [benar + 4, benar - 6, (p / 100) * b + d, benar + 12]), e: `${fmt(p)}% × ${b} = ${fmt((p / 100) * b)} dan ${c === 0.75 ? "3/4" : "5/4"} × ${d} = ${fmt(c * d)}. Jumlahnya ${fmt(benar)}.`, bagian: BERHITUNG };
  }
  if (jenis === 1) {
    const a = acak.int(12, 29);
    const b = acak.int(11, 19);
    const c = acak.int(3, 9);
    const d = c * acak.int(6, 15);
    const benar = a * b - d / c;
    return { q: `(${a} × ${b}) − (${d} : ${c}) = …`, ...lima(acak, benar, [a * b + d / c, benar - 10, benar + 10, a * b - d]), e: `${a} × ${b} = ${a * b} dan ${d} : ${c} = ${d / c}. Hasilnya ${a * b} − ${d / c} = ${benar}.`, bagian: BERHITUNG };
  }
  if (jenis === 2) {
    const x = acak.int(11, 25);
    const y = acak.int(4, 9);
    const benar = x * x - y * y;
    return { q: `${x}² − ${y}² = …`, ...lima(acak, benar, [(x - y) * (x - y), benar + 2 * y, benar - 10, x * x + y * y]), e: `Gunakan a² − b² = (a + b)(a − b) = ${x + y} × ${x - y} = ${benar}.`, bagian: BERHITUNG };
  }
  const n = acak.pilih([0.25, 0.125, 0.75, 0.375]);
  const m = acak.pilih([64, 96, 128, 160]);
  const k = acak.pilih([1.5, 2.5, 0.5]);
  const benar = n * m * k;
  const pecahan = { 0.25: "1/4", 0.125: "1/8", 0.75: "3/4", 0.375: "3/8" }[n];
  return { q: `${pecahan} × ${m} × ${fmt(k)} = …`, ...lima(acak, benar, [benar * 2, benar / 2, benar + 6, n * m + k]), e: `${pecahan} × ${m} = ${fmt(n * m)}, lalu × ${fmt(k)} = ${fmt(benar)}.`, bagian: BERHITUNG };
}

function deret(acak, ke = acak.int(0, 4)) {
  const jenis = ke % 5;
  let suku;
  let e;
  if (jenis === 0) {
    const a = acak.int(2, 15);
    const b = acak.int(2, 6);
    const c = acak.int(1, 3);
    suku = [a];
    let beda = b;
    for (let i = 1; i < 7; i++) {
      suku.push(suku[i - 1] + beda);
      beda += c;
    }
    e = `Selisih antarsuku bertambah ${c}: ${suku.slice(1).map((x, i) => x - suku[i]).join(", ")}. Suku berikutnya ${suku[5]} + ${suku[6] - suku[5]} = ${suku[6]}.`;
  } else if (jenis === 1) {
    const a = acak.int(2, 5);
    const r = acak.pilih([2, 3]);
    const k = acak.pilih([1, -1, 2]);
    suku = [a];
    for (let i = 1; i < 7; i++) suku.push(suku[i - 1] * r + k);
    e = `Polanya: kalikan ${r} lalu ${k > 0 ? "tambah" : "kurangi"} ${Math.abs(k)}. ${suku[5]} × ${r} ${k > 0 ? "+" : "−"} ${Math.abs(k)} = ${suku[6]}.`;
  } else if (jenis === 2) {
    const a = acak.int(3, 20);
    const b = acak.int(30, 60);
    const p = acak.int(2, 5);
    const q = acak.int(2, 6);
    suku = [];
    for (let i = 0; i < 7; i++) suku.push(i % 2 === 0 ? a + (i / 2) * p : b - ((i - 1) / 2) * q);
    e = `Deret selang-seling. Suku ganjil naik ${p} (${a}, ${a + p}, …), suku genap turun ${q} (${b}, ${b - q}, …). Suku ke-7 = ${suku[6]}.`;
  } else if (jenis === 3) {
    const k = acak.int(0, 4);
    const s = acak.int(1, 3);
    suku = [];
    for (let i = 0; i < 7; i++) suku.push((i + s) * (i + s) + k);
    e = `Polanya bilangan kuadrat${k ? ` ditambah ${k}` : ""}: ${s}²${k ? `+${k}` : ""}, ${s + 1}²${k ? `+${k}` : ""}, … Suku ke-7 = ${s + 6}²${k ? ` + ${k}` : ""} = ${suku[6]}.`;
  } else {
    const a = acak.int(1, 5);
    const b = acak.int(2, 6);
    suku = [a, b];
    for (let i = 2; i < 7; i++) suku.push(suku[i - 1] + suku[i - 2]);
    e = `Setiap suku adalah jumlah dua suku sebelumnya. ${suku[4]} + ${suku[5]} = ${suku[6]}.`;
  }
  const benar = suku[6];
  const sel = suku[6] - suku[5];
  return { q: `${suku.slice(0, 6).join(", ")}, …`, ...lima(acak, benar, [benar + 1, benar - 1, suku[5] + sel + 2, benar + sel, benar - 2]), e, bagian: DERET };
}

/** Pilihan tetap perbandingan kuantitatif (urutan tidak diacak). */
const OPSI_KUANT = ["P > Q", "P < Q", "P = Q", "2P = Q", "Hubungan P dan Q tidak dapat ditentukan"];

function kuantitatif(acak) {
  const jenis = acak.int(0, 3);
  let P;
  let Q;
  let teksP;
  let teksQ;
  let e;
  let tentu = true;
  if (jenis === 0) {
    const x = acak.pilih([20, 25, 30, 40, 60]);
    const y = acak.pilih([45, 80, 120, 150]);
    P = (x / 100) * y;
    Q = (y / 100) * x;
    teksP = `${x}% dari ${y}`;
    teksQ = `${y}% dari ${x}`;
    e = `${x}% × ${y} = ${fmt(P)} dan ${y}% × ${x} = ${fmt(Q)}. Keduanya sama karena perkalian bersifat komutatif.`;
  } else if (jenis === 1) {
    const n = acak.int(8, 15);
    P = (n * (n + 1)) / 2;
    Q = acak.pilih([P - acak.int(2, 9), P + acak.int(2, 9)]);
    teksP = `1 + 2 + 3 + … + ${n}`;
    teksQ = String(Q);
    e = `Jumlah 1 sampai ${n} = ${n} × ${n + 1} : 2 = ${P}. Bandingkan dengan Q = ${Q}.`;
  } else if (jenis === 2) {
    const a = acak.int(2, 7);
    P = 0;
    Q = 0;
    tentu = false;
    teksP = "x";
    teksQ = String(a);
    e = `x² = ${a * a} berarti x = ${a} atau x = −${a}. Bila x = ${a}, P = Q; bila x = −${a}, P < Q. Hubungannya tidak dapat ditentukan.`;
    return { q: `Diketahui x² = ${a * a}.\nP = ${teksP}\nQ = ${teksQ}\nHubungan yang tepat antara P dan Q adalah …`, o: OPSI_KUANT, a: 4, e, bagian: KUANT, tetap: true };
  } else {
    const harga = acak.pilih([40000, 60000, 80000, 120000]);
    const d1 = acak.pilih([20, 25, 30]);
    const d2 = acak.pilih([10, 15]);
    P = harga * (1 - d1 / 100) * (1 - d2 / 100);
    Q = harga * (1 - (d1 + d2) / 100);
    teksP = `harga setelah diskon ${d1}% lalu diskon lagi ${d2}% dari Rp${harga.toLocaleString("id-ID")}`;
    teksQ = `harga setelah diskon ${d1 + d2}% dari Rp${harga.toLocaleString("id-ID")}`;
    e = `P = ${harga.toLocaleString("id-ID")} × ${1 - d1 / 100} × ${1 - d2 / 100} = ${fmt(P).replace(/\B(?=(\d{3})+(?!\d))/g, ".")}. Q = ${harga.toLocaleString("id-ID")} × ${fmt(1 - (d1 + d2) / 100)} = ${fmt(Q).replace(/\B(?=(\d{3})+(?!\d))/g, ".")}. Diskon bertingkat selalu lebih kecil daripada diskon yang dijumlahkan, jadi P > Q.`;
  }
  const a = !tentu ? 4 : Math.abs(P - Q) < 1e-9 ? 2 : Math.abs(2 * P - Q) < 1e-9 ? 3 : P > Q ? 0 : 1;
  return { q: `P = ${teksP}\nQ = ${teksQ}\nHubungan yang tepat antara P dan Q adalah …`, o: OPSI_KUANT, a, e, bagian: KUANT, tetap: true };
}

function cerita(acak, ke = acak.int(0, 4)) {
  const jenis = ke % 5;
  if (jenis === 0) {
    const a = acak.pilih([6, 10, 12, 15]);
    const b = acak.pilih([10, 15, 20, 30].filter((x) => x !== a));
    const benar = (a * b) / (a + b);
    return { q: `Pak Amir dapat menyelesaikan pengecatan ruangan dalam ${a} hari, sedangkan Pak Budi dalam ${b} hari. Jika mereka bekerja bersama, pekerjaan itu selesai dalam … hari.`, ...lima(acak, benar, [(a + b) / 2, a + b, Math.abs(a - b), benar + 2]), e: `Kecepatan gabungan 1/${a} + 1/${b} = ${a + b}/${a * b} per hari. Waktu = ${a * b}/${a + b} = ${fmt(benar)} hari.`, bagian: CERITA };
  }
  if (jenis === 1) {
    const v = acak.pilih([40, 45, 50, 60, 75]);
    const menit = acak.pilih([30, 45, 90, 150]);
    const benar = (v * menit) / 60;
    return { q: `Sebuah mobil melaju dengan kecepatan rata-rata ${v} km/jam selama ${menit} menit. Jarak yang ditempuh adalah … km.`, ...lima(acak, benar, [v * menit / 100, benar + 5, benar - 5, v + menit]), e: `${menit} menit = ${fmt(menit / 60)} jam. Jarak = ${v} × ${fmt(menit / 60)} = ${fmt(benar)} km.`, bagian: CERITA };
  }
  if (jenis === 2) {
    const n = acak.int(5, 9);
    const rata = acak.int(60, 74);
    const baru = rata + acak.int(1, 2) * (n + 1);
    const rataBaru = (rata * n + baru) / (n + 1);
    return { q: `Rata-rata nilai ${n} peserta adalah ${rata}. Setelah nilai seorang peserta baru ditambahkan, rata-ratanya menjadi ${rataBaru}. Nilai peserta baru itu adalah …`, ...lima(acak, baru, [rataBaru, baru - 5, baru + 5, rata + rataBaru]), e: `Jumlah awal ${n} × ${rata} = ${n * rata}. Jumlah baru ${n + 1} × ${rataBaru} = ${(n + 1) * rataBaru}. Nilai peserta baru = ${(n + 1) * rataBaru} − ${n * rata} = ${baru}.`, bagian: CERITA };
  }
  if (jenis === 3) {
    const harga = acak.pilih([150000, 200000, 250000, 300000]);
    const d = acak.pilih([10, 20, 25, 30]);
    const pajak = acak.pilih([10, 11]);
    const benar = harga * (1 - d / 100) * (1 + pajak / 100);
    const p = lima(acak, benar, [harga * (1 - (d - pajak) / 100), harga * (1 - d / 100), benar + 5000, harga * (1 + pajak / 100)]);
    const rp = (x) => Number(String(x).replace(",", ".")).toLocaleString("id-ID");
    return { q: `Harga sebuah printer Rp${harga.toLocaleString("id-ID")}. Toko memberi diskon ${d}%, lalu harga setelah diskon dikenai PPN ${pajak}%. Harga yang harus dibayar adalah Rp…`, o: p.o.map(rp), a: p.a, e: `Setelah diskon: ${harga.toLocaleString("id-ID")} × ${fmt(1 - d / 100)} = ${(harga * (1 - d / 100)).toLocaleString("id-ID")}. Ditambah PPN ${pajak}%: × ${fmt(1 + pajak / 100)} = ${benar.toLocaleString("id-ID")}.`, bagian: CERITA };
  }
  const k = acak.int(2, 4);
  const sel = acak.int(3, 8);
  const anak = acak.int(6, 12);
  const ayah = anak * k;
  const benar = ayah + sel;
  return { q: `Umur ayah sekarang ${k} kali umur anaknya. Jika umur anak sekarang ${anak} tahun, umur ayah ${sel} tahun lagi adalah … tahun.`, ...lima(acak, benar, [ayah, (anak + sel) * k, benar + sel, ayah - sel]), e: `Umur ayah sekarang ${k} × ${anak} = ${ayah} tahun. ${sel} tahun lagi: ${ayah} + ${sel} = ${benar} tahun.`, bagian: CERITA };
}

/** Soal numerik TIU: berhitung, deret, perbandingan kuantitatif, soal cerita. */
export function soalTiuNumerik(acak, { berhitung: nb = 4, deret: nd = 4, kuantitatif: nk = 3, cerita: nc = 4 } = {}) {
  const hasil = [];
  const sudah = new Set();
  const tambah = (fn, n) => {
    const awal = acak.int(0, 4);
    for (let i = 0, ada = 0; ada < n && i < 60; i++) {
      const s = fn(acak, awal + i);
      if (sudah.has(s.q)) continue;
      sudah.add(s.q);
      hasil.push(s);
      ada++;
    }
  };
  tambah(berhitung, nb);
  tambah(deret, nd);
  tambah(kuantitatif, nk);
  tambah(cerita, nc);
  return hasil;
}
