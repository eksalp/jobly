/**
 * Bank soal Tes Karakteristik Pribadi (TKP) SKD CPNS.
 *
 * Kisi-kisi Kepmen PANRB 321/2024: pelayanan publik, jejaring kerja,
 * sosial budaya, teknologi informasi dan komunikasi, profesionalisme,
 * dan anti radikalisme. Soal ditulis sendiri oleh Workly.
 *
 * Setiap pilihan punya bobot 1–5 dan tidak ada jawaban bernilai nol
 * (kecuali tidak dijawab). Di bank ini o[0] bernilai 5, o[1] 4, o[2] 3,
 * o[3] 2, o[4] 1. Pilihan diacak saat ditampilkan.
 */
const K = (b, q, o, e) => ({ b, q, o, e });

const PEL = "Pelayanan publik";
const JEJ = "Jejaring kerja";
const SOS = "Sosial budaya";
const TIK = "Teknologi informasi";
const PRO = "Profesionalisme";
const RAD = "Anti radikalisme";

export const BANK_TKP = [
  // ---------------------------------------------------- Pelayanan publik
  K(PEL, "Seorang warga lanjut usia kebingungan mengisi formulir daring di kantor layanan, padahal antrean di loketmu cukup panjang. Sikap Anda …", [
    "Meminta rekan atau petugas pendamping membantunya mengisi formulir, sambil tetap melayani antrean",
    "Membantunya sebentar setelah antrean berkurang",
    "Memberikan panduan tertulis cara mengisi formulir",
    "Menyarankan ia datang lagi bersama anggota keluarga",
    "Memintanya menunggu sampai semua antrean selesai dilayani",
  ], "Respons terbaik memenuhi kebutuhan warga rentan tanpa mengorbankan layanan untuk warga lain. Menunda atau menyuruh kembali menurunkan kualitas pelayanan."),
  K(PEL, "Seorang warga marah karena berkasnya belum selesai melewati batas waktu yang dijanjikan. Sikap Anda …", [
    "Meminta maaf, memeriksa penyebab keterlambatan, lalu memberi kepastian waktu penyelesaian yang realistis",
    "Meminta maaf dan berjanji akan mempercepat prosesnya",
    "Menjelaskan bahwa keterlambatan terjadi karena banyaknya berkas",
    "Mengarahkannya ke bagian pengaduan",
    "Meminta warga bersabar karena semua berkas diproses berurutan",
  ], "Pelayanan publik yang baik mengakui masalah, mencari penyebabnya, dan memberi kepastian. Sekadar menjelaskan alasan atau melempar ke bagian lain tidak menyelesaikan masalah warga."),
  K(PEL, "Kerabat Anda meminta didahulukan dalam antrean layanan karena terburu-buru. Sikap Anda …", [
    "Menjelaskan dengan sopan bahwa semua warga dilayani sesuai nomor antrean",
    "Memintanya mengambil nomor antrean dan menunggu giliran",
    "Melayaninya di luar jam layanan agar tidak terlihat warga lain",
    "Meminta rekan lain yang melayaninya lebih dulu",
    "Mendahulukannya karena hanya sebentar",
  ], "Pelayanan publik harus adil dan tanpa diskriminasi. Mendahulukan kerabat, langsung atau lewat rekan, adalah perlakuan istimewa."),
  K(PEL, "Warga meminta informasi yang bukan wewenang unit Anda. Sikap Anda …", [
    "Menjelaskan unit yang berwenang beserta kontak atau lokasinya, dan bila memungkinkan membantu menghubungkannya",
    "Memberikan nomor telepon unit yang berwenang",
    "Menyampaikan bahwa hal itu bukan wewenang unit Anda dan menyarankan bertanya ke bagian informasi",
    "Menjawab sebisanya berdasarkan pengetahuan pribadi",
    "Menyampaikan bahwa Anda tidak tahu",
  ], "Walaupun bukan wewenangnya, pelayan publik memastikan warga sampai ke pihak yang tepat. Menjawab berdasarkan dugaan berisiko memberi informasi keliru."),
  K(PEL, "Kantor Anda menerima banyak keluhan tentang lamanya waktu tunggu layanan. Sebagai petugas, Anda …", [
    "Mencatat pola keluhan dan mengusulkan perbaikan alur layanan kepada atasan",
    "Bekerja lebih cepat agar antrean berkurang",
    "Menjelaskan kepada warga bahwa jumlah petugas terbatas",
    "Menunggu atasan menentukan langkah perbaikan",
    "Menganggapnya wajar karena kantor layanan memang ramai",
  ], "Keluhan adalah bahan perbaikan. Menganalisis pola dan mengusulkan perbaikan sistem lebih berdampak daripada sekadar bekerja lebih cepat."),
  K(PEL, "Seorang penyandang disabilitas netra datang untuk mengurus dokumen. Sikap Anda …", [
    "Menanyakan bantuan apa yang ia butuhkan, lalu mendampinginya sampai urusannya selesai",
    "Membacakan semua isi formulir dan membantu mengisinya",
    "Mendahulukannya dalam antrean",
    "Meminta pendampingnya untuk mengurus semua berkas",
    "Melayaninya seperti warga lain tanpa perlakuan khusus",
  ], "Layanan inklusif dimulai dengan menanyakan kebutuhan orang tersebut, bukan mengasumsikannya, lalu memberi pendampingan yang sesuai."),
  K(PEL, "Jam layanan sudah berakhir, tetapi masih ada seorang warga yang datang dari jauh dengan berkas lengkap. Sikap Anda …", [
    "Melayaninya bila prosesnya singkat dan aturan memungkinkan, atau memberi jadwal prioritas esok hari",
    "Menerima berkasnya dan memprosesnya keesokan hari",
    "Menyarankannya datang lebih pagi besok",
    "Memintanya mengirim berkas secara daring",
    "Menolak karena jam layanan sudah selesai",
  ], "Pelayan publik mempertimbangkan kondisi warga sambil tetap mengikuti aturan. Memberi solusi lebih baik daripada menolak begitu saja."),
  K(PEL, "Warga mengeluh di media sosial dan menyebut layanan di unit Anda lambat serta tidak ramah. Sikap Anda …", [
    "Menelusuri kejadiannya, menyampaikan permohonan maaf melalui kanal resmi, dan memperbaiki hal yang memang keliru",
    "Melaporkan unggahan itu kepada atasan agar ditindaklanjuti",
    "Membalas unggahan itu dengan penjelasan prosedur layanan",
    "Mengabaikannya karena belum tentu benar",
    "Meminta warga menghapus unggahan tersebut",
  ], "Kritik publik perlu ditanggapi secara resmi dan dijadikan bahan evaluasi. Meminta unggahan dihapus atau mengabaikannya merusak kepercayaan publik."),
  K(PEL, "Anda menemukan bahwa prosedur layanan di unit Anda meminta dokumen yang sebenarnya tidak diperlukan. Sikap Anda …", [
    "Mengusulkan penyederhanaan persyaratan kepada atasan disertai dasar aturannya",
    "Mendiskusikannya dengan rekan kerja terlebih dulu",
    "Tidak meminta dokumen itu kepada warga mulai sekarang",
    "Tetap memintanya sampai ada perubahan aturan resmi",
    "Mengikuti prosedur yang ada karena sudah berjalan lama",
  ], "Usulan perbaikan perlu melalui jalur resmi. Mengubah prosedur sendiri tanpa persetujuan berisiko, sedangkan diam saja membuat layanan tetap berbelit."),
  K(PEL, "Seorang warga meminta Anda menyelesaikan berkasnya lebih cepat dengan imbalan uang. Sikap Anda …", [
    "Menolak dengan tegas dan sopan, menjelaskan prosedur dan waktu layanan resmi",
    "Menolak dan menyarankan ia mengikuti jalur layanan cepat bila tersedia resmi",
    "Menolak tanpa memberi penjelasan",
    "Menyampaikan bahwa Anda akan memikirkannya",
    "Menerimanya karena memang bisa diselesaikan lebih cepat",
  ], "Imbalan di luar ketentuan adalah gratifikasi atau suap. Penolakan disertai penjelasan prosedur resmi adalah sikap paling tepat."),

  // ------------------------------------------------------ Jejaring kerja
  K(JEJ, "Unit Anda membutuhkan data dari instansi lain yang belum pernah bekerja sama dengan kantor Anda. Sikap Anda …", [
    "Menghubungi instansi tersebut melalui jalur resmi, menjelaskan kebutuhan, dan menawarkan kerja sama yang saling menguntungkan",
    "Mengirim surat permohonan data melalui atasan",
    "Mencari data serupa di internet",
    "Meminta bantuan kenalan yang bekerja di instansi tersebut secara pribadi",
    "Menunggu instansi tersebut mempublikasikan datanya",
  ], "Jejaring kerja dibangun secara resmi dan saling menguntungkan. Jalur pribadi berisiko melanggar tata kelola data."),
  K(JEJ, "Anda ditempatkan di tim baru yang anggotanya belum Anda kenal. Sikap Anda …", [
    "Berkenalan, mempelajari peran setiap anggota, dan mencari cara berkontribusi",
    "Memperkenalkan diri dan menunggu pembagian tugas",
    "Mengamati cara kerja tim terlebih dahulu sebelum terlibat",
    "Bekerja sendiri agar tidak merepotkan",
    "Berharap dipindahkan ke tim lama",
  ], "Membangun hubungan kerja secara aktif mempercepat adaptasi dan kolaborasi."),
  K(JEJ, "Rekan dari divisi lain meminta bantuan Anda menyelesaikan tugasnya yang mendesak, padahal pekerjaan Anda juga banyak. Sikap Anda …", [
    "Menyelesaikan pekerjaan prioritas sendiri dulu, lalu membantu sesuai kemampuan sambil berkoordinasi dengan atasan",
    "Membantunya sebisa mungkin setelah jam kerja",
    "Memberi saran cara menyelesaikannya tanpa ikut mengerjakan",
    "Menyarankannya meminta bantuan rekan lain",
    "Menolak karena itu bukan tugas Anda",
  ], "Kolaborasi lintas divisi penting, tetapi tetap mengelola prioritas sendiri dan berkoordinasi agar tanggung jawab utama tidak terbengkalai."),
  K(JEJ, "Dalam rapat koordinasi, usulan Anda ditolak oleh instansi mitra. Sikap Anda …", [
    "Menanyakan alasan penolakan dan mencari titik temu yang bisa diterima kedua pihak",
    "Menerima keputusan dan mengikuti usulan mitra",
    "Mencatat penolakan untuk dilaporkan kepada atasan",
    "Mengulang argumen agar mitra memahami usulan Anda",
    "Tidak lagi memberi usulan pada rapat berikutnya",
  ], "Jejaring kerja yang sehat mencari solusi bersama. Memahami alasan pihak lain membuka jalan kompromi."),
  K(JEJ, "Anda diminta mewakili kantor dalam forum lintas instansi. Setelah forum, sikap Anda …", [
    "Menyusun laporan hasil forum, membagikannya ke tim, dan menindaklanjuti kontak yang relevan",
    "Melaporkan hasil forum kepada atasan",
    "Menyimpan kontak peserta untuk keperluan nanti",
    "Menceritakan isi forum secara lisan kepada rekan",
    "Kembali ke pekerjaan rutin",
  ], "Manfaat forum muncul bila hasilnya didokumentasikan, dibagikan, dan jejaringnya dirawat."),
  K(JEJ, "Terjadi perbedaan data antara unit Anda dan unit lain untuk laporan yang sama. Sikap Anda …", [
    "Mengajak unit tersebut membandingkan sumber data dan menyepakati data yang dipakai",
    "Melaporkan perbedaan data kepada atasan masing-masing",
    "Memakai data unit sendiri karena lebih dipercaya",
    "Menyebutkan kedua versi data dalam laporan",
    "Menunggu unit lain yang memperbaikinya",
  ], "Rekonsiliasi data bersama menghasilkan informasi yang konsisten dan memperkuat hubungan antarunit."),
  K(JEJ, "Rekan kerja Anda sering tidak membalas pesan koordinasi, sehingga pekerjaan tim tertunda. Sikap Anda …", [
    "Mengajaknya bicara langsung untuk memahami kendalanya dan menyepakati cara koordinasi yang lebih baik",
    "Mengirim pengingat berkali-kali",
    "Melaporkannya kepada atasan",
    "Mengerjakan bagiannya sendiri agar pekerjaan selesai",
    "Membiarkannya sampai ia sadar sendiri",
  ], "Komunikasi langsung untuk memahami masalah dan menyepakati solusi menjaga hubungan sekaligus kelancaran kerja."),
  K(JEJ, "Instansi Anda akan menjalankan program bersama pemerintah desa. Langkah awal yang paling tepat adalah …", [
    "Bertemu perangkat desa dan tokoh masyarakat untuk memahami kebutuhan mereka sebelum menyusun rencana",
    "Mengirim rencana program yang sudah disusun ke kantor desa",
    "Mengumpulkan data desa dari laporan tahun sebelumnya",
    "Meminta kepala desa menunjuk penanggung jawab",
    "Langsung melaksanakan program sesuai jadwal kantor",
  ], "Program bersama akan lebih berhasil bila mitra dilibatkan sejak tahap perencanaan."),
  K(JEJ, "Anda mendapat informasi pelatihan yang bermanfaat bagi rekan-rekan di unit lain. Sikap Anda …", [
    "Membagikan informasi tersebut kepada unit terkait dan menawarkan diri membantu bila diperlukan",
    "Membagikannya kepada rekan dekat",
    "Mengunggahnya di grup kantor",
    "Menunggu rekan lain menanyakannya",
    "Menyimpannya untuk diri sendiri",
  ], "Berbagi informasi secara aktif adalah bagian dari membina jejaring kerja."),
  K(JEJ, "Atasan menugaskan Anda bekerja sama dengan rekan yang pernah berselisih dengan Anda. Sikap Anda …", [
    "Bersikap profesional, fokus pada tujuan tugas, dan membangun komunikasi yang baik",
    "Bekerja sama seperlunya saja",
    "Meminta pembagian tugas yang jelas agar jarang berinteraksi",
    "Meminta atasan mengganti rekan kerja",
    "Menolak penugasan tersebut",
  ], "Profesionalisme dan kepentingan tim lebih utama daripada masalah pribadi."),

  // -------------------------------------------------------- Sosial budaya
  K(SOS, "Anda ditempatkan di daerah yang adat dan bahasanya berbeda dengan daerah asal Anda. Sikap Anda …", [
    "Mempelajari bahasa dan adat setempat serta aktif dalam kegiatan masyarakat",
    "Menghormati adat setempat dan menyesuaikan diri perlahan",
    "Bergaul terutama dengan pendatang dari daerah yang sama",
    "Menjalani kebiasaan sendiri tanpa mengganggu orang lain",
    "Mengajukan pindah tugas ke daerah asal",
  ], "Beradaptasi di masyarakat majemuk berarti aktif belajar dan terlibat, bukan sekadar tidak mengganggu."),
  K(SOS, "Rekan kerja Anda berbeda agama dan sedang merayakan hari besar keagamaannya. Sikap Anda …", [
    "Mengucapkan selamat sesuai keyakinan Anda dan membantu menggantikan tugasnya selama ia cuti",
    "Mengucapkan selamat kepadanya",
    "Ikut menghadiri acara open house bila diundang",
    "Bersikap biasa saja",
    "Menghindari pembicaraan tentang hari raya tersebut",
  ], "Toleransi tampak dalam penghormatan dan dukungan nyata, tanpa harus mengorbankan keyakinan pribadi."),
  K(SOS, "Dalam rapat warga, sebagian peserta berbicara dalam bahasa daerah yang tidak Anda pahami. Sikap Anda …", [
    "Meminta dengan sopan agar bagian penting dijelaskan dalam bahasa Indonesia, sambil belajar bahasa daerah tersebut",
    "Bertanya kepada peserta di sebelah Anda tentang isi pembicaraan",
    "Menunggu notulen rapat",
    "Diam dan mengikuti keputusan mayoritas",
    "Meninggalkan rapat karena tidak paham",
  ], "Meminta penjelasan secara sopan menghormati budaya setempat sekaligus memastikan Anda tetap terlibat."),
  K(SOS, "Anda mendengar rekan kerja melontarkan lelucon yang merendahkan suku tertentu. Sikap Anda …", [
    "Menegurnya secara pribadi dan menjelaskan bahwa lelucon itu bisa menyakiti orang lain",
    "Tidak ikut tertawa dan mengalihkan pembicaraan",
    "Menegurnya di depan rekan lain",
    "Diam saja agar suasana tidak canggung",
    "Ikut tertawa agar tidak dianggap kaku",
  ], "Lelucon bernada SARA perlu diluruskan. Teguran pribadi efektif tanpa mempermalukan."),
  K(SOS, "Masyarakat tempat Anda bertugas mengadakan kerja bakti setiap Minggu, padahal Anda biasa beristirahat di hari itu. Sikap Anda …", [
    "Ikut serta secara rutin sebagai bagian dari masyarakat",
    "Ikut serta bila tidak ada keperluan lain",
    "Menyumbang konsumsi sebagai ganti kehadiran",
    "Ikut sesekali agar tidak dianggap sombong",
    "Tidak ikut karena hari Minggu adalah waktu istirahat",
  ], "Keterlibatan aktif dalam kegiatan bersama membangun kepercayaan dan rasa memiliki dengan masyarakat."),
  K(SOS, "Tim Anda terdiri atas pegawai dari berbagai daerah dengan gaya komunikasi yang berbeda-beda. Sebagai ketua tim, Anda …", [
    "Menyepakati aturan komunikasi bersama dan memastikan setiap anggota mendapat kesempatan berpendapat",
    "Meminta semua anggota menyesuaikan diri dengan gaya mayoritas",
    "Membiarkan setiap anggota berkomunikasi dengan caranya sendiri",
    "Lebih sering melibatkan anggota yang gaya komunikasinya mirip dengan Anda",
    "Meminta anggota yang berbeda gaya untuk lebih banyak diam",
  ], "Keberagaman menjadi kekuatan bila dikelola dengan aturan bersama yang adil dan inklusif."),
  K(SOS, "Ada tradisi setempat yang menurut Anda kurang efisien dalam pelaksanaan program kantor. Sikap Anda …", [
    "Berdialog dengan tokoh masyarakat untuk mencari cara agar program berjalan tanpa mengabaikan tradisi",
    "Menyesuaikan jadwal program dengan tradisi tersebut",
    "Menjalankan program sesuai rencana dan menjelaskan alasannya kepada warga",
    "Meminta atasan memutuskan",
    "Mengabaikan tradisi itu demi efisiensi",
  ], "Program pemerintah akan diterima bila menghormati budaya lokal. Dialog dengan tokoh masyarakat membuka solusi bersama."),
  K(SOS, "Tetangga baru Anda berasal dari negara lain dan belum memahami kebiasaan setempat. Sikap Anda …", [
    "Menyambutnya, mengenalkan kebiasaan lingkungan, dan membantunya beradaptasi",
    "Bersikap ramah bila bertemu",
    "Menjelaskan kebiasaan setempat bila ia bertanya",
    "Membiarkannya belajar sendiri",
    "Menjaga jarak karena berbeda budaya",
  ], "Keterbukaan dan bantuan aktif mencerminkan kemampuan hidup dalam masyarakat majemuk."),
  K(SOS, "Dalam pembagian tugas, seorang rekan meminta tidak ditugaskan pada jam tertentu untuk beribadah. Sikap Anda sebagai koordinator …", [
    "Mengatur jadwal agar ia dapat beribadah tanpa mengganggu pelayanan",
    "Mengizinkannya selama tugas tetap terselesaikan",
    "Meminta rekan lain menggantikannya bila perlu",
    "Mempertimbangkannya bila jadwal memungkinkan",
    "Menolak karena semua pegawai harus diperlakukan sama",
  ], "Menghormati kebebasan beribadah dapat berjalan seiring dengan pengaturan kerja yang baik."),
  K(SOS, "Warga di wilayah kerja Anda terbelah karena perbedaan pilihan kepala desa. Sebagai ASN, Anda …", [
    "Bersikap netral dan mendorong kegiatan bersama yang mempererat kembali hubungan warga",
    "Bersikap netral dan tidak membicarakan pilkades",
    "Menghindari kedua kelompok sampai situasi tenang",
    "Mendukung calon yang menang agar suasana cepat kondusif",
    "Memihak kelompok yang menurut Anda benar",
  ], "ASN wajib netral, dan lebih baik lagi bila turut merajut kembali persatuan warga."),

  // -------------------------------------------- Teknologi informasi & komunikasi
  K(TIK, "Kantor Anda mulai menerapkan aplikasi persuratan elektronik, tetapi Anda belum terbiasa. Sikap Anda …", [
    "Mempelajari panduannya, berlatih, dan bertanya kepada rekan yang sudah mahir",
    "Mengikuti pelatihan yang diadakan kantor",
    "Meminta rekan membantu mengoperasikannya",
    "Tetap memakai cara manual sambil menunggu terbiasa",
    "Meminta tetap memakai surat kertas",
  ], "Adaptasi teknologi perlu inisiatif belajar sendiri, bukan menunggu atau bergantung pada orang lain."),
  K(TIK, "Anda menerima surel yang mengatasnamakan bagian TI dan meminta kata sandi akun kantor. Sikap Anda …", [
    "Tidak membalas, memverifikasi ke bagian TI melalui kanal resmi, dan melaporkannya sebagai dugaan phishing",
    "Tidak membalas dan menghapus surel tersebut",
    "Menanyakan kepada rekan apakah mereka menerima surel yang sama",
    "Membalas untuk menanyakan keperluannya",
    "Memberikan kata sandi karena atas nama bagian TI",
  ], "Permintaan kata sandi lewat surel adalah ciri phishing. Melaporkannya membantu melindungi pegawai lain."),
  K(TIK, "Atasan meminta laporan bulanan disusun lebih cepat. Anda melihat sebagian besar proses masih diketik ulang secara manual. Sikap Anda …", [
    "Membuat templat atau otomasi sederhana di lembar kerja dan membagikannya kepada tim",
    "Mempercepat pengetikan dengan lembur",
    "Meminta tambahan tenaga untuk mengetik",
    "Mencari aplikasi baru tanpa berkoordinasi",
    "Tetap mengerjakan seperti biasa",
  ], "Memanfaatkan TIK untuk meningkatkan kinerja berarti mencari cara kerja yang lebih efisien dan bisa dipakai tim."),
  K(TIK, "Anda harus mengirim data pribadi warga ke instansi lain. Cara yang paling tepat adalah …", [
    "Mengirim melalui sistem resmi yang aman dan hanya data yang diperlukan",
    "Mengirim melalui surel kantor dengan berkas berkata sandi",
    "Mengirim melalui surel pribadi agar lebih cepat",
    "Mengirim melalui aplikasi pesan instan",
    "Mengunggahnya ke penyimpanan awan publik lalu membagikan tautannya",
  ], "Data pribadi harus dilindungi: gunakan kanal resmi yang aman dan kirim seperlunya sesuai prinsip perlindungan data."),
  K(TIK, "Website layanan kantor Anda sering gangguan sehingga warga tidak bisa mendaftar. Sebagai petugas layanan, Anda …", [
    "Melaporkan gangguan ke tim TI dengan rincian kejadian dan menyediakan alternatif pendaftaran sementara bagi warga",
    "Melaporkan gangguan kepada tim TI",
    "Meminta warga mencoba lagi nanti",
    "Mengumumkan gangguan di media sosial pribadi",
    "Menunggu tim TI menyadari sendiri",
  ], "Laporan yang rinci mempercepat perbaikan, dan alternatif sementara memastikan layanan tetap berjalan."),
  K(TIK, "Rekan Anda menyebarkan informasi kantor yang belum resmi di grup WhatsApp publik. Sikap Anda …", [
    "Mengingatkannya secara pribadi tentang aturan kerahasiaan informasi dan memintanya menarik pesan tersebut",
    "Mengingatkannya di grup tersebut",
    "Melaporkannya kepada atasan",
    "Diam saja karena bukan Anda yang menyebarkan",
    "Ikut menanggapi pesan tersebut",
  ], "Etika bermedia digital ASN mencakup menjaga informasi yang belum resmi. Teguran pribadi lebih efektif sebagai langkah awal."),
  K(TIK, "Kantor menyediakan kelas daring gratis tentang analisis data. Sikap Anda …", [
    "Mengikutinya dan menerapkan ilmunya dalam pekerjaan",
    "Mengikutinya bila tidak ada pekerjaan mendesak",
    "Mendaftar untuk mendapatkan sertifikatnya",
    "Menunggu ditunjuk atasan",
    "Tidak mengikuti karena tidak berkaitan langsung dengan tugas",
  ], "Pengembangan kompetensi digital meningkatkan kinerja, dan nilainya terletak pada penerapan, bukan sertifikat."),
  K(TIK, "Masyarakat di wilayah kerja Anda banyak yang belum bisa memakai layanan daring. Sikap Anda …", [
    "Menyelenggarakan pendampingan sederhana dan membuat panduan bergambar yang mudah dipahami",
    "Membantu warga yang datang ke kantor satu per satu",
    "Membagikan tautan video panduan dari internet",
    "Menyarankan warga meminta bantuan anak atau kerabat",
    "Membiarkan warga tetap memakai layanan manual",
  ], "Literasi digital masyarakat perlu dibangun dengan pendampingan yang sesuai kemampuan mereka."),
  K(TIK, "Anda menemukan celah keamanan pada aplikasi yang dipakai kantor. Sikap Anda …", [
    "Segera melaporkannya kepada tim TI secara tertutup beserta langkah untuk mereproduksinya",
    "Memberi tahu atasan bahwa aplikasi memiliki masalah",
    "Mencoba memperbaikinya sendiri",
    "Menceritakannya kepada rekan kerja",
    "Mengabaikannya karena bukan tugas Anda",
  ], "Celah keamanan harus dilaporkan secara bertanggung jawab kepada pihak yang berwenang, tidak disebarkan."),
  K(TIK, "Anda diminta memaparkan hasil kerja tim dalam rapat daring. Persiapan yang paling tepat adalah …", [
    "Menyiapkan materi ringkas, mencoba perangkat dan koneksi sebelum rapat, serta menyiapkan cadangan bila terjadi gangguan",
    "Menyiapkan materi presentasi yang lengkap",
    "Meminta rekan yang lebih paham teknologi untuk berbagi layar",
    "Menyiapkan materi saat rapat dimulai",
    "Meminta rapat diubah menjadi tatap muka",
  ], "Persiapan teknis dan rencana cadangan memastikan pemanfaatan TIK berjalan efektif."),

  // ------------------------------------------------------- Profesionalisme
  K(PRO, "Anda diberi tugas di luar bidang keahlian Anda dengan tenggat yang singkat. Sikap Anda …", [
    "Mempelajari hal yang diperlukan dengan cepat, berkonsultasi dengan yang ahli, dan menyelesaikannya tepat waktu",
    "Mengerjakannya semampunya dan menjelaskan keterbatasan Anda",
    "Meminta tambahan waktu kepada atasan",
    "Meminta rekan yang lebih ahli mengerjakannya",
    "Menolak karena di luar bidang Anda",
  ], "Profesional berarti bertanggung jawab atas tugas: belajar cepat dan memanfaatkan sumber daya agar hasil tetap tepat waktu."),
  K(PRO, "Pekerjaan Anda sudah selesai sebelum jam kerja berakhir. Sikap Anda …", [
    "Memeriksa ulang hasil kerja, lalu membantu tim atau menyiapkan pekerjaan berikutnya",
    "Menawarkan bantuan kepada rekan kerja",
    "Membaca materi yang berkaitan dengan pekerjaan",
    "Beristirahat sambil menunggu jam pulang",
    "Pulang lebih awal",
  ], "Memanfaatkan waktu untuk memastikan kualitas dan mendukung tim mencerminkan profesionalisme."),
  K(PRO, "Atasan memberi umpan balik bahwa laporan Anda kurang rapi. Sikap Anda …", [
    "Berterima kasih, menanyakan bagian yang perlu diperbaiki, dan menerapkannya pada laporan berikutnya",
    "Memperbaiki laporan sesuai masukan",
    "Menjelaskan alasan laporan dibuat seperti itu",
    "Menerima masukan tanpa berkomentar",
    "Merasa kecewa karena sudah bekerja keras",
  ], "Umpan balik adalah kesempatan berkembang. Menggali detail dan menerapkannya menunjukkan sikap profesional."),
  K(PRO, "Anda menyadari tidak akan bisa menyelesaikan tugas sesuai tenggat karena ada kendala teknis. Sikap Anda …", [
    "Memberi tahu atasan sedini mungkin beserta kendala, kemajuan, dan usulan solusi",
    "Lembur agar tugas selesai tepat waktu",
    "Menyelesaikan sebagian dan melaporkannya saat tenggat",
    "Meminta rekan membantu tanpa memberi tahu atasan",
    "Menunggu atasan menanyakan perkembangan tugas",
  ], "Komunikasi dini dan solusi konkret membantu atasan mengambil keputusan. Diam sampai tenggat merugikan tim."),
  K(PRO, "Anda diminta atasan mengerjakan tugas yang menurut Anda melanggar prosedur. Sikap Anda …", [
    "Menyampaikan dengan sopan bahwa tugas itu tidak sesuai prosedur dan menawarkan cara lain yang sesuai aturan",
    "Meminta perintah tertulis dari atasan",
    "Mengerjakannya sambil mencatat bahwa itu perintah atasan",
    "Meminta rekan lain mengerjakannya",
    "Mengerjakannya karena itu perintah atasan",
  ], "Profesionalisme ASN berarti setia pada aturan. Menyampaikan keberatan dengan solusi lebih baik daripada patuh membabi buta."),
  K(PRO, "Anda mendapat penilaian kinerja lebih rendah daripada rekan yang menurut Anda bekerja lebih sedikit. Sikap Anda …", [
    "Meminta penjelasan kriteria penilaian kepada atasan dan menyusun rencana peningkatan kinerja",
    "Bekerja lebih keras agar penilaian berikutnya lebih baik",
    "Menerima penilaian tersebut",
    "Membandingkan pekerjaan Anda dengan rekan tersebut di depan atasan",
    "Mengurangi semangat kerja",
  ], "Memahami dasar penilaian lalu memperbaiki diri lebih produktif daripada membandingkan atau kecewa."),
  K(PRO, "Anda melakukan kesalahan yang menyebabkan data laporan tim keliru. Sikap Anda …", [
    "Mengakui kesalahan, memperbaikinya segera, dan memberi tahu pihak yang sudah menerima laporan",
    "Memperbaiki data dan memberi tahu atasan",
    "Memperbaiki data diam-diam",
    "Menjelaskan bahwa kesalahan terjadi karena data dari unit lain",
    "Menunggu sampai ada yang menemukan kesalahan itu",
  ], "Bertanggung jawab atas kesalahan dan memastikan semua pihak menerima koreksi adalah wujud profesionalisme."),
  K(PRO, "Anda ditawari pekerjaan sampingan oleh pihak yang sering berurusan dengan instansi Anda. Sikap Anda …", [
    "Menolak karena dapat menimbulkan konflik kepentingan",
    "Berkonsultasi dengan atasan terlebih dahulu",
    "Menerima bila dikerjakan di luar jam kerja",
    "Menerima asal tidak memakai fasilitas kantor",
    "Menerima karena menambah penghasilan",
  ], "Pekerjaan dari pihak yang berurusan dengan instansi berpotensi konflik kepentingan, sehingga sebaiknya ditolak."),
  K(PRO, "Anda ditugaskan sebagai anggota tim yang dipimpin pegawai yang lebih muda dan lebih baru. Sikap Anda …", [
    "Mendukung kepemimpinannya dan berbagi pengalaman untuk keberhasilan tim",
    "Mengikuti arahannya dengan baik",
    "Memberi masukan bila ia meminta",
    "Bekerja sesuai cara Anda sendiri",
    "Meminta dipindahkan ke tim lain",
  ], "Profesionalisme menghargai struktur tugas, bukan senioritas, dan berkontribusi aktif bagi tim."),
  K(PRO, "Ada aturan baru yang mengubah cara kerja unit Anda secara besar-besaran. Sikap Anda …", [
    "Mempelajari aturan tersebut dan membantu rekan memahaminya agar transisi berjalan lancar",
    "Mengikuti aturan baru sesuai arahan atasan",
    "Menunggu sosialisasi resmi sebelum menerapkannya",
    "Menerapkan aturan baru sebagian sambil tetap memakai cara lama",
    "Tetap memakai cara lama karena sudah terbiasa",
  ], "Sikap profesional terhadap perubahan adalah memahami dan membantu penerapannya, bukan menunggu atau menolak."),

  // ----------------------------------------------------- Anti radikalisme
  K(RAD, "Rekan kerja Anda mulai sering membagikan konten yang menyebut sistem negara Indonesia harus diganti dengan cara kekerasan. Sikap Anda …", [
    "Mengajaknya berdiskusi, menjelaskan bahaya paham tersebut, dan melaporkannya kepada pihak berwenang bila ia tetap menyebarkannya",
    "Melaporkannya kepada atasan",
    "Menegurnya agar tidak membagikan konten seperti itu",
    "Menghindarinya agar tidak ikut terpengaruh",
    "Mengabaikannya karena itu hak berpendapat",
  ], "Paham yang mengajak kekerasan untuk mengganti dasar negara harus dicegah: dialog sebagai langkah awal dan pelaporan bila berlanjut."),
  K(RAD, "Anda diajak bergabung dengan kelompok kajian yang menganggap orang di luar kelompoknya sebagai musuh. Sikap Anda …", [
    "Menolak dengan tegas dan mengingatkan orang yang mengajak tentang bahaya paham intoleran",
    "Menolak bergabung",
    "Mencari tahu lebih banyak tentang kelompok itu sebelum memutuskan",
    "Mengikuti satu kali untuk melihat kegiatannya",
    "Bergabung karena ingin memperdalam ilmu",
  ], "Paham yang memusuhi kelompok lain adalah ciri radikalisme dan intoleransi. Menolak dan mengingatkan orang lain adalah sikap terbaik."),
  K(RAD, "Di media sosial Anda menemukan akun yang menyebarkan ajakan memusuhi pemerintah dan aparat dengan narasi keagamaan. Sikap Anda …", [
    "Melaporkan akun tersebut ke platform dan kanal aduan konten pemerintah, serta tidak ikut menyebarkannya",
    "Melaporkan akun tersebut ke platform",
    "Membalas dengan argumen yang menentang",
    "Tidak menanggapi dan menggulir saja",
    "Membagikannya agar teman-teman waspada",
  ], "Melaporkan melalui kanal resmi tanpa ikut menyebarkan memutus rantai penyebaran konten radikal."),
  K(RAD, "Seorang warga yang Anda layani menolak dilayani petugas yang berbeda agama dengannya. Sikap Anda …", [
    "Menjelaskan dengan tenang bahwa layanan diberikan oleh petugas yang bertugas tanpa membedakan agama, lalu tetap melayani dengan baik",
    "Menjelaskan aturan layanan kepada warga tersebut",
    "Meminta atasan menangani warga tersebut",
    "Meminta petugas lain yang seagama melayaninya",
    "Menolak melayani warga tersebut",
  ], "Pelayanan publik tidak boleh tunduk pada sikap diskriminatif. Penjelasan tenang dan layanan yang tetap baik adalah respons terbaik."),
  K(RAD, "Anak tetangga Anda terlihat menarik diri dan mulai menyebut orang yang berbeda keyakinan sebagai musuh setelah aktif di sebuah grup daring. Sikap Anda …", [
    "Berbicara dengan orang tuanya dengan bijak dan menyarankan pendampingan dari tokoh agama atau konselor yang moderat",
    "Mengajak anak itu berdiskusi tentang toleransi",
    "Memberi tahu orang tuanya tentang perubahan sikap anak itu",
    "Melarang anak Anda bergaul dengannya",
    "Membiarkannya karena bukan urusan keluarga Anda",
  ], "Deteksi dini paparan radikalisme perlu ditangani bersama keluarga dan pendamping yang tepat, bukan dengan mengucilkan."),
  K(RAD, "Dalam diskusi kantor, seorang rekan berpendapat bahwa Pancasila bertentangan dengan agama. Sikap Anda …", [
    "Menyampaikan dengan santun bahwa nilai-nilai Pancasila sejalan dengan ajaran agama dan menjadi kesepakatan para pendiri bangsa",
    "Mengajaknya membaca sejarah perumusan Pancasila",
    "Mengalihkan topik pembicaraan",
    "Tidak menanggapi agar tidak terjadi perdebatan",
    "Menyetujui pendapatnya agar diskusi tidak memanas",
  ], "Pancasila adalah konsensus nasional yang menghormati agama. Meluruskan dengan santun lebih tepat daripada diam atau menyetujui."),
  K(RAD, "Anda menerima undangan acara yang ternyata berisi ceramah yang membenarkan aksi teror. Sikap Anda …", [
    "Meninggalkan acara dan melaporkannya kepada aparat berwenang",
    "Meninggalkan acara tersebut",
    "Mendengarkan tetapi tidak setuju dengan isinya",
    "Menegur penceramah di tengah acara",
    "Tetap mengikuti acara sampai selesai",
  ], "Pembenaran aksi teror adalah ancaman serius. Menjauh dan melapor kepada aparat adalah langkah yang aman dan tepat."),
  K(RAD, "Sebagai ASN, Anda mendapati ada pegawai yang menolak hormat kepada bendera merah putih saat upacara karena alasan keyakinan. Sikap Anda …", [
    "Melaporkannya kepada atasan agar dibina sesuai ketentuan disiplin ASN, sambil mengajaknya berdialog",
    "Mengajaknya berdiskusi tentang makna menghormati bendera",
    "Menegurnya setelah upacara selesai",
    "Membiarkannya karena itu urusan pribadi",
    "Mengucilkannya dari pergaulan kantor",
  ], "ASN wajib setia pada Pancasila, UUD 1945, dan NKRI. Pembinaan melalui jalur resmi disertai dialog lebih tepat daripada membiarkan atau mengucilkan."),
  K(RAD, "Anda melihat poster di lingkungan kantor yang mengajak bergabung dengan organisasi terlarang. Sikap Anda …", [
    "Melaporkannya kepada pimpinan dan pihak keamanan kantor agar ditindaklanjuti",
    "Mencabut poster tersebut",
    "Memotret poster lalu menyebarkannya ke grup kantor",
    "Menanyakan kepada rekan siapa yang memasang poster",
    "Membiarkannya",
  ], "Ajakan bergabung dengan organisasi terlarang harus dilaporkan agar ditelusuri. Mencabut saja menghilangkan bukti."),
  K(RAD, "Seorang teman mengajak Anda ikut aksi yang menolak pembangunan rumah ibadah agama lain yang izinnya sudah sah. Sikap Anda …", [
    "Menolak ikut dan mengingatkannya bahwa setiap warga dijamin kebebasan beribadah oleh konstitusi",
    "Menolak ikut",
    "Menyarankannya menyampaikan keberatan melalui jalur hukum",
    "Ikut hadir tetapi tidak berorasi",
    "Ikut aksi karena solidaritas",
  ], "Pasal 29 ayat (2) UUD menjamin kebebasan beribadah. Menolak sekaligus mengingatkan adalah wujud sikap antiradikalisme dan toleransi."),
];
