import { H, P, POIN, KOTAK, LANGKAH, TABEL, K } from "./_blok.js";

/**
 * Materi Tes Karakteristik Pribadi (TKP). Ditulis sendiri oleh Workly.
 * Di latihan, pilihan pertama (o[0]) adalah sikap bernilai 5; pembahasan
 * menjelaskan urutan sikap lainnya.
 */
const PENILAIAN = KOTAK(
  "fakta",
  "Cara penilaian TKP",
  "Setiap pilihan bernilai 1 sampai 5 dan tidak ada nilai nol kecuali soal tidak dijawab. Di latihan ini, jawaban yang dianggap benar adalah sikap bernilai 5; pembahasan menjelaskan mengapa pilihan lain bernilai lebih rendah.",
);

export default [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "pelayanan-publik",
    judul: "Pelayanan Publik",
    ringkas: "Dasar hukum dan asas pelayanan publik, indikator sikap yang dinilai, nilai BerAKHLAK, serta pola memilih jawaban bernilai tertinggi.",
    menit: 20,
    isi: [
      H("Pengertian pelayanan publik"),
      P("Menurut UU No. 25 Tahun 2009, pelayanan publik adalah kegiatan dalam rangka pemenuhan kebutuhan pelayanan sesuai peraturan perundang-undangan bagi setiap warga negara dan penduduk atas barang, jasa, dan/atau pelayanan administratif yang disediakan penyelenggara pelayanan publik."),
      TABEL("Asas pelayanan publik (UU 25/2009)", ["Asas", "Wujud sikap"], [
        ["Kepentingan umum", "Mendahulukan kepentingan masyarakat di atas kepentingan pribadi"],
        ["Kepastian hukum", "Melayani sesuai prosedur dan standar pelayanan"],
        ["Kesamaan hak", "Tidak membedakan suku, agama, golongan, status sosial"],
        ["Keseimbangan hak dan kewajiban", "Petugas dan masyarakat sama-sama menjalankan kewajiban"],
        ["Profesional", "Kompeten di bidang tugasnya"],
        ["Partisipatif", "Membuka ruang masukan dan pengaduan"],
        ["Persamaan perlakuan / tidak diskriminatif", "Semua dilayani dengan standar yang sama"],
        ["Keterbukaan", "Informasi biaya, waktu, dan syarat dapat diakses"],
        ["Akuntabilitas", "Proses pelayanan dapat dipertanggungjawabkan"],
        ["Fasilitas dan perlakuan khusus bagi kelompok rentan", "Mendahulukan lansia, penyandang disabilitas, ibu hamil"],
        ["Ketepatan waktu", "Selesai sesuai janji layanan"],
        ["Kecepatan, kemudahan, keterjangkauan", "Proses ringkas dan tidak berbelit"],
      ]),
      H("Indikator sikap yang dinilai"),
      TABEL("Indikator dan contoh sikap bernilai tinggi", ["Indikator", "Sikap bernilai tinggi"], [
        ["Berorientasi pada pelayanan", "Proaktif menawarkan bantuan, mendengarkan keluhan sampai tuntas"],
        ["Berorientasi pada kualitas", "Memastikan hasil layanan tepat dan memuaskan, mau memperbaiki proses"],
        ["Responsif", "Cepat menanggapi kebutuhan dan keluhan, tidak menunda"],
        ["Tidak diskriminatif", "Melayani sesuai antrean dan aturan, tidak mendahulukan kenalan"],
        ["Kesadaran akan keselamatan kerja", "Mematuhi prosedur keselamatan dan menjaga kenyamanan pengguna layanan"],
      ]),
      H("Nilai dasar ASN BerAKHLAK"),
      TABEL("Core values ASN", ["Nilai", "Makna singkat"], [
        ["Berorientasi Pelayanan", "Memahami dan memenuhi kebutuhan masyarakat dengan ramah dan solutif"],
        ["Akuntabel", "Jujur, bertanggung jawab, cermat, disiplin, berintegritas"],
        ["Kompeten", "Terus belajar dan mengembangkan kemampuan"],
        ["Harmonis", "Menghargai perbedaan dan membangun lingkungan kerja yang kondusif"],
        ["Loyal", "Setia kepada Pancasila, UUD 1945, NKRI, dan pemerintahan yang sah; menjaga nama baik instansi"],
        ["Adaptif", "Cepat menyesuaikan diri dengan perubahan dan berinovasi"],
        ["Kolaboratif", "Membangun kerja sama yang sinergis"],
      ]),
      H("Pola memilih jawaban"),
      LANGKAH([
        ["Selesaikan masalah, bukan menghindar", "Pilihan yang menuntaskan masalah pengguna layanan bernilai paling tinggi"],
        ["Tetap sesuai prosedur", "Membantu dengan melanggar aturan (misalnya menyerobot antrean) bernilai rendah"],
        ["Utamakan kepentingan publik", "Kepentingan pribadi atau kenyamanan diri bernilai lebih rendah"],
        ["Ramah dan empatik", "Menghadapi warga yang marah dengan tenang dan solutif"],
        ["Melibatkan atasan bila memang di luar wewenang", "Melapor ke atasan bernilai tinggi hanya bila masalah di luar kewenangan; bila bisa diselesaikan sendiri, selesaikan dulu"],
      ]),
      PENILAIAN,
    ],
    kuis: [
      K("Seorang warga lanjut usia datang ke loket tanpa membawa salah satu dokumen persyaratan. Ia datang jauh dari desa. Sikap Anda …", "Menjelaskan dokumen yang kurang dan membantu mencari cara tercepat melengkapinya hari itu", ["Memproses permohonannya tanpa dokumen itu karena alasan kemanusiaan", "Meminta ia kembali besok dengan membawa dokumen yang lengkap", "Mencatat kontaknya dan berjanji menghubungi bila ada kebijakan khusus", "Meminta rekan di loket lain membantu menjelaskan persyaratannya"], "Nilai 5: tetap sesuai aturan sambil proaktif membantu kelompok rentan. Memproses tanpa syarat melanggar prosedur (nilai rendah). Menyuruh kembali besok sesuai aturan tetapi tidak solutif (nilai 3). Menyerahkan ke rekan menghindari tanggung jawab (nilai 2)."),
      K("Antrean sangat panjang dan seorang kenalan Anda meminta didahulukan. Sikap Anda …", "Menolak dengan sopan dan memintanya mengikuti antrean seperti warga lain", ["Mendahulukannya karena urusannya hanya sebentar", "Melayaninya di luar loket agar tidak terlihat warga lain", "Meminta rekan di loket lain untuk mendahulukannya", "Mengabaikan permintaannya dan terus melayani antrean"], "Kesamaan hak dan tidak diskriminatif adalah asas pelayanan publik. Mengabaikan tanpa penjelasan tetap adil tetapi kurang santun, sehingga nilainya di bawah menolak dengan sopan."),
      K("Seorang warga marah karena layanannya terlambat akibat gangguan sistem. Sikap Anda …", "Meminta maaf, menjelaskan penyebabnya, dan menawarkan alternatif layanan", ["Menjelaskan bahwa gangguan sistem bukan kesalahan petugas loket", "Mempersilakannya menunggu sampai sistem kembali normal", "Mengarahkannya ke kotak pengaduan agar keluhannya tercatat", "Memanggil petugas keamanan agar suasana tetap tertib"], "Responsif dan solutif bernilai tertinggi. Membela diri atau sekadar menyuruh menunggu tidak menyelesaikan kebutuhan warga."),
      K("Anda menemukan bahwa alur layanan di unit Anda membuat warga harus bolak-balik ke tiga loket. Sikap Anda …", "Menyusun usulan penyederhanaan alur dan mengajukannya kepada atasan", ["Menyesuaikan alur di loket sendiri tanpa menunggu persetujuan atasan", "Membiarkan karena alur tersebut sudah menjadi ketentuan unit", "Menyampaikan keluhan warga tersebut dalam obrolan dengan rekan kerja", "Menunggu evaluasi tahunan untuk menyampaikan masalah ini"], "Berorientasi pada kualitas dilakukan melalui jalur resmi dan berbasis data. Mengubah sendiri tanpa izin melanggar prosedur; menunggu evaluasi tahunan kurang responsif."),
      K("Saat melayani, Anda melihat kabel listrik terkelupas di dekat kursi tunggu warga. Sikap Anda …", "Segera mengamankan area itu dan melaporkannya ke bagian sarana untuk diperbaiki", ["Memperbaikinya sendiri dengan selotip agar cepat selesai", "Memperingatkan warga yang duduk di dekatnya agar berhati-hati", "Mencatatnya untuk dilaporkan dalam rapat mingguan", "Membiarkannya karena perbaikan sarana bukan tugas Anda"], "Kesadaran keselamatan kerja: tindakan cepat mengamankan dan melapor ke pihak berwenang. Memperbaiki sendiri tanpa keahlian berbahaya; memperingatkan saja belum menghilangkan risikonya."),
    ],
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "profesionalisme",
    judul: "Profesionalisme",
    ringkas: "Pengertian profesionalisme, indikator integritas, disiplin, tanggung jawab, kompetensi, dan objektivitas, serta contoh sikap bernilai tinggi.",
    menit: 15,
    isi: [
      H("Pengertian profesionalisme"),
      P("Profesionalisme adalah mutu, kualitas, dan perilaku yang menjadi ciri seorang profesional: menguasai bidang tugasnya, bekerja sesuai standar dan aturan, serta bertanggung jawab atas hasil kerjanya. Bagi ASN, profesionalisme diwujudkan dalam kerja yang tuntas, objektif, dan bebas dari kepentingan pribadi."),
      H("Indikator yang dinilai"),
      TABEL("Indikator profesionalisme", ["Indikator", "Sikap bernilai tinggi"], [
        ["Integritas", "Jujur, menolak suap, tidak memanipulasi data"],
        ["Disiplin", "Tepat waktu, mematuhi aturan, menyelesaikan tugas sesuai tenggat"],
        ["Tanggung jawab", "Mengakui kesalahan, memperbaikinya, dan tidak melempar kesalahan"],
        ["Kompetensi dan semangat belajar", "Meningkatkan kemampuan untuk tugas baru, meminta umpan balik"],
        ["Objektif dan netral", "Memutuskan berdasarkan data dan aturan, bukan kedekatan atau tekanan"],
        ["Kerja tuntas dan berkualitas", "Memeriksa ulang hasil kerja dan tidak puas dengan hasil asal jadi"],
        ["Mengutamakan tugas kantor", "Memisahkan urusan pribadi dan pekerjaan, tidak memakai fasilitas kantor untuk pribadi"],
      ]),
      H("Pola memilih jawaban"),
      POIN("Ciri jawaban bernilai 5", [
        "Menyelesaikan tugas sendiri sebaik mungkin, tidak bergantung pada orang lain",
        "Mengakui kesalahan dan langsung memperbaikinya",
        "Mau belajar hal baru saat diberi tugas di luar keahlian",
        "Netral dalam urusan politik praktis",
        "Mendahulukan tugas kantor tanpa mengabaikan tanggung jawab pribadi yang mendesak secara wajar",
      ]),
      KOTAK("awas", "Jebakan umum", "Pilihan yang terlihat \"setia kawan\" seperti menutupi kesalahan rekan atau menyelesaikan masalah diam-diam biasanya bernilai rendah karena tidak akuntabel."),
      PENILAIAN,
    ],
    kuis: [
      K("Anda diberi tugas baru di luar keahlian Anda dengan tenggat dua minggu. Sikap Anda …", "Menerima tugas dan segera mempelajari hal yang diperlukan, termasuk bertanya pada rekan yang ahli", ["Menerima tugas lalu meminta rekan yang ahli mengerjakan sebagian besar", "Menyampaikan kepada atasan bahwa tugas itu sebaiknya diberikan kepada yang ahli", "Menerima tugas dan mengerjakannya sebatas kemampuan yang ada", "Menerima tugas sambil meminta tambahan waktu sejak awal"], "Kompeten dan adaptif: mau belajar dan tetap bertanggung jawab atas tugas. Menolak atau melimpahkan pekerjaan bernilai rendah."),
      K("Anda menyadari laporan yang sudah dikirim ke atasan memuat kesalahan angka. Sikap Anda …", "Segera memberi tahu atasan dan mengirim laporan yang sudah diperbaiki", ["Memperbaiki file di arsip tanpa memberi tahu atasan", "Menunggu atasan bertanya sebelum menjelaskan kesalahannya", "Menjelaskan bahwa kesalahan berasal dari data unit lain", "Mencatat kesalahan itu agar tidak terulang di laporan berikutnya"], "Tanggung jawab dan akuntabilitas: mengakui dan memperbaiki secara terbuka. Mencatat untuk perbaikan berikutnya baik, tetapi laporan yang salah tetap beredar."),
      K("Menjelang pemilu, rekan kerja mengajak Anda ikut kampanye salah satu calon pada jam kerja. Sikap Anda …", "Menolak karena ASN wajib netral dan jam kerja untuk tugas kantor", ["Ikut sebentar saat jam istirahat agar tidak mengecewakan rekan", "Ikut di luar jam kerja asalkan tidak memakai seragam dinas", "Menolak tetapi membantu membagikan materi di grup pribadi", "Menolak dan menyarankan rekan mendukung calon yang lain"], "ASN wajib netral dari politik praktis kapan pun. Menyarankan calon lain pun melanggar netralitas."),
      K("Atasan meminta Anda mengubah data capaian agar terlihat memenuhi target. Sikap Anda …", "Menolak dengan sopan dan menawarkan analisis penyebab target meleset", ["Menuruti karena perintah atasan wajib dilaksanakan", "Mengubah sedikit agar selisihnya tidak terlalu mencolok", "Meminta perintah itu dituliskan sebelum melaksanakannya", "Melaporkan permintaan atasan itu di media sosial"], "Integritas: tidak memanipulasi data, tetapi tetap solutif. Meminta perintah tertulis tetap berujung manipulasi; media sosial bukan saluran resmi."),
      K("Pekerjaan Anda selesai lebih cepat dari jadwal. Sikap Anda …", "Memeriksa ulang kualitasnya, lalu menawarkan bantuan kepada tim", ["Langsung mengumpulkannya agar dinilai cepat oleh atasan", "Menyimpannya dan mengumpulkan tepat pada tenggat", "Memakai sisa waktu untuk mempelajari materi pelatihan pribadi", "Meminta izin pulang lebih awal karena tugas sudah selesai"], "Kerja tuntas dan berorientasi kualitas, ditambah inisiatif membantu tim. Mengembangkan diri bernilai cukup baik, tetapi belum memeriksa hasil kerja."),
    ],
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: "jejaring-kerja",
    judul: "Jejaring Kerja",
    ringkas: "Pengertian jejaring kerja, indikator kerja sama, membangun relasi, pengorganisasian, kepemimpinan, dan komunikasi, serta pola jawaban bernilai tinggi.",
    menit: 15,
    isi: [
      H("Pengertian jejaring kerja"),
      P("Jejaring kerja adalah kemampuan membangun dan memelihara hubungan kerja sama dengan pihak lain, baik di dalam maupun di luar organisasi, untuk mencapai tujuan bersama. Dalam TKP, aspek ini menilai cara kamu bekerja dalam tim, menghadapi perbedaan pendapat, dan memimpin."),
      H("Indikator yang dinilai"),
      TABEL("Indikator jejaring kerja", ["Indikator", "Sikap bernilai tinggi"], [
        ["Kerja sama", "Aktif berkontribusi, berbagi informasi, membantu anggota tim yang kesulitan"],
        ["Membangun relasi", "Mudah bergaul, menjaga hubungan baik dengan rekan, mitra, dan instansi lain"],
        ["Pengorganisasian", "Membagi tugas secara jelas dan adil, menyusun rencana dan jadwal"],
        ["Kepemimpinan", "Mengambil inisiatif, memotivasi tim, mengambil keputusan dengan musyawarah"],
        ["Komunikasi", "Menyampaikan pendapat dengan santun, mendengarkan, menyelesaikan konflik secara terbuka"],
      ]),
      H("Pola memilih jawaban"),
      POIN("Ciri jawaban bernilai 5", [
        "Mengutamakan tujuan tim di atas ego pribadi",
        "Menyelesaikan konflik dengan dialog langsung yang santun, bukan membiarkan atau membicarakan di belakang",
        "Membuka diri pada masukan dan ide orang lain",
        "Mau bekerja sama dengan siapa saja, termasuk rekan yang kurang disukai",
        "Menjalin kerja sama lintas unit atau instansi untuk menyelesaikan tugas",
      ]),
      PENILAIAN,
    ],
    kuis: [
      K("Sebagai ketua tim, Anda melihat ada anggota yang jarang berkontribusi sehingga pekerjaan tertunda. Sikap Anda …", "Mengajaknya bicara empat mata untuk mengetahui kendalanya", ["Mengambil alih bagiannya agar pekerjaan tim cepat selesai", "Melaporkannya kepada atasan agar diberi teguran", "Mengingatkannya dalam rapat tim agar anggota lain juga memahami", "Membagi ulang tugasnya kepada anggota yang lebih aktif"], "Kepemimpinan dan komunikasi: mencari akar masalah bersama. Melapor ke atasan dilakukan bila upaya ini tidak berhasil."),
      K("Anda ditempatkan dalam tim bersama rekan yang pernah berselisih dengan Anda. Sikap Anda …", "Bekerja sama secara profesional dan fokus pada tujuan tim", ["Meminta atasan memindahkan Anda ke tim lain", "Bekerja sama seperlunya dan berkomunikasi lewat ketua tim", "Menyelesaikan bagian Anda sendiri tanpa banyak berkoordinasi", "Meminta anggota lain menjadi penengah sebelum mulai bekerja"], "Mau bekerja sama dengan siapa saja dan memisahkan urusan pribadi dari pekerjaan."),
      K("Unit Anda membutuhkan data dari instansi lain untuk menyelesaikan laporan. Sikap Anda …", "Menghubungi instansi tersebut lewat jalur resmi dan memantaunya", ["Menunggu instansi tersebut mengirimkan data sesuai jadwal mereka", "Memakai data tahun lalu sebagai perkiraan sementara", "Meminta atasan yang menghubungi pimpinan instansi tersebut", "Mencari data serupa dari pemberitaan media"], "Membangun jejaring lintas instansi secara proaktif dan resmi."),
      K("Dalam rapat, usulan Anda ditolak dan tim memilih usulan rekan lain. Sikap Anda …", "Menerima keputusan dan mendukung pelaksanaan usulan yang terpilih", ["Menerima keputusan tetapi menyiapkan usulan sendiri sebagai cadangan", "Meminta rapat lanjutan untuk membahas ulang usulan Anda", "Menerima keputusan dan menunggu arahan tugas berikutnya", "Menyampaikan kelemahan usulan terpilih kepada atasan"], "Menghormati hasil musyawarah dan aktif mendukung tujuan tim."),
    ],
  },

  /* ------------------------------------------------------------------ 4 */
  {
    slug: "teknologi-informasi",
    judul: "Teknologi Informasi dan Komunikasi",
    ringkas: "Indikator pemanfaatan TIK dalam bekerja, mengikuti perkembangan teknologi, keamanan data, etika bermedia sosial, dan SPBE.",
    menit: 15,
    isi: [
      H("Mengapa TIK dinilai"),
      P("Pemerintah menerapkan Sistem Pemerintahan Berbasis Elektronik (SPBE) agar layanan lebih cepat, transparan, dan efisien. ASN dituntut mampu memanfaatkan teknologi untuk bekerja dan melayani, sekaligus menjaga keamanan data."),
      H("Indikator yang dinilai"),
      TABEL("Indikator TIK", ["Indikator", "Sikap bernilai tinggi"], [
        ["Pencarian informasi", "Mencari informasi dari sumber terpercaya dan memverifikasinya"],
        ["Mengikuti perkembangan teknologi", "Terbuka pada aplikasi dan sistem baru yang diterapkan instansi"],
        ["Aktif mempelajari teknologi terbaru", "Belajar mandiri atau ikut pelatihan saat menemui teknologi baru"],
        ["Memanfaatkan TIK untuk kinerja", "Menggunakan aplikasi untuk mempercepat dan merapikan pekerjaan"],
        ["Keamanan dan etika", "Menjaga kerahasiaan data, kata sandi, dan bijak bermedia sosial"],
      ]),
      H("Keamanan data dan etika digital"),
      POIN("Hal yang harus dijaga", [
        "Tidak membagikan kata sandi atau kode OTP kepada siapa pun, termasuk yang mengaku petugas",
        "Waspada tautan mencurigakan (phishing) dan memeriksa alamat pengirim",
        "Tidak mengunggah dokumen rahasia instansi ke media sosial atau penyimpanan pribadi yang tidak resmi",
        "Memeriksa kebenaran informasi sebelum membagikan; hoaks dan ujaran kebencian dapat melanggar UU ITE",
        "Menjaga etika komunikasi di grup kerja",
      ]),
      PENILAIAN,
    ],
    kuis: [
      K("Instansi Anda mulai memakai aplikasi persuratan elektronik, tetapi Anda belum terbiasa. Sikap Anda …", "Mempelajari panduannya dan bertanya pada rekan yang mahir", ["Tetap memakai surat manual sampai aplikasi wajib digunakan", "Meminta rekan yang mahir mengerjakan bagian elektroniknya", "Menunggu pelatihan resmi sebelum mulai memakainya", "Memakai aplikasi hanya untuk surat yang mendesak"], "Aktif mempelajari teknologi baru dan adaptif terhadap perubahan."),
      K("Anda menerima surel yang mengaku dari bagian TI dan meminta kata sandi akun kantor Anda. Sikap Anda …", "Tidak memberikannya dan melaporkan surel itu ke bagian TI", ["Memberikan kata sandi karena surel memakai logo instansi", "Mengabaikan surel itu dan menghapusnya", "Memberikan kata sandi lalu segera menggantinya", "Membalas surel untuk menanyakan identitas pengirim"], "Kata sandi tidak boleh dibagikan, dan upaya phishing perlu dilaporkan agar rekan lain tidak tertipu."),
      K("Anda membaca berita mengejutkan tentang kebijakan instansi Anda di media sosial. Sikap Anda …", "Memeriksa kebenarannya lewat sumber resmi instansi sebelum menanggapi", ["Membagikannya ke grup kantor agar rekan waspada", "Berkomentar membela instansi di unggahan tersebut", "Membagikannya dengan catatan bahwa beritanya belum pasti", "Menanyakan kebenarannya kepada rekan di grup percakapan"], "Pencarian informasi yang bertanggung jawab: verifikasi ke sumber resmi sebelum menyebarkan atau menanggapi."),
      K("Atasan meminta laporan bulanan dibuat lebih cepat. Sikap Anda …", "Membuat templat dan memanfaatkan rumus otomatis di aplikasi pengolah data", ["Lembur setiap akhir bulan untuk mengerjakannya secara manual", "Mengusulkan tambahan staf untuk membantu penyusunan laporan", "Meringkas isi laporan agar lebih cepat disusun", "Menyalin laporan bulan lalu lalu memperbarui angkanya"], "Memanfaatkan TIK untuk efisiensi tanpa mengurangi kualitas."),
    ],
  },

  /* ------------------------------------------------------------------ 5 */
  {
    slug: "sosial-budaya",
    judul: "Sosial Budaya",
    ringkas: "Indikator tanggap terhadap perbedaan budaya, empati, interaksi sosial, dan kemampuan beradaptasi di lingkungan baru.",
    menit: 15,
    isi: [
      H("Mengapa sosial budaya dinilai"),
      P("ASN bisa ditempatkan di seluruh Indonesia dan melayani masyarakat yang sangat beragam. Aspek ini menilai kemampuan beradaptasi, menghargai perbedaan, dan menjaga hubungan sosial yang harmonis."),
      H("Indikator yang dinilai"),
      TABEL("Indikator sosial budaya", ["Indikator", "Sikap bernilai tinggi"], [
        ["Tanggap terhadap perbedaan budaya", "Menghormati adat dan kebiasaan setempat, tidak memaksakan kebiasaan sendiri"],
        ["Empati", "Peka terhadap kesulitan orang lain dan tergerak membantu"],
        ["Interaksi sosial", "Mudah bergaul, aktif dalam kegiatan masyarakat, menjaga kerukunan"],
        ["Adaptasi", "Cepat menyesuaikan diri dengan lingkungan baru dan mempelajari budayanya"],
        ["Menghargai perbedaan pendapat", "Tidak memaksakan kehendak, mencari titik temu"],
      ]),
      POIN("Ciri jawaban bernilai 5", [
        "Belajar dan mengikuti kebiasaan baik di tempat baru",
        "Membantu tanpa membeda-bedakan latar belakang",
        "Menjadi penengah saat ada perbedaan pendapat",
        "Tidak menertawakan atau merendahkan budaya lain",
      ]),
      PENILAIAN,
    ],
    kuis: [
      K("Anda ditempatkan di daerah yang adat dan bahasanya berbeda dari daerah asal Anda. Sikap Anda …", "Mempelajari bahasa dan adat setempat serta aktif mengikuti kegiatan warga", ["Bergaul terutama dengan sesama pendatang agar cepat nyaman", "Mengikuti kegiatan warga bila diundang secara resmi", "Menjaga jarak agar tidak salah bersikap terhadap adat setempat", "Mengajukan mutasi bila dalam setahun belum bisa menyesuaikan diri"], "Adaptasi dan interaksi sosial yang aktif bernilai tertinggi."),
      K("Rekan kerja Anda baru saja kehilangan anggota keluarga. Sikap Anda …", "Menyampaikan belasungkawa dan menawarkan bantuan yang ia butuhkan", ["Mengirim pesan belasungkawa dan memberinya waktu sendiri", "Menunggu rekan yang lebih dekat dengannya untuk membantu", "Ikut mengumpulkan sumbangan yang diadakan kantor", "Tidak membahasnya agar ia tidak bertambah sedih"], "Empati yang diwujudkan dengan tindakan nyata. Ikut menyumbang baik, tetapi belum menawarkan bantuan langsung."),
      K("Dalam acara kantor, rekan dari daerah lain ditertawakan karena logat bicaranya. Sikap Anda …", "Mengingatkan rekan yang menertawakan dengan santun", ["Ikut tersenyum agar suasana acara tetap cair", "Diam saja lalu menghibur rekan itu setelah acara selesai", "Menyarankan rekan itu berlatih logat bahasa Indonesia baku", "Mengalihkan pembicaraan ke topik lain agar tawa berhenti"], "Tanggap terhadap perbedaan budaya dan menjaga kerukunan secara langsung."),
      K("Warga di tempat tugas Anda mengadakan kerja bakti pada hari libur. Sikap Anda …", "Ikut serta dan membantu sesuai kemampuan", ["Mengirim konsumsi sebagai pengganti kehadiran", "Ikut sebentar lalu pulang untuk beristirahat", "Ikut bila tidak ada acara keluarga", "Menunggu diajak langsung oleh ketua RT"], "Interaksi sosial dan kepedulian terhadap lingkungan."),
    ],
  },

  /* ------------------------------------------------------------------ 6 */
  {
    slug: "anti-radikalisme",
    judul: "Anti Radikalisme",
    ringkas: "Pengertian dan ciri radikalisme, indikator toleransi, nasionalisme, dialog, moderasi beragama, serta sikap terhadap ajakan dan konten radikal.",
    menit: 15,
    isi: [
      H("Pengertian radikalisme"),
      P("Dalam konteks TKP, radikalisme adalah paham yang menginginkan perubahan sosial dan politik secara drastis dengan cara kekerasan atau memaksakan kehendak, serta menolak Pancasila, UUD 1945, NKRI, dan Bhinneka Tunggal Ika."),
      POIN("Ciri paham radikal", [
        "Intoleran: tidak mau menghargai pendapat dan keyakinan orang lain",
        "Fanatik: merasa paling benar dan menganggap pihak lain salah",
        "Eksklusif: menutup diri dari masyarakat umum",
        "Revolusioner: cenderung memakai kekerasan untuk mencapai tujuan",
        "Anti-Pancasila dan anti-NKRI",
      ]),
      H("Indikator yang dinilai"),
      TABEL("Indikator anti radikalisme", ["Indikator", "Sikap bernilai tinggi"], [
        ["Sikap toleransi", "Menghormati perbedaan agama, suku, dan pendapat; tidak memaksakan keyakinan"],
        ["Memperkuat nasionalisme", "Setia pada Pancasila, UUD 1945, NKRI, dan Bhinneka Tunggal Ika"],
        ["Dialog dan komunikasi", "Menyelesaikan perbedaan lewat dialog damai, bukan kekerasan"],
        ["Kritis terhadap informasi", "Tidak mudah terprovokasi konten yang memecah belah dan melaporkannya"],
        ["Moderasi beragama", "Beragama secara moderat: komitmen kebangsaan, toleransi, antikekerasan, menghargai budaya lokal"],
      ]),
      H("Pola memilih jawaban"),
      POIN("Ciri jawaban bernilai 5", [
        "Menolak ajakan bergabung dengan kelompok yang anti-Pancasila",
        "Mengingatkan dan mengajak dialog orang di sekitar yang mulai terpapar",
        "Melaporkan konten atau kegiatan radikal kepada pihak berwenang melalui saluran resmi",
        "Tidak membalas kebencian dengan kebencian",
      ]),
      PENILAIAN,
    ],
    kuis: [
      K("Anda diajak teman bergabung dengan kelompok kajian yang menolak Pancasila dan pemerintahan yang sah. Sikap Anda …", "Menolak dan mengajak teman berdialog tentang Pancasila", ["Ikut sekali untuk mengetahui isi kajiannya secara langsung", "Menolak dengan halus tanpa membahas alasannya", "Menolak dan perlahan menjauhi teman tersebut", "Menyebarkan identitas anggota kelompok di media sosial"], "Setia pada Pancasila, mengedepankan dialog, dan melapor lewat jalur resmi. Media sosial bukan saluran yang tepat."),
      K("Di grup percakapan kantor, seorang anggota membagikan konten yang menghina agama tertentu. Sikap Anda …", "Mengingatkannya dan meminta admin menghapus konten itu", ["Membalas dengan konten yang membela agama tersebut", "Keluar dari grup agar tidak ikut terlibat masalah", "Membiarkannya karena mungkin hanya bercanda", "Menegurnya secara pribadi tanpa menghapus kontennya"], "Toleransi dan menghentikan konten yang memecah belah. Menegur pribadi baik, tetapi kontennya tetap beredar."),
      K("Tetangga Anda yang beragama lain akan merayakan hari besar keagamaannya. Sikap Anda …", "Menghormati dan ikut menjaga ketertiban selama perayaan", ["Bersikap biasa saja karena itu urusan mereka", "Meminta mereka menjaga agar perayaan tidak terlalu ramai", "Bepergian selama perayaan agar tidak canggung", "Menanyakan kepada pengurus RT apa yang sebaiknya dilakukan"], "Toleransi dan kerukunan antarumat beragama diwujudkan secara aktif."),
      K("Seorang rekan mulai sering menyebarkan pandangan bahwa kekerasan dibenarkan untuk mengubah negara. Sikap Anda …", "Mengajaknya berdiskusi dan melapor bila ia terus mengajak orang lain", ["Menjauhinya tanpa pernah membicarakan pandangannya", "Langsung melaporkannya ke polisi tanpa pernah berbicara dengannya", "Berdebat dengannya di depan rekan lain", "Menganggapnya sebagai opini pribadi yang perlu dihormati"], "Dialog diutamakan, disertai pelaporan bila mengarah pada ajakan berbahaya."),
    ],
  },
];
