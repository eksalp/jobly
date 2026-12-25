import { H, P, POIN, ISTILAH, KOTAK, LANGKAH, TABEL, RUMUS, FIG, K } from "./_blok.js";

/** Materi Tes Intelegensia Umum (TIU). Ditulis sendiri oleh Workly. */

/* ---- Bentuk gambar figural (dirender oleh components/cpns/Figur.jsx) ----
 * Satu gambar = daftar bentuk { k, x, y, s, r, f, n }
 *   k: kotak | lingkaran | segitiga | panah | poligon | titik | garis | bintang
 *   x, y: pusat (0–100), s: ukuran, r: rotasi (derajat), f: 0 kosong, 1 penuh, 2 arsir
 *   n: jumlah sisi (khusus poligon)
 */
const panah = (r) => [{ k: "panah", x: 50, y: 50, s: 56, r }];
const titikDi = (posisi) => {
  const p = { kiriAtas: [22, 22], kananAtas: [78, 22], kananBawah: [78, 78], kiriBawah: [22, 78] }[posisi];
  return [{ k: "kotak", x: 50, y: 50, s: 76 }, { k: "titik", x: p[0], y: p[1], s: 14 }];
};
const sebaris = (k, jumlah, f = 0) => {
  const lebar = 100 / (jumlah + 1);
  return Array.from({ length: jumlah }, (_, i) => ({ k, x: lebar * (i + 1), y: 50, s: Math.min(26, lebar * 0.85), f }));
};
const poligon = (n, f = 0) => [{ k: "poligon", n, x: 50, y: 52, s: 62, f }];
const bentukDenganTitik = (k, n) => {
  const pos = [[30, 30], [70, 30], [70, 70], [30, 70], [50, 50]];
  return [{ k, x: 50, y: 50, s: 80 }, ...pos.slice(0, n).map(([x, y]) => ({ k: "titik", x, y, s: 9 }))];
};

export default [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "pecahan-dan-desimal",
    judul: "Pecahan dan Desimal",
    ringkas: "Operasi hitung dasar, operasi pecahan, KPK dan FPB, urutan operasi campuran, persentase, desimal, serta trik hitung cepat tanpa kalkulator.",
    menit: 25,
    isi: [
      H("Operasi bilangan dan urutan pengerjaan"),
      P("Soal berhitung TIU dikerjakan tanpa kalkulator, jadi yang diuji adalah ketelitian dan kecepatan. Kuasai urutan operasi agar tidak salah sejak langkah pertama."),
      LANGKAH([
        ["Tanda kurung", "Kerjakan isi kurung paling dalam lebih dulu"],
        ["Pangkat dan akar", "Selesaikan sebelum perkalian"],
        ["Perkalian dan pembagian", "Setara; kerjakan berurutan dari kiri ke kanan"],
        ["Penjumlahan dan pengurangan", "Setara; kerjakan berurutan dari kiri ke kanan"],
      ]),
      KOTAK("awas", "Kesalahan paling sering", "12 + 6 × 3 bukan 54, melainkan 12 + 18 = 30. Perkalian didahulukan dari penjumlahan."),
      H("Operasi pecahan"),
      RUMUS("Aturan dasar", [
        ["a/b + c/d = (ad + bc) / bd", "Samakan penyebut dulu, lalu jumlahkan pembilang"],
        ["a/b × c/d = ac / bd", "Kalikan pembilang dengan pembilang, penyebut dengan penyebut"],
        ["a/b : c/d = a/b × d/c", "Pembagian diubah menjadi perkalian dengan kebalikan (invers)"],
        ["Pecahan campuran 2 1/3 = 7/3", "Ubah ke pecahan biasa sebelum dikali atau dibagi"],
      ]),
      POIN("Tips operasi pecahan", [
        "Gunakan KPK penyebut untuk menyamakan penyebut agar angka tetap kecil",
        "Sederhanakan (coret faktor yang sama) sebelum mengalikan",
        "Periksa apakah hasil akhir masih bisa disederhanakan dengan FPB",
      ]),
      ISTILAH([
        ["KPK", "Kelipatan Persekutuan Terkecil; dipakai menyamakan penyebut. KPK 4 dan 6 = 12"],
        ["FPB", "Faktor Persekutuan Terbesar; dipakai menyederhanakan pecahan. FPB 18 dan 24 = 6"],
        ["Pembilang", "Angka di atas garis pecahan"],
        ["Penyebut", "Angka di bawah garis pecahan"],
      ]),
      H("Persentase"),
      RUMUS("Rumus persentase", [
        ["p% dari n = (p/100) × n", "25% dari 480 = 120"],
        ["Perubahan % = (baru − lama) / lama × 100%", "Dari 80 menjadi 100 naik 25%"],
        ["Harga setelah diskon d% = (100 − d)% × harga", "Diskon 20% dari Rp50.000 = Rp40.000"],
        ["Diskon bertingkat 20% + 10% ≠ 30%", "Hitung bertahap: 100 → 80 → 72, jadi total 28%"],
      ]),
      H("Desimal"),
      RUMUS("Aturan desimal", [
        ["Perkalian", "Kalikan seperti bilangan bulat, lalu jumlah angka di belakang koma hasil = jumlah angka di belakang koma kedua bilangan. 0,3 × 0,02 = 0,006"],
        ["Pembagian", "Geser koma pembagi dan yang dibagi sama banyak sampai pembagi bulat. 1,2 : 0,04 = 120 : 4 = 30"],
      ]),
      TABEL("Pecahan yang wajib dihafal", ["Pecahan", "Desimal", "Persen"], [
        ["1/2", "0,5", "50%"], ["1/3", "0,333…", "33,3%"], ["1/4", "0,25", "25%"], ["1/5", "0,2", "20%"],
        ["1/6", "0,1666…", "16,7%"], ["1/8", "0,125", "12,5%"], ["3/8", "0,375", "37,5%"], ["5/8", "0,625", "62,5%"],
        ["7/8", "0,875", "87,5%"], ["1/9", "0,111…", "11,1%"], ["1/12", "0,0833…", "8,3%"], ["1/16", "0,0625", "6,25%"],
      ]),
      H("Trik hitung cepat"),
      TABEL("Trik yang paling berguna", ["Bentuk", "Trik", "Contoh"], [
        ["× 5", "× 10 lalu ÷ 2", "68 × 5 = 680 ÷ 2 = 340"],
        ["× 25", "× 100 lalu ÷ 4", "48 × 25 = 4.800 ÷ 4 = 1.200"],
        ["× 9 / × 99", "× 10 − bilangan / × 100 − bilangan", "37 × 99 = 3.700 − 37 = 3.663"],
        ["Kuadrat berakhiran 5", "puluhan × (puluhan + 1), lalu tulis 25", "65² → 6 × 7 = 42 → 4.225"],
        ["× 11 (dua angka)", "Sisipkan jumlah kedua angka di tengah", "43 × 11 → 4 (4+3) 3 = 473"],
        ["Bandingkan pecahan", "Kali silang", "5/8 vs 3/5 → 25 vs 24, jadi 5/8 lebih besar"],
      ]),
      KOTAK("tips", "Manfaatkan pilihan jawaban", "Bila pilihan berbeda jauh, bulatkan angka untuk menaksir. Bila pilihan berdekatan, cek angka satuan terakhir hasil perkalian untuk mencoret pilihan yang mustahil."),
    ],
    kuis: [
      K("Hasil dari 3/4 + 2/3 − 1/6 adalah …", "1 1/4", ["1 1/6", "1 1/3", "7/12", "1 5/12"], "KPK 4, 3, 6 = 12. 9/12 + 8/12 − 2/12 = 15/12 = 1 3/12 = 1 1/4."),
      K("Nilai dari 0,125 × 64 adalah …", "8", ["6,4", "0,8", "80", "16"], "0,125 = 1/8, sehingga 64 × 1/8 = 8."),
      K("25% dari 480 ditambah 0,2 × 150 sama dengan …", "150", ["120", "130", "145", "180"], "25% × 480 = 120 dan 0,2 × 150 = 30. Jumlahnya 150."),
      K("Hasil dari 2/5 : 4/15 adalah …", "1,5", ["0,15", "1,25", "1,6", "2,5"], "2/5 × 15/4 = 30/20 = 3/2 = 1,5."),
      K("Hasil dari 12 + 6 × 3 − 8 : 2 adalah …", "26", ["23", "50", "13", "32"], "Perkalian dan pembagian dulu: 6 × 3 = 18 dan 8 : 2 = 4. Lalu 12 + 18 − 4 = 26."),
      K("Urutan bilangan dari yang terkecil adalah …", "7/12; 0,6; 61%; 5/8", ["0,6; 7/12; 61%; 5/8", "5/8; 61%; 0,6; 7/12", "7/12; 61%; 0,6; 5/8", "0,6; 61%; 7/12; 5/8"], "7/12 ≈ 0,583; 0,6; 61% = 0,61; 5/8 = 0,625."),
      K("Hasil dari 1,2 : 0,04 adalah …", "30", ["3", "0,3", "300", "4,8"], "Geser koma dua angka: 120 : 4 = 30."),
      K("Sebuah barang seharga Rp200.000 mendapat diskon 20% lalu diskon tambahan 10%. Harga akhirnya adalah …", "Rp144.000", ["Rp140.000", "Rp150.000", "Rp160.000", "Rp136.000"], "Diskon bertahap: 200.000 × 80% = 160.000, lalu 160.000 × 90% = 144.000."),
    ],
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "hubungan-x-dan-y",
    judul: "Hubungan X dan Y",
    ringkas: "Cara menentukan hubungan dua nilai (lebih besar, lebih kecil, sama, kelipatan, atau tidak dapat ditentukan), macam bilangan, dan jebakan akar kuadrat.",
    menit: 15,
    isi: [
      H("Bentuk soal"),
      P("Soal memberikan dua nilai, X dan Y, yang harus dihitung lebih dulu. Pilihan jawabannya berupa hubungan: X > Y, X < Y, X = Y, kelipatan seperti 2X = 3Y, atau hubungan tidak dapat ditentukan."),
      LANGKAH([
        ["Hitung X dan Y sampai tuntas", "Jangan berhenti di bentuk setengah jadi"],
        ["Sederhanakan dengan mencoret", "Bila X dan Y memuat bilangan yang sama di ruas berbeda, bilangan itu boleh dicoret untuk mempercepat"],
        ["Cek kemungkinan tanda negatif", "Variabel yang berasal dari kuadrat bisa bernilai positif atau negatif"],
        ["Cocokkan dengan pilihan", "Uji pilihan kelipatan dengan mengalikan silang"],
      ]),
      H("Macam-macam bilangan"),
      TABEL("Jenis bilangan", ["Jenis", "Anggota", "Catatan"], [
        ["Asli", "1, 2, 3, …", "Dimulai dari 1"],
        ["Cacah", "0, 1, 2, 3, …", "Bilangan asli ditambah nol"],
        ["Bulat", "…, −2, −1, 0, 1, 2, …", "Termasuk bilangan negatif"],
        ["Prima", "2, 3, 5, 7, 11, 13, …", "Tepat dua faktor; 2 satu-satunya prima genap; 1 bukan prima"],
        ["Rasional", "Dapat ditulis a/b (b ≠ 0)", "Termasuk desimal berulang"],
        ["Irasional", "√2, π", "Desimal tidak berulang dan tidak berhenti"],
      ]),
      H("Jebakan yang wajib dikenali"),
      TABEL("Kasus khusus", ["Kasus", "Hubungan"], [
        ["x² = 25 dan y = 5", "x bisa 5 atau −5, jadi hubungan tidak dapat ditentukan"],
        ["x = √25 dan y = 5", "√25 hanya bernilai positif, jadi x = y"],
        ["x = bilangan prima antara 10 dan 20, y = 15", "x bisa 11, 13, 17, atau 19, jadi tidak dapat ditentukan"],
        ["x dan y dari soal cerita", "Hitung masing-masing besaran dengan satuan yang sama dulu (jam dengan jam, rupiah dengan rupiah)"],
      ]),
      RUMUS("Rumus yang sering dipakai di soal cerita", [
        ["Jarak = kecepatan × waktu", "Waktu = jarak : kecepatan"],
        ["Keuntungan = harga jual − harga beli", "Persen untung = untung : harga beli × 100%"],
        ["Debit = volume : waktu", "Waktu mengisi = volume : debit"],
      ]),
      KOTAK("tips", "Uji kelipatan dengan cepat", "Bila X = 2 dan Y = 3, maka 3X = 2Y (karena 6 = 6). Kalikan X dengan angka di depan X dan Y dengan angka di depan Y, lalu bandingkan."),
    ],
    kuis: [
      K("X = 15% dari 80, Y = 2/3 dari 18. Hubungan X dan Y adalah …", "X = Y", ["X > Y", "X < Y", "2X = Y", "Tidak dapat ditentukan"], "X = 12 dan Y = 12."),
      K("x² = 49 dan y = 7. Hubungan x dan y adalah …", "Tidak dapat ditentukan", ["x = y", "x > y", "x < y", "x = −y"], "x bisa 7 atau −7, sehingga hubungannya tidak dapat dipastikan."),
      K("X = harga 3 buku @Rp4.500, Y = harga 2 pulpen @Rp7.000. Maka …", "X < Y", ["X > Y", "X = Y", "2X = 3Y", "Tidak dapat ditentukan"], "X = Rp13.500 dan Y = Rp14.000."),
      K("X = 0,25 × 0,4 dan Y = 1/8. Maka …", "X < Y", ["X > Y", "X = Y", "X = 2Y", "Tidak dapat ditentukan"], "X = 0,1 dan Y = 0,125."),
      K("X adalah waktu menempuh 120 km dengan kecepatan 60 km/jam. Y adalah waktu menempuh 150 km dengan kecepatan 50 km/jam. Hubungan yang benar adalah …", "3X = 2Y", ["2X = 3Y", "X > Y", "X = Y", "Tidak dapat ditentukan"], "X = 2 jam dan Y = 3 jam. 3 × 2 = 6 dan 2 × 3 = 6, jadi 3X = 2Y."),
      K("X = √144 + 3² dan Y = 4² + 6. Maka …", "X < Y", ["X > Y", "X = Y", "X = 2Y", "Tidak dapat ditentukan"], "X = 12 + 9 = 21 dan Y = 16 + 6 = 22."),
    ],
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: "analogi",
    judul: "Analogi Kata dan Kalimat",
    ringkas: "Jenis hubungan analogi, pola depan-belakang, belakang-depan, dan silang (A ke C, B ke D), analogi kalimat, serta cara membuat kalimat penghubung.",
    menit: 15,
    isi: [
      H("Apa itu analogi"),
      P("Analogi menguji kemampuan melihat hubungan antara dua hal lalu menemukan pasangan lain dengan hubungan yang sama. Kuncinya adalah membuat kalimat penghubung yang spesifik untuk pasangan soal, lalu menerapkannya pada setiap pilihan."),
      H("Jenis hubungan yang sering muncul"),
      TABEL("Jenis hubungan", ["Hubungan", "Contoh"], [
        ["Pelaku : alat", "Dokter : stetoskop, petani : cangkul"],
        ["Pelaku : hasil", "Penulis : buku, penjahit : baju"],
        ["Pelaku : tempat kerja", "Guru : sekolah, hakim : pengadilan"],
        ["Alat : fungsi", "Pisau : memotong, termometer : suhu"],
        ["Bahan : produk", "Kapas : benang, tanah liat : gerabah"],
        ["Bagian : keseluruhan", "Roda : mobil, daun : pohon"],
        ["Sebab : akibat", "Hujan : banjir, lalai : celaka"],
        ["Jenis : golongan", "Melati : bunga, kakap : ikan"],
        ["Sinonim", "Cermat : teliti, lancung : curang"],
        ["Antonim", "Statis : dinamis, abstrak : konkret"],
        ["Tingkatan/derajat", "Hangat : panas, gerimis : hujan"],
        ["Kondisi : cara mengatasi", "Haus : minum, gelap : lampu"],
      ]),
      H("Pola susunan soal"),
      TABEL("Tiga pola", ["Pola", "Contoh", "Cara membaca"], [
        ["Depan ke belakang", "KANDANG : SAPI = SARANG : BURUNG", "Kandang tempat tinggal sapi; sarang tempat tinggal burung"],
        ["Belakang ke depan", "PILOT : PESAWAT = MASINIS : KERETA", "Pesawat dikemudikan pilot; kereta dikemudikan masinis. Urutan pasangan harus sama"],
        ["Silang (A ke C, B ke D)", "SEMUT : GAJAH = KECIL : BESAR", "Semut kecil, gajah besar. Hubungan dibaca antara kata pertama dan ketiga, lalu kedua dan keempat"],
      ]),
      KOTAK("awas", "Urutan pasangan itu penting", "PILOT : PESAWAT tidak sama dengan KERETA : MASINIS walau hubungannya mirip. Pilihan dengan urutan terbalik hampir selalu jebakan."),
      H("Analogi kalimat"),
      P("Pada analogi kalimat, pola hubungan ada dalam satu kalimat. Misalnya \"Gitar memiliki senar dan fret\" berarti benda memiliki dua bagian penyusunnya. Jawaban yang setara juga harus menyebut dua bagian penyusun benda, bukan aksesori atau benda lain di sekitarnya."),
      LANGKAH([
        ["Buat kalimat penghubung", "Contoh: \"X adalah alat yang dipakai Y untuk bekerja\""],
        ["Uji setiap pilihan", "Masukkan pasangan pilihan ke kalimat yang sama"],
        ["Bila lebih dari satu cocok, perketat kalimat", "Tambah detail: alat utama, bagian yang wajib ada, hasil langsung, dan sebagainya"],
      ]),
    ],
    kuis: [
      K("DOKTER : STETOSKOP = … : …", "PETANI : CANGKUL", ["GURU : MURID", "PENJAHIT : BAJU", "NELAYAN : LAUT", "PILOT : BANDARA"], "Stetoskop adalah alat kerja dokter; cangkul adalah alat kerja petani. Baju adalah hasil kerja penjahit."),
      K("GURU : SEKOLAH = … : …", "DOKTER : RUMAH SAKIT", ["PETANI : PADI", "HAKIM : PALU", "PENULIS : BUKU", "POLISI : PENJAHAT"], "Hubungannya pelaku dan tempat kerja."),
      K("CERMAT : TELITI = … : …", "LANCUNG : CURANG", ["RAMAH : MARAH", "TEKUN : MALAS", "GEGABAH : HATI-HATI", "JUJUR : BOHONG"], "Cermat dan teliti bersinonim; lancung bermakna curang. Pilihan lain berantonim."),
      K("ABSTRAK : KONKRET = … : …", "STATIS : DINAMIS", ["STATIS : DIAM", "FANA : SEMENTARA", "ABSURD : MUSTAHIL", "LUGAS : TERUS TERANG"], "Abstrak berlawanan dengan konkret; statis berlawanan dengan dinamis."),
      K("HAUS : MINUM = LAPAR : …", "Makan", ["Kenyang", "Nasi", "Tidur", "Lelah"], "Hubungannya kondisi dan tindakan untuk mengatasinya."),
      K("Gitar memiliki senar dan fret. Kalimat yang memiliki hubungan setara adalah …", "Sepeda memiliki pedal dan rantai", ["Meja memiliki taplak dan vas bunga", "Kucing memiliki ikan dan susu", "Rumah memiliki tamu dan tetangga", "Buku memiliki pembaca dan penulis"], "Senar dan fret adalah bagian penyusun gitar; pedal dan rantai adalah bagian penyusun sepeda."),
    ],
  },

  /* ------------------------------------------------------------------ 4 */
  {
    slug: "pola-kalimat",
    judul: "Pola Kalimat",
    ringkas: "Unsur kalimat (subjek, predikat, objek, pelengkap, keterangan), ciri masing-masing, perbedaan objek dan pelengkap, serta enam pola dasar kalimat.",
    menit: 15,
    isi: [
      H("Unsur-unsur kalimat"),
      TABEL("Ciri tiap unsur", ["Unsur", "Pertanyaan penguji", "Ciri"], [
        ["Subjek (S)", "Siapa/apa yang …?", "Biasanya kata benda atau frasa benda; berada sebelum predikat"],
        ["Predikat (P)", "Mengapa/bagaimana subjek?", "Kata kerja, kata sifat, kata benda, atau bilangan yang menjelaskan subjek"],
        ["Objek (O)", "Apa/siapa yang di-…?", "Hadir setelah predikat kata kerja transitif (me-, me-kan, me-i); dapat menjadi subjek dalam kalimat pasif"],
        ["Pelengkap (Pel)", "—", "Melengkapi predikat; tidak dapat menjadi subjek kalimat pasif; sering setelah kata kerja ber-, ter-, menjadi, merupakan, belajar"],
        ["Keterangan (K)", "Kapan, di mana, bagaimana, dengan apa, mengapa?", "Dapat dipindah ke awal, tengah, atau akhir kalimat"],
      ]),
      KOTAK("tips", "Uji objek dengan kalimat pasif", "\"Ibu membeli sayur\" bisa dipasifkan menjadi \"Sayur dibeli ibu\", jadi sayur adalah objek. \"Ia menjadi guru\" tidak bisa menjadi \"Guru dijadi ia\", jadi guru adalah pelengkap."),
      H("Jenis keterangan"),
      POIN("Keterangan yang sering muncul", [
        "Waktu: kemarin, pada pukul 08.00, setiap pagi",
        "Tempat: di kantor, ke Bandung, dari Medan",
        "Cara: dengan cepat, secara hati-hati",
        "Alat: dengan pisau, menggunakan laptop",
        "Tujuan: agar lulus, untuk keluarganya",
        "Sebab: karena hujan, sebab sakit",
      ]),
      H("Enam pola dasar kalimat"),
      TABEL("Pola dasar", ["Pola", "Contoh"], [
        ["S-P", "Adik / menangis."],
        ["S-P-O", "Ayah / membaca / koran."],
        ["S-P-Pel", "Pak Ahmad / menjadi / ketua RT."],
        ["S-P-K", "Mereka / berangkat / ke Surabaya."],
        ["S-P-O-Pel", "Ibu / membelikan / adik / sepatu."],
        ["S-P-O-K", "Kakak / menyimpan / dokumen / di lemari."],
      ]),
      KOTAK("awas", "Kalimat panjang", "Kalimat panjang sering memuat beberapa keterangan sekaligus, misalnya S-P-O-K-K. Pisahkan dulu kata keterangannya dengan garis miring, lalu tentukan inti kalimat."),
    ],
    kuis: [
      K("Pola kalimat \"Ibu membelikan adik sepatu baru kemarin\" adalah …", "S-P-O-Pel-K", ["S-P-O-K", "S-P-Pel-K", "S-P-O-O-K", "S-P-K-Pel"], "Ibu (S), membelikan (P), adik (O), sepatu baru (Pel), kemarin (K)."),
      K("Pola kalimat \"Pak Ahmad menjadi ketua RT\" adalah …", "S-P-Pel", ["S-P-O", "S-P-K", "S-P-O-K", "S-P"], "\"Ketua RT\" tidak dapat dijadikan subjek pasif, sehingga berfungsi sebagai pelengkap."),
      K("Perbedaan utama objek dan pelengkap adalah …", "Objek dapat menjadi subjek dalam kalimat pasif, pelengkap tidak", ["Objek selalu berupa kata sifat, sedangkan pelengkap kata benda", "Pelengkap selalu berada di awal kalimat sebelum subjek", "Objek tidak pernah muncul langsung setelah predikat", "Pelengkap selalu berupa keterangan waktu atau tempat"], "Uji pasif adalah cara paling cepat membedakan objek dan pelengkap."),
      K("Kalimat yang berpola S-P-K adalah …", "Mereka berangkat ke Surabaya.", ["Mereka membeli tiket.", "Mereka menjadi relawan.", "Mereka mengirimi ibu surat.", "Mereka belajar bahasa Inggris."], "\"Ke Surabaya\" adalah keterangan tempat. \"Bahasa Inggris\" setelah \"belajar\" adalah pelengkap."),
      K("Predikat dalam kalimat \"Kakak saya seorang dokter\" adalah …", "seorang dokter", ["Kakak", "Kakak saya", "saya", "dokter saja"], "Predikat dapat berupa frasa benda yang menjelaskan subjek."),
    ],
  },

  /* ------------------------------------------------------------------ 5 */
  {
    slug: "silogisme",
    judul: "Silogisme",
    ringkas: "Logika proposisi, ingkaran (negasi), ekuivalensi, modus ponens dan tollens, silogisme, serta penarikan kesimpulan dengan kuantor semua, sebagian, dan tidak ada.",
    menit: 30,
    isi: [
      H("Macam-macam pernyataan"),
      TABEL("Pernyataan majemuk", ["Bentuk", "Dibaca", "Benar bila"], [
        ["p ∧ q", "p dan q", "Keduanya benar"],
        ["p ∨ q", "p atau q", "Minimal salah satu benar"],
        ["p → q", "Jika p maka q", "Selalu benar kecuali p benar dan q salah"],
        ["p ↔ q", "p jika dan hanya jika q", "Keduanya bernilai sama"],
      ]),
      H("Ingkaran (negasi)"),
      TABEL("Ingkaran yang wajib dihafal", ["Pernyataan", "Ingkaran"], [
        ["Semua A adalah B", "Ada (beberapa) A yang bukan B"],
        ["Ada A yang B", "Semua A bukan B / Tidak ada A yang B"],
        ["p dan q", "Tidak p atau tidak q"],
        ["p atau q", "Tidak p dan tidak q"],
        ["Jika p maka q", "p dan tidak q"],
        ["p jika dan hanya jika q", "(p dan tidak q) atau (q dan tidak p)"],
      ]),
      KOTAK("awas", "Ingkaran \"jika … maka\" bukan \"jika … maka\" lagi", "Ingkaran dari \"Jika hujan maka jalan basah\" adalah \"Hujan dan jalan tidak basah\". Pilihan \"Jika tidak hujan maka jalan tidak basah\" adalah jebakan."),
      H("Ekuivalensi (pernyataan setara)"),
      RUMUS("Bentuk setara", [
        ["p → q ≡ ~q → ~p", "Kontraposisi: Jika lulus maka diangkat ≡ Jika tidak diangkat maka tidak lulus"],
        ["p → q ≡ ~p ∨ q", "Jika lulus maka diangkat ≡ Tidak lulus atau diangkat"],
        ["Tidak semua A adalah B", "≡ Sebagian A bukan B"],
        ["Tidak ada A yang B", "≡ Semua A bukan B"],
      ]),
      KOTAK("fakta", "Bentuk yang TIDAK setara", "Konvers (q → p) dan invers (~p → ~q) tidak setara dengan p → q. Keduanya sering dijadikan pilihan jebakan."),
      H("Menarik kesimpulan"),
      TABEL("Tiga pola penarikan kesimpulan yang sah", ["Pola", "Premis", "Kesimpulan"], [
        ["Modus ponens", "p → q; p", "q"],
        ["Modus tollens", "p → q; ~q", "~p"],
        ["Silogisme", "p → q; q → r", "p → r"],
      ]),
      KOTAK("awas", "Kesimpulan yang tidak sah", "Dari \"Jika hujan maka jalan basah\" dan \"Jalan basah\" tidak bisa disimpulkan \"Hujan\" (bisa saja jalan basah karena disiram). Begitu pula dari \"Tidak hujan\" tidak bisa disimpulkan \"Jalan tidak basah\"."),
      H("Kuantor: semua, sebagian, tidak ada"),
      TABEL("Kombinasi premis", ["Premis 1", "Premis 2", "Kesimpulan"], [
        ["Semua A adalah B", "Semua B adalah C", "Semua A adalah C"],
        ["Semua A adalah B", "x adalah A", "x adalah B"],
        ["Semua A adalah B", "Sebagian C adalah A", "Sebagian C adalah B"],
        ["Semua A adalah B", "Tidak ada B yang C", "Tidak ada A yang C"],
        ["Tidak ada A yang B", "Sebagian C adalah A", "Sebagian C bukan B"],
        ["Sebagian A adalah B", "Sebagian B adalah C", "Tidak dapat ditarik kesimpulan"],
        ["Semua A adalah B", "x adalah B", "Tidak dapat dipastikan x adalah A"],
      ]),
      KOTAK("tips", "Gambar diagram Venn", "Untuk soal kuantor, gambar lingkaran untuk setiap kelompok. \"Semua A adalah B\" berarti lingkaran A berada di dalam B. Kesimpulan sah hanya bila berlaku untuk semua cara menggambar yang mungkin."),
    ],
    kuis: [
      K("Semua ASN wajib disiplin. Rudi adalah ASN. Kesimpulannya …", "Rudi wajib disiplin", ["Rudi belum tentu disiplin", "Semua yang disiplin adalah ASN", "Rudi bukan ASN", "Tidak dapat ditarik kesimpulan"], "Pola \"Semua A adalah B; x adalah A\" menghasilkan \"x adalah B\"."),
      K("Jika hujan, jalan basah. Jalan tidak basah. Kesimpulannya …", "Tidak hujan", ["Hujan", "Jalan basah", "Hujan atau jalan basah", "Tidak dapat ditarik kesimpulan"], "Modus tollens: p → q; ~q maka ~p."),
      K("Ingkaran dari \"Semua peserta lulus ujian\" adalah …", "Ada peserta yang tidak lulus ujian", ["Semua peserta tidak lulus ujian", "Tidak ada peserta yang lulus ujian", "Beberapa peserta lulus ujian", "Semua yang lulus adalah peserta"], "Ingkaran \"semua\" adalah \"ada … yang tidak\"."),
      K("Pernyataan yang setara dengan \"Jika ia lulus, maka ia diangkat\" adalah …", "Jika ia tidak diangkat, maka ia tidak lulus", ["Jika ia diangkat, maka ia lulus", "Jika ia tidak lulus, maka ia tidak diangkat", "Ia lulus dan tidak diangkat", "Ia lulus dan diangkat"], "Kontraposisi ~q → ~p setara dengan p → q."),
      K("Semua pegawai di kantor itu disiplin. Sebagian pegawai di kantor itu berprestasi. Kesimpulannya …", "Sebagian orang yang berprestasi di kantor itu disiplin", ["Semua orang yang berprestasi di kantor itu disiplin", "Semua orang yang disiplin di kantor itu berprestasi", "Sebagian pegawai di kantor itu tidak disiplin", "Tidak dapat ditarik kesimpulan yang pasti"], "Pegawai yang berprestasi juga pegawai, dan semua pegawai disiplin."),
      K("Sebagian penulis adalah guru. Sebagian guru adalah musisi. Kesimpulannya …", "Tidak dapat ditarik kesimpulan yang pasti", ["Sebagian penulis adalah musisi", "Semua guru adalah penulis", "Sebagian musisi adalah penulis", "Tidak ada penulis yang musisi"], "Dua premis \"sebagian\" tidak menghasilkan kesimpulan yang pasti."),
      K("Ingkaran dari \"Ani rajin dan pintar\" adalah …", "Ani tidak rajin atau tidak pintar", ["Ani tidak rajin dan tidak pintar", "Ani rajin atau pintar", "Ani tidak rajin tetapi pintar", "Jika Ani rajin maka Ani pintar"], "~(p ∧ q) ≡ ~p ∨ ~q."),
      K("Jika makan berlebihan, berat badan naik. Jika berat badan naik, mudah lelah. Kesimpulannya …", "Jika makan berlebihan, mudah lelah", ["Jika mudah lelah, makan berlebihan", "Jika tidak makan berlebihan, tidak mudah lelah", "Makan berlebihan dan tidak mudah lelah", "Berat badan naik"], "Silogisme: p → q; q → r maka p → r."),
    ],
  },

  /* ------------------------------------------------------------------ 6 */
  {
    slug: "pola-bilangan",
    judul: "Pola Bilangan",
    ringkas: "Deret aritmetika, geometri, bertingkat, selang-seling, Fibonacci, kuadrat dan kubik, deret operasi campuran, serta deret huruf.",
    menit: 20,
    isi: [
      H("Langkah membaca pola"),
      LANGKAH([
        ["Lihat selisih antarsuku", "Bila selisihnya tetap, deret aritmetika"],
        ["Bila selisih berubah, lihat selisih tingkat kedua", "Pola bertingkat"],
        ["Bila naik sangat cepat, cek perkalian", "Deret geometri atau kuadrat/kubik"],
        ["Bila naik-turun, cek selang-seling", "Pisahkan suku ganjil dan genap menjadi dua deret"],
        ["Bila dua suku sebelumnya terkait, cek penjumlahan", "Pola Fibonacci"],
      ]),
      H("Jenis pola"),
      TABEL("Pola yang sering keluar", ["Jenis", "Contoh", "Polanya"], [
        ["Aritmetika", "4, 7, 10, 13, …", "+3 tetap"],
        ["Geometri", "3, 6, 12, 24, …", "×2 tetap"],
        ["Bertingkat", "2, 5, 10, 17, 26, …", "+3, +5, +7, +9 (selisih naik 2)"],
        ["Selang-seling", "4, 9, 7, 12, 10, 15, …", "+5, −2 bergantian"],
        ["Dua deret terpisah", "5, 20, 8, 17, 11, 14, …", "Suku ganjil +3, suku genap −3"],
        ["Fibonacci", "1, 1, 2, 3, 5, 8, …", "Suku = jumlah dua suku sebelumnya"],
        ["Kuadrat / kubik", "1, 4, 9, 16 / 1, 8, 27, 64", "n² / n³"],
        ["Operasi campuran", "2, 6, 3, 9, 6, 18, …", "×3, −3 bergantian"],
      ]),
      RUMUS("Rumus suku ke-n", [
        ["Aritmetika: Un = a + (n − 1)b", "a = suku pertama, b = beda"],
        ["Geometri: Un = a × r^(n − 1)", "r = rasio"],
        ["Jumlah aritmetika: Sn = n/2 × (a + Un)", "Berguna untuk soal jumlah deret"],
      ]),
      H("Deret huruf"),
      P("Ubah huruf menjadi nomor urut abjad, lalu cari polanya seperti deret angka."),
      TABEL("Nomor urut abjad", ["A–I", "J–R", "S–Z"], [
        ["A1 B2 C3 D4 E5 F6 G7 H8 I9", "J10 K11 L12 M13 N14 O15 P16 Q17 R18", "S19 T20 U21 V22 W23 X24 Y25 Z26"],
      ]),
      KOTAK("tips", "Hafalkan patokan", "E = 5, J = 10, O = 15, T = 20, Y = 25. Dari patokan ini huruf lain cepat dihitung."),
    ],
    kuis: [
      K("3, 6, 12, 24, …", "48", ["36", "30", "42", "72"], "Pola ×2."),
      K("2, 5, 10, 17, 26, …", "37", ["35", "36", "39", "41"], "Selisih +3, +5, +7, +9, berikutnya +11."),
      K("4, 9, 7, 12, 10, 15, …", "13", ["12", "17", "18", "20"], "Pola +5, −2 bergantian. 15 − 2 = 13."),
      K("1, 1, 2, 3, 5, 8, …", "13", ["11", "12", "16", "21"], "Fibonacci: 5 + 8 = 13."),
      K("2, 6, 3, 9, 6, 18, …", "15", ["12", "21", "36", "54"], "Pola ×3, −3 bergantian. 18 − 3 = 15."),
      K("A, C, F, J, O, …", "U", ["S", "T", "V", "W"], "Nomor urut 1, 3, 6, 10, 15 (selisih +2, +3, +4, +5). Berikutnya +6 = 21 = U."),
      K("1, 8, 27, 64, …", "125", ["100", "81", "96", "216"], "Bilangan kubik: 5³ = 125."),
      K("5, 20, 8, 17, 11, 14, …, …", "14, 11", ["17, 8", "14, 17", "11, 14", "15, 10"], "Suku ganjil 5, 8, 11, 14 (+3); suku genap 20, 17, 14, 11 (−3)."),
    ],
  },

  /* ------------------------------------------------------------------ 7 */
  {
    slug: "perbandingan",
    judul: "Perbandingan Senilai dan Berbalik Nilai",
    ringkas: "Perbandingan senilai dan berbalik nilai (tak senilai), soal pekerja dan waktu, kecepatan, skala, perbandingan bertingkat, dan pekerjaan yang terhenti di tengah jalan.",
    menit: 20,
    isi: [
      H("Perbandingan senilai"),
      P("Dua besaran disebut senilai bila yang satu bertambah, yang lain ikut bertambah dengan perbandingan yang sama. Contoh: banyak barang dan total harga, jarak dan bensin yang dipakai."),
      RUMUS("Rumus senilai", [["a₁ / a₂ = b₁ / b₂", "5 kg = Rp65.000, maka 8 kg = 8/5 × 65.000 = Rp104.000"]]),
      H("Perbandingan berbalik nilai (tak senilai)"),
      P("Dua besaran disebut berbalik nilai bila yang satu bertambah, yang lain berkurang. Contoh: banyak pekerja dan lama pekerjaan, kecepatan dan waktu tempuh, banyak ternak dan lama persediaan pakan."),
      RUMUS("Rumus berbalik nilai", [["a₁ × b₁ = a₂ × b₂", "12 pekerja × 30 hari = 360; agar selesai 20 hari dibutuhkan 360 : 20 = 18 pekerja"]]),
      KOTAK("tips", "Tanya pada diri sendiri", "Kalau besaran pertama bertambah, apakah besaran kedua juga bertambah? Bila ya, pakai pembagian bersilang (senilai). Bila malah berkurang, pakai perkalian lurus (berbalik nilai)."),
      H("Soal pekerjaan yang terhenti atau berubah"),
      LANGKAH([
        ["Hitung total pekerjaan dalam satuan orang-hari", "Contoh: 10 orang × 18 hari = 180 orang-hari"],
        ["Kurangi pekerjaan yang sudah dikerjakan", "Setelah 6 hari: 10 × 6 = 60, sisa 120 orang-hari"],
        ["Bagi sisa pekerjaan dengan tenaga yang tersisa", "Bila 2 orang berhenti: 120 : 8 = 15 hari lagi"],
      ]),
      H("Skala dan perbandingan bertingkat"),
      RUMUS("Rumus lain", [
        ["Jarak sebenarnya = jarak peta : skala", "Skala 1 : 250.000, jarak peta 6 cm → 1.500.000 cm = 15 km"],
        ["a : b = 2 : 3 dan b : c = 4 : 5", "Samakan nilai b: a : b : c = 8 : 12 : 15"],
        ["Bagian = (rasio bagian / jumlah rasio) × total", "Uang Rp600.000 dibagi 2 : 3 → Rp240.000 dan Rp360.000"],
      ]),
      KOTAK("awas", "Satuan harus sama", "Ubah menit ke jam, cm ke km, atau gram ke kg sebelum menghitung. 1 km = 100.000 cm."),
    ],
    kuis: [
      K("Harga 5 kg beras Rp65.000. Harga 8 kg beras yang sama adalah …", "Rp104.000", ["Rp96.000", "Rp100.000", "Rp108.000", "Rp112.000"], "Senilai: 8/5 × 65.000 = 104.000."),
      K("Sebuah pekerjaan selesai dalam 30 hari oleh 12 pekerja. Agar selesai dalam 20 hari, diperlukan tambahan pekerja sebanyak …", "6 orang", ["4 orang", "8 orang", "10 orang", "18 orang"], "12 × 30 = 360. 360 : 20 = 18 pekerja, jadi tambahan 6 orang."),
      K("Sebuah mobil menempuh suatu jarak dalam 4 jam dengan kecepatan 60 km/jam. Bila kecepatannya 80 km/jam, waktu tempuhnya …", "3 jam", ["2,5 jam", "3,5 jam", "5 jam", "5,3 jam"], "Berbalik nilai: 60 × 4 = 80 × t, t = 3 jam."),
      K("Jarak dua kota pada peta berskala 1 : 250.000 adalah 6 cm. Jarak sebenarnya …", "15 km", ["1,5 km", "25 km", "150 km", "4,2 km"], "6 × 250.000 = 1.500.000 cm = 15 km."),
      K("Pekerjaan dijadwalkan selesai 18 hari oleh 10 orang. Setelah 6 hari, 2 orang berhenti. Sisa pekerjaan selesai dalam … hari lagi.", "15", ["12", "14", "16", "21"], "Total 180 orang-hari, sudah 60, sisa 120. 120 : 8 = 15 hari."),
      K("a : b = 2 : 3 dan b : c = 4 : 5. Bila c = 45, nilai a adalah …", "24", ["18", "20", "27", "30"], "a : b : c = 8 : 12 : 15. c = 45 berarti satu bagian = 3, maka a = 24."),
      K("Persediaan pakan cukup untuk 40 ekor ayam selama 15 hari. Bila ditambah 10 ekor, pakan itu cukup untuk …", "12 hari", ["10 hari", "11 hari", "13 hari", "18 hari"], "40 × 15 = 600. 600 : 50 = 12 hari."),
    ],
  },

  /* ------------------------------------------------------------------ 8 */
  {
    slug: "figural-9-kotak",
    judul: "Figural 9 Kotak",
    ringkas: "Konsep matriks 3 × 3, cara membaca pola per baris, kolom, dan diagonal, serta jenis perubahan: rotasi, jumlah, arsiran, posisi, dan penggabungan gambar.",
    menit: 20,
    isi: [
      H("Konsep figural 9 kotak"),
      P("Soal menampilkan sembilan kotak (3 baris × 3 kolom) dengan satu kotak kosong. Gambar di setiap kotak berubah mengikuti aturan tertentu. Tugasmu menemukan aturan itu lalu menentukan gambar pengisi kotak kosong."),
      H("Cara mengerjakan"),
      LANGKAH([
        ["Amati pola secara keseluruhan", "Apa yang berubah: bentuk, jumlah, arah, warna, atau posisi?"],
        ["Cek baris dulu, lalu kolom", "Sebagian besar soal berpola per baris (kiri ke kanan)"],
        ["Bila baris dan kolom tidak cocok, cek diagonal atau urutan zig-zag", "Kadang pola berlanjut dari kotak 1 sampai 9"],
        ["Pisahkan unsur gambar", "Satu gambar bisa punya dua aturan sekaligus, misalnya bentuk berputar dan jumlahnya bertambah"],
        ["Gunakan pola untuk mengisi kotak yang ditanyakan", "Coret pilihan yang melanggar salah satu aturan"],
      ]),
      H("Jenis perubahan yang sering muncul"),
      TABEL("Jenis pola", ["Pola", "Ciri"], [
        ["Rotasi", "Gambar berputar tetap 45°, 90°, atau 180° searah/berlawanan jarum jam"],
        ["Jumlah", "Banyak unsur bertambah atau berkurang tetap"],
        ["Arsiran/warna", "Setiap baris memuat satu gambar kosong, satu penuh, satu arsir"],
        ["Posisi", "Unsur kecil berpindah mengelilingi kotak"],
        ["Penggabungan", "Gambar kolom 1 digabung kolom 2 menjadi kolom 3; bagian yang sama bisa hilang"],
        ["Bentuk unik per baris", "Setiap baris dan kolom memuat tiga bentuk berbeda (seperti sudoku)"],
      ]),
      FIG("Contoh 1 · Rotasi 45° searah jarum jam", { grid: [panah(0), panah(45), panah(90), panah(135), panah(180), panah(225), panah(270), panah(315), null] }, "Panah berputar 45° setiap kotak dari kiri ke kanan, lalu berlanjut ke baris berikutnya. Kotak kesembilan kembali menghadap atas (360°)."),
      FIG("Contoh 2 · Jumlah dan bentuk", { grid: [sebaris("lingkaran", 1), sebaris("kotak", 1), sebaris("segitiga", 1), sebaris("lingkaran", 2), sebaris("kotak", 2), sebaris("segitiga", 2), sebaris("lingkaran", 3), sebaris("kotak", 3), null] }, "Kolom menentukan bentuk (lingkaran, kotak, segitiga) dan baris menentukan jumlah (1, 2, 3). Jawabannya tiga segitiga."),
      KOTAK("tips", "Kerjakan dengan manajemen waktu", "Figural termasuk soal yang memakan waktu. Bila dalam 60 detik pola belum terlihat, tandai dan lanjutkan dulu ke soal lain."),
    ],
    kuis: [
      K("Gambar yang tepat untuk mengisi kotak kosong adalah …", { fig: panah(0) }, [{ fig: panah(90) }, { fig: panah(180) }, { fig: panah(315) }, { fig: panah(45) }], "Panah berputar 45° searah jarum jam di setiap kotak. Setelah 315° berikutnya 360°, sama dengan menghadap atas.", { grid: [panah(0), panah(45), panah(90), panah(135), panah(180), panah(225), panah(270), panah(315), null] }),
      K("Gambar yang tepat untuk mengisi kotak kosong adalah …", { fig: sebaris("segitiga", 3) }, [{ fig: sebaris("segitiga", 2) }, { fig: sebaris("kotak", 3) }, { fig: sebaris("lingkaran", 3) }, { fig: sebaris("segitiga", 3, 1) }], "Kolom ketiga selalu segitiga kosong, dan baris ketiga berisi tiga unsur.", { grid: [sebaris("lingkaran", 1), sebaris("kotak", 1), sebaris("segitiga", 1), sebaris("lingkaran", 2), sebaris("kotak", 2), sebaris("segitiga", 2), sebaris("lingkaran", 3), sebaris("kotak", 3), null] }),
      K("Gambar yang tepat untuk mengisi kotak kosong adalah …", { fig: [{ k: "segitiga", x: 50, y: 50, s: 56, f: 0 }] }, [{ fig: [{ k: "segitiga", x: 50, y: 50, s: 56, f: 1 }] }, { fig: [{ k: "segitiga", x: 50, y: 50, s: 56, f: 2 }] }, { fig: [{ k: "kotak", x: 50, y: 50, s: 56, f: 0 }] }, { fig: [{ k: "lingkaran", x: 50, y: 50, s: 56, f: 0 }] }], "Setiap baris dan kolom memuat tiga bentuk berbeda (lingkaran, segitiga, kotak) dan tiga isian berbeda (kosong, penuh, arsir). Baris ketiga sudah punya kotak penuh dan lingkaran arsir, jadi yang kurang segitiga kosong.", {
        grid: [
          [{ k: "lingkaran", x: 50, y: 50, s: 56, f: 0 }], [{ k: "segitiga", x: 50, y: 50, s: 56, f: 1 }], [{ k: "kotak", x: 50, y: 50, s: 56, f: 2 }],
          [{ k: "segitiga", x: 50, y: 50, s: 56, f: 2 }], [{ k: "kotak", x: 50, y: 50, s: 56, f: 0 }], [{ k: "lingkaran", x: 50, y: 50, s: 56, f: 1 }],
          [{ k: "kotak", x: 50, y: 50, s: 56, f: 1 }], [{ k: "lingkaran", x: 50, y: 50, s: 56, f: 2 }], null,
        ],
      }),
    ],
  },

  /* ------------------------------------------------------------------ 9 */
  {
    slug: "figural",
    judul: "Figural (Serial, Analogi, Ketidaksamaan)",
    ringkas: "Tiga tipe soal gambar: figural serial, figural analogi, dan figural ketidaksamaan, ditambah aturan rotasi, pencerminan, dan jaring-jaring kubus.",
    menit: 20,
    isi: [
      H("Mengenal tes figural"),
      P("Tes figural menguji penalaran visual: kemampuan melihat aturan perubahan gambar. Di SKD, tipe yang paling sering keluar adalah serial (melanjutkan urutan), analogi (hubungan dua pasang gambar), dan ketidaksamaan (mencari gambar yang berbeda sendiri)."),
      H("Figural serial"),
      P("Rangkaian gambar berubah dengan aturan tetap. Tentukan gambar berikutnya."),
      FIG("Contoh · Titik berpindah searah jarum jam", { baris: [titikDi("kiriAtas"), titikDi("kananAtas"), titikDi("kananBawah"), titikDi("kiriBawah"), null] }, "Titik berpindah satu sudut searah jarum jam. Gambar berikutnya: titik kembali ke kiri atas."),
      H("Figural analogi"),
      P("Hubungan gambar pertama dan kedua harus sama dengan hubungan gambar ketiga dan jawaban. Perhatikan perubahan ukuran, warna, jumlah, arah, dan posisi."),
      FIG("Contoh · Ukuran mengecil dan warna menjadi penuh", { baris: [[{ k: "lingkaran", x: 50, y: 50, s: 70 }], [{ k: "lingkaran", x: 50, y: 50, s: 30, f: 1 }], [{ k: "kotak", x: 50, y: 50, s: 66 }], null] }, "Lingkaran besar kosong menjadi lingkaran kecil penuh. Maka kotak besar kosong menjadi kotak kecil penuh."),
      H("Figural ketidaksamaan"),
      P("Dari beberapa gambar, empat mengikuti satu aturan dan satu melanggar. Cari aturan bersama: jumlah sisi, jumlah titik, arah, simetri, atau hasil rotasi."),
      FIG("Contoh · Jumlah titik sama dengan jumlah sisi", { baris: [bentukDenganTitik("segitiga", 3), bentukDenganTitik("kotak", 4), [...poligon(5), ...[[38, 42], [62, 42], [65, 62], [35, 62], [50, 55]].map(([x, y]) => ({ k: "titik", x, y, s: 8 }))], bentukDenganTitik("kotak", 3)] }, "Tiga gambar pertama memiliki titik sebanyak sisi bangunnya. Gambar keempat (kotak dengan tiga titik) berbeda."),
      H("Rotasi, cermin, dan kubus"),
      TABEL("Aturan yang perlu diingat", ["Konsep", "Aturan"], [
        ["Rotasi", "Bentuk tidak berubah, hanya arahnya. Rotasi 180° sama dengan dua kali 90°"],
        ["Pencerminan", "Kiri dan kanan tertukar. Gambar hasil cermin tidak bisa didapat hanya dengan memutar gambar asli (kecuali gambar simetris)"],
        ["Jaring-jaring kubus", "Sisi yang berhadapan tidak pernah bersebelahan pada kubus jadi. Pada jaring-jaring berbentuk salib, sisi yang dipisahkan satu persegi di garis lurus akan berhadapan"],
      ]),
      KOTAK("tips", "Cara cepat soal ketidaksamaan", "Putar semua gambar di kepala ke arah yang sama. Yang tidak bisa disamakan dengan rotasi biasanya adalah hasil pencerminan, dan itulah jawabannya."),
    ],
    kuis: [
      K("Gambar berikutnya dari rangkaian di atas adalah …", { fig: titikDi("kiriAtas") }, [{ fig: titikDi("kananAtas") }, { fig: titikDi("kananBawah") }, { fig: titikDi("kiriBawah") }, { fig: [{ k: "kotak", x: 50, y: 50, s: 76 }, { k: "titik", x: 50, y: 50, s: 14 }] }], "Titik berpindah searah jarum jam dari kiri atas, kanan atas, kanan bawah, kiri bawah, lalu kembali ke kiri atas.", { baris: [titikDi("kiriAtas"), titikDi("kananAtas"), titikDi("kananBawah"), titikDi("kiriBawah"), null] }),
      K("Gambar berikutnya dari rangkaian di atas adalah …", { fig: poligon(7) }, [{ fig: poligon(6) }, { fig: poligon(8) }, { fig: poligon(7, 1) }, { fig: [{ k: "lingkaran", x: 50, y: 50, s: 62 }] }], "Jumlah sisi bertambah satu: 3, 4, 5, 6, sehingga berikutnya segi tujuh tanpa isian.", { baris: [poligon(3), poligon(4), poligon(5), poligon(6), null] }),
      K("Lingkaran besar kosong berubah menjadi lingkaran kecil penuh. Dengan aturan yang sama, kotak besar kosong berubah menjadi …", { fig: [{ k: "kotak", x: 50, y: 50, s: 30, f: 1 }] }, [{ fig: [{ k: "kotak", x: 50, y: 50, s: 66, f: 1 }] }, { fig: [{ k: "kotak", x: 50, y: 50, s: 30 }] }, { fig: [{ k: "lingkaran", x: 50, y: 50, s: 30, f: 1 }] }, { fig: [{ k: "kotak", x: 50, y: 50, s: 66, f: 2 }] }], "Dua perubahan terjadi sekaligus: ukuran mengecil dan isian menjadi penuh.", { baris: [[{ k: "lingkaran", x: 50, y: 50, s: 70 }], [{ k: "lingkaran", x: 50, y: 50, s: 30, f: 1 }], [{ k: "kotak", x: 50, y: 50, s: 66 }], null] }),
      K("Gambar yang berbeda dari yang lain adalah …", "Gambar 4", ["Gambar 1", "Gambar 2", "Gambar 3", "Semua sama"], "Gambar 1–3 memiliki jumlah titik sama dengan jumlah sisinya. Gambar 4 adalah kotak (4 sisi) dengan 3 titik.", { baris: [bentukDenganTitik("segitiga", 3), bentukDenganTitik("kotak", 4), bentukDenganTitik("segitiga", 3), bentukDenganTitik("kotak", 3)], nomor: true }),
      K("Pada jaring-jaring kubus berbentuk salib, sisi yang berhadapan pada kubus jadi adalah sisi yang …", "Dipisahkan tepat satu persegi dalam satu garis lurus", ["Saling bersebelahan", "Berada di ujung dua lengan yang berbeda", "Berbagi satu titik sudut", "Selalu berada di baris paling bawah"], "Dua persegi yang dipisahkan satu persegi pada garis lurus akan saling berhadapan setelah dilipat."),
    ],
  },

  /* ------------------------------------------------------------------ 10 */
  {
    slug: "penalaran-analitis",
    judul: "Penalaran Analitis",
    ringkas: "Menyusun urutan dan jadwal, duduk melingkar, menempati posisi bernomor, serta membedakan pernyataan yang pasti benar, mungkin benar, dan pasti salah.",
    menit: 25,
    isi: [
      H("Ciri soal penalaran analitis"),
      P("Soal memberikan sekumpulan syarat, lalu menanyakan susunan yang mungkin atau pernyataan yang pasti benar. Soal ini menguji ketelitian membaca syarat, bukan hitungan."),
      LANGKAH([
        ["Tulis semua syarat dalam bentuk singkat", "Contoh: C = 3; A ≠ ujung; D-B berdampingan"],
        ["Mulai dari syarat yang paling pasti", "Posisi tetap atau syarat \"tepat di\" lebih dulu"],
        ["Buat tabel atau diagram", "Kursi bernomor, garis waktu, atau lingkaran"],
        ["Tuliskan semua kemungkinan yang tersisa", "Bisa lebih dari satu susunan"],
        ["Jawab sesuai jenis pertanyaan", "Pasti benar harus berlaku di semua susunan; mungkin benar cukup di satu susunan"],
      ]),
      H("Tipe 1 · Urutan dan jadwal"),
      P("Contoh syarat: \"R dikunjungi sebelum P\", \"S dikunjungi hari Rabu\", \"Q tidak dikunjungi hari Senin\". Gambar garis Senin–Kamis lalu isi dari syarat yang pasti."),
      H("Tipe 2 · Duduk melingkar"),
      POIN("Aturan penting", [
        "Tentukan dulu arah kanan-kiri: bila semua menghadap ke pusat meja, kanan seseorang adalah arah berlawanan jarum jam dari sudut pandang atas",
        "Berhadapan berarti berseberangan tepat di meja (untuk jumlah kursi genap)",
        "Mulai dari orang yang syaratnya paling banyak",
        "Pada meja bundar, posisi orang pertama bebas; yang penting posisi relatif terhadapnya",
      ]),
      H("Tipe 3 · Menempati posisi bernomor"),
      P("Kursi, rumah, atau loker bernomor 1 sampai n dalam satu baris. Tuliskan kotak bernomor lalu isi sesuai syarat seperti \"dipisahkan dua kursi\" (berarti ada dua kursi di antara mereka) atau \"bersebelahan\"."),
      KOTAK("awas", "Baca kata kuncinya dengan teliti", "\"Dipisahkan satu kursi\" berarti ada satu kursi di antara mereka. \"Tepat di sebelah kanan\" berbeda dengan \"di sebelah kanan\" (yang bisa berjarak). \"Tidak bersebelahan\" bukan berarti berjauhan di ujung."),
    ],
    kuis: [
      K("Lima orang (A, B, C, D, E) duduk di kursi bernomor 1–5 dalam satu baris. C duduk di kursi 3. A tidak duduk di ujung. B duduk tepat di sebelah kanan D (nomor kursi B satu lebih besar dari D). E tidak bersebelahan dengan C. Pernyataan yang pasti benar adalah …", "A duduk bersebelahan dengan C", ["E duduk di kursi 1", "B duduk di kursi 5", "B duduk bersebelahan dengan C", "D duduk bersebelahan dengan A"], "Ada dua susunan: E-A-C-D-B atau D-B-C-A-E. Pada keduanya A berada di kursi 2 atau 4, selalu bersebelahan dengan C."),
      K("Dari soal sebelumnya, jika E duduk di kursi 5, orang yang duduk di kursi 2 adalah …", "B", ["A", "C", "D", "E"], "Bila E di kursi 5, susunannya D-B-C-A-E."),
      K("Empat kota (P, Q, R, S) dikunjungi Senin sampai Kamis, satu kota per hari. R dikunjungi sebelum P. S dikunjungi hari Rabu. Q tidak dikunjungi hari Senin. Pernyataan yang pasti benar adalah …", "R dikunjungi hari Senin", ["P dikunjungi hari Kamis", "Q dikunjungi hari Selasa", "P dikunjungi hari Selasa", "Q dikunjungi hari Kamis"], "Q hanya bisa Selasa atau Kamis. Dalam kedua kemungkinan, hari Senin tersisa untuk R karena R harus sebelum P."),
      K("Dari soal sebelumnya, jika Q dikunjungi hari Kamis, P dikunjungi hari …", "Selasa", ["Senin", "Rabu", "Kamis", "Tidak dapat ditentukan"], "Senin dan Selasa tersisa untuk R dan P. Karena R sebelum P, P hari Selasa."),
      K("\"Rina dan Sari dipisahkan dua kursi\" pada deretan kursi bernomor berarti …", "Ada dua kursi di antara Rina dan Sari", ["Rina dan Sari bersebelahan", "Nomor kursi mereka selisih dua", "Mereka duduk di kursi 1 dan 2", "Rina duduk dua kursi di depan Sari"], "Dipisahkan dua kursi berarti nomor kursinya berselisih tiga, misalnya kursi 1 dan 4."),
    ],
  },

  /* ------------------------------------------------------------------ 11 */
  {
    slug: "tabel",
    judul: "Analisis Tabel",
    ringkas: "Membaca data tabel, menghitung persentase perubahan, rata-rata, rasio, dan mengurutkan data dengan cepat.",
    menit: 15,
    isi: [
      H("Membaca tabel dengan cepat"),
      LANGKAH([
        ["Baca judul, satuan, dan keterangan", "Data dalam ribu, juta, atau persen? Satuan yang terlewat adalah penyebab salah paling umum"],
        ["Baca pertanyaannya", "Yang ditanya kenaikan absolut, persentase, rata-rata, atau urutan?"],
        ["Ambil hanya data yang diperlukan", "Tidak perlu menghitung seluruh tabel"],
        ["Taksir sebelum menghitung", "Pilihan jawaban sering berbeda jauh sehingga cukup ditaksir"],
      ]),
      RUMUS("Rumus yang paling sering dipakai", [
        ["Persentase perubahan = (baru − lama) : lama × 100%", "120 → 150 naik 30 : 120 = 25%"],
        ["Rata-rata = jumlah data : banyak data", "(120 + 150 + 135 + 180) : 4 = 146,25"],
        ["Porsi = bagian : total × 100%", "Kontribusi satu produk terhadap total penjualan"],
        ["Rasio", "Sederhanakan dengan FPB: 150 : 180 = 5 : 6"],
      ]),
      KOTAK("awas", "Kenaikan terbesar belum tentu persentase terbesar", "Naik 30 dari 120 (25%) lebih kecil persentasenya daripada naik 20 dari 50 (40%). Bedakan pertanyaan tentang selisih dan persentase."),
      TABEL("Contoh tabel · Penjualan unit (data latihan)", ["Bulan", "Januari", "Februari", "Maret", "April"], [["Penjualan", "120", "150", "135", "180"]]),
    ],
    kuis: [
      K("Berdasarkan tabel penjualan di atas, persentase kenaikan penjualan dari Januari ke Februari adalah …", "25%", ["20%", "30%", "15%", "125%"], "(150 − 120) : 120 × 100% = 25%.", { tabel: { kolom: ["Bulan", "Jan", "Feb", "Mar", "Apr"], baris: [["Penjualan (unit)", "120", "150", "135", "180"]] } }),
      K("Rata-rata penjualan selama empat bulan tersebut adalah …", "146,25 unit", ["145 unit", "146 unit", "147,5 unit", "150 unit"], "(120 + 150 + 135 + 180) : 4 = 585 : 4 = 146,25.", { tabel: { kolom: ["Bulan", "Jan", "Feb", "Mar", "Apr"], baris: [["Penjualan (unit)", "120", "150", "135", "180"]] } }),
      K("Persentase penurunan penjualan dari Februari ke Maret adalah …", "10%", ["15%", "11,1%", "9%", "12,5%"], "(150 − 135) : 150 × 100% = 10%.", { tabel: { kolom: ["Bulan", "Jan", "Feb", "Mar", "Apr"], baris: [["Penjualan (unit)", "120", "150", "135", "180"]] } }),
      K("Bulan dengan persentase kenaikan tertinggi dibanding bulan sebelumnya adalah …", "April", ["Februari", "Maret", "Januari", "Februari dan April sama"], "Februari naik 25%, Maret turun 10%, April naik 45 : 135 ≈ 33,3%.", { tabel: { kolom: ["Bulan", "Jan", "Feb", "Mar", "Apr"], baris: [["Penjualan (unit)", "120", "150", "135", "180"]] } }),
    ],
  },
];
