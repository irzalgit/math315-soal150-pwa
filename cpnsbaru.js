/*
  =====================================================================
  DATA SOAL - cpnsbaru.html   (file ini yang diubah saat update soal)
  =====================================================================
  CARA MENAMBAH SOAL BARU
  1. Salin satu blok soal di bawah, tempel di akhir daftar "soal" (sebelum tanda ]).
  2. Beri nomor "no" berikutnya (urut, tidak boleh sama dengan yang lama).
     Nomor inilah yang dipakai untuk menandai soal BARU bagi siswa.
  3. Ganti "versi" dan "diperbarui". Versi harus LEBIH BESAR dari sebelumnya
     (format tahun-bulan-tanggal-urutan, misal 2026-12-05-1).
  4. Perbarui di dua tempat:
     a. Unggah ulang file ini ke hosting (cadangan, dipakai saat offline).
     b. Impor isi cpnsbaru_firebase.json ke Firebase Realtime Database
        (math314-app) pada node: soal_cpnsbaru  (agar siswa online menerima
        soal baru tanpa menunggu hosting). File cpnsbaru.html TIDAK perlu diubah.
  Halaman memakai data dengan "versi" paling besar dari tiga sumber:
  Firebase, file ini, dan salinan terakhir yang tersimpan di perangkat.

  ISI TIAP SOAL
   tipe      : "PG" (pilihan ganda, kunci = nomor opsi mulai 0) atau
               "TKP" (skala poin, "skor" = daftar poin tiap opsi, 1 sampai 5)
   kategori  : "TWK" | "TIU" | "TKP"
   pembahasan: kalimat penjelasan
  Tanda kutip ganda di dalam teks harus ditulis \" .
*/
window.SOAL_CPNS={
 "versi": "2026-11-30-1",
 "diperbarui": "30 November 2026",
 "soal": [
  {
   "no": 141,
   "kategori": "TWK",
   "materi": "Nasionalisme",
   "tipe": "PG",
   "teks": "Sikap yang paling mencerminkan nasionalisme di era digital adalah ....",
   "opsi": [
    "Menyebarkan kabar yang belum jelas kebenarannya demi menarik perhatian",
    "Menggunakan dan mempromosikan produk dalam negeri secara jujur di media sosial",
    "Mengejek budaya daerah lain agar budaya sendiri terlihat unggul",
    "Menghindari semua kegiatan kemasyarakatan karena sudah ada pemerintah",
    "Menolak menggunakan bahasa Indonesia dalam forum resmi"
   ],
   "kunci": 1,
   "pembahasan": "Nasionalisme diwujudkan lewat sikap yang membangun, seperti mencintai dan memajukan produk serta karya bangsa dengan cara jujur. Menyebar hoaks, mengejek budaya lain, dan menolak bahasa Indonesia merusak persatuan."
  },
  {
   "no": 142,
   "kategori": "TWK",
   "materi": "Nasionalisme",
   "tipe": "PG",
   "teks": "Kongres Pemuda II yang menghasilkan Sumpah Pemuda dilaksanakan pada tanggal ....",
   "opsi": [
    "20 Mei 1908",
    "17 Agustus 1945",
    "27-28 Oktober 1928",
    "1 Juni 1945",
    "18 Agustus 1945"
   ],
   "kunci": 2,
   "pembahasan": "Sumpah Pemuda dibacakan pada penutupan Kongres Pemuda II, 27-28 Oktober 1928. 20 Mei 1908 adalah Kebangkitan Nasional, 17 Agustus 1945 Proklamasi, 1 Juni 1945 lahirnya Pancasila, dan 18 Agustus 1945 penetapan UUD 1945."
  },
  {
   "no": 143,
   "kategori": "TWK",
   "materi": "Integritas",
   "tipe": "PG",
   "teks": "Seorang ASN mengetahui rekan kerjanya menerima hadiah dari pihak yang sedang mengurus perizinan. Tindakan yang paling tepat adalah ....",
   "opsi": [
    "Membiarkan karena itu urusan pribadi rekannya",
    "Meminta bagian agar sama-sama diuntungkan",
    "Melaporkannya melalui unit pengendalian gratifikasi atau KPK sesuai prosedur",
    "Menyebarkannya di grup percakapan kantor",
    "Mengancam rekannya agar berhenti"
   ],
   "kunci": 2,
   "pembahasan": "Penerimaan hadiah yang berkaitan dengan jabatan adalah gratifikasi dan harus dilaporkan lewat jalur resmi. Membiarkan, meminta bagian, menyebarkan di grup, atau mengancam bukan tindakan berintegritas."
  },
  {
   "no": 144,
   "kategori": "TWK",
   "materi": "Integritas",
   "tipe": "PG",
   "teks": "Konsistensi antara ucapan dan perbuatan, jujur, serta berpegang pada nilai dan aturan merupakan ciri ....",
   "opsi": [
    "Oportunisme",
    "Integritas",
    "Fanatisme",
    "Egosentrisme",
    "Apatisme"
   ],
   "kunci": 1,
   "pembahasan": "Integritas berarti keselarasan antara pikiran, ucapan, dan tindakan yang dilandasi kejujuran dan kepatuhan pada nilai serta aturan."
  },
  {
   "no": 145,
   "kategori": "TWK",
   "materi": "Bela Negara",
   "tipe": "PG",
   "teks": "Ketentuan bahwa setiap warga negara berhak dan wajib ikut serta dalam usaha pertahanan dan keamanan negara terdapat dalam UUD 1945 ....",
   "opsi": [
    "Pasal 28",
    "Pasal 29",
    "Pasal 30 ayat (1)",
    "Pasal 31 ayat (1)",
    "Pasal 33 ayat (1)"
   ],
   "kunci": 2,
   "pembahasan": "Pasal 30 ayat (1) UUD 1945 menyatakan tiap warga negara berhak dan wajib ikut serta dalam usaha pertahanan dan keamanan negara."
  },
  {
   "no": 146,
   "kategori": "TWK",
   "materi": "Bela Negara",
   "tipe": "PG",
   "teks": "Berikut ini yang termasuk contoh bela negara nonmiliter adalah ....",
   "opsi": [
    "Membocorkan data negara demi imbalan",
    "Menolak membayar pajak karena merasa tidak diuntungkan",
    "Menjaga kerukunan di lingkungan dan taat pada hukum",
    "Mengangkat senjata melawan pemerintah yang sah",
    "Menyebarkan ujaran kebencian antarkelompok"
   ],
   "kunci": 2,
   "pembahasan": "Bela negara nonmiliter dapat berupa menjaga kerukunan, taat hukum, berprestasi, dan berpartisipasi membangun bangsa. Pilihan lain justru merugikan negara."
  },
  {
   "no": 147,
   "kategori": "TWK",
   "materi": "Empat Konsensus Kebangsaan",
   "tipe": "PG",
   "teks": "Pancasila dan UUD 1945 disahkan oleh PPKI pada tanggal ....",
   "opsi": [
    "17 Agustus 1945",
    "18 Agustus 1945",
    "22 Juni 1945",
    "1 Juni 1945",
    "29 Agustus 1945"
   ],
   "kunci": 1,
   "pembahasan": "Sehari setelah Proklamasi, tepatnya 18 Agustus 1945, PPKI mengesahkan UUD 1945 beserta Pembukaan yang memuat rumusan Pancasila."
  },
  {
   "no": 148,
   "kategori": "TWK",
   "materi": "Empat Konsensus Kebangsaan",
   "tipe": "PG",
   "teks": "Semboyan Bhinneka Tunggal Ika diambil dari kitab Sutasoma karya ....",
   "opsi": [
    "Mpu Prapanca",
    "Mpu Sindok",
    "Mpu Tantular",
    "Mpu Kanwa",
    "Mpu Panuluh"
   ],
   "kunci": 2,
   "pembahasan": "Kitab Sutasoma ditulis Mpu Tantular pada masa Majapahit. Prapanca menulis Negarakertagama."
  },
  {
   "no": 149,
   "kategori": "TWK",
   "materi": "Bahasa Indonesia",
   "tipe": "PG",
   "teks": "Kelompok kata yang semuanya baku adalah ....",
   "opsi": [
    "apotik, antri, praktek",
    "apotek, antre, praktik",
    "apotek, antri, praktek",
    "apotik, antre, praktik",
    "apotek, antri, praktik"
   ],
   "kunci": 1,
   "pembahasan": "Bentuk baku menurut KBBI: apotek, antre, dan praktik."
  },
  {
   "no": 150,
   "kategori": "TWK",
   "materi": "Bahasa Indonesia",
   "tipe": "PG",
   "teks": "Penulisan huruf kapital yang tepat terdapat pada kalimat ....",
   "opsi": [
    "Kami berlibur ke pulau Bali pada bulan Juli.",
    "Ibu membeli Beras di pasar.",
    "Dia beragama Islam dan berasal dari Suku Jawa.",
    "Kami berlibur ke Pulau Bali pada bulan Juli.",
    "Kami berlibur ke Pulau bali pada Bulan Juli."
   ],
   "kunci": 3,
   "pembahasan": "Unsur nama geografi ditulis dengan huruf kapital (Pulau Bali), nama bulan juga kapital (Juli), sedangkan kata umum bulan tetap huruf kecil. Pada pilihan lain, pulau, Beras, Suku, dan Bulan ditulis keliru."
  },
  {
   "no": 151,
   "kategori": "TIU",
   "materi": "Verbal - Penalaran Induktif",
   "tipe": "PG",
   "teks": "Besi dipanaskan lalu memuai. Tembaga dipanaskan lalu memuai. Aluminium dipanaskan lalu memuai. Kesimpulan induktif yang paling tepat adalah ....",
   "opsi": [
    "Semua benda pasti memuai jika dipanaskan",
    "Logam pada umumnya memuai jika dipanaskan",
    "Hanya besi, tembaga, dan aluminium yang memuai",
    "Logam tidak pernah menyusut",
    "Pemanasan hanya berpengaruh pada logam berat"
   ],
   "kunci": 1,
   "pembahasan": "Penalaran induktif menarik generalisasi dari kasus khusus. Tiga contoh logam mendukung simpulan bahwa logam umumnya memuai saat dipanaskan, bukan semua benda."
  },
  {
   "no": 152,
   "kategori": "TIU",
   "materi": "Verbal - Penalaran Induktif",
   "tipe": "PG",
   "teks": "Peneliti mengambil sampel acak 1.000 pemilih dan 600 orang mendukung program A. Kesimpulan induktif yang paling kuat adalah ....",
   "opsi": [
    "Seluruh pemilih pasti mendukung program A",
    "Tepat 600 ribu pemilih mendukung program A",
    "Sebagian besar pemilih di populasi kemungkinan mendukung program A, sekitar 60 persen dengan margin kesalahan",
    "Program A tidak didukung mayoritas",
    "Sampel tidak dapat dipakai untuk menyimpulkan apa pun"
   ],
   "kunci": 2,
   "pembahasan": "Sampel acak yang cukup besar mendukung generalisasi probabilistik: sekitar 60 persen populasi mendukung, dengan margin kesalahan. Kata pasti dan tepat pada pilihan lain terlalu kuat."
  },
  {
   "no": 153,
   "kategori": "TIU",
   "materi": "Verbal - Penalaran Induktif",
   "tipe": "PG",
   "teks": "Setiap kali hujan deras turun di hulu, banjir terjadi di hilir keesokan harinya (diamati lima kali berturut-turut). Hari ini hujan deras di hulu. Dugaan induktif yang paling masuk akal adalah ....",
   "opsi": [
    "Besok pasti banjir di hilir tanpa kemungkinan lain",
    "Besok tidak akan banjir",
    "Hujan di hulu tidak berhubungan dengan banjir",
    "Besok kemungkinan besar banjir di hilir",
    "Banjir hanya terjadi pada hari hujan di hilir"
   ],
   "kunci": 3,
   "pembahasan": "Pola yang berulang menguatkan dugaan, tetapi induksi hanya menghasilkan kemungkinan, bukan kepastian. Jadi jawaban yang tepat adalah kemungkinan besar banjir."
  },
  {
   "no": 154,
   "kategori": "TIU",
   "materi": "Verbal - Penalaran Induktif",
   "tipe": "PG",
   "teks": "Dari pola 1 + 3 = 4, 3 + 5 = 8, 5 + 7 = 12, dugaan induktif nilai 21 + 23 adalah ....",
   "opsi": [
    "42",
    "43",
    "44",
    "45",
    "46"
   ],
   "kunci": 2,
   "pembahasan": "Jumlah dua bilangan ganjil berurutan selalu kelipatan 4 (4, 8, 12, ...). Untuk 21 + 23 = 44 = 4 x 11."
  },
  {
   "no": 155,
   "kategori": "TIU",
   "materi": "Verbal - Silogisme",
   "tipe": "PG",
   "teks": "Semua ASN wajib menaati disiplin pegawai. Sebagian pegawai kontrak adalah ASN. Kesimpulan yang tepat adalah ....",
   "opsi": [
    "Semua pegawai kontrak wajib menaati disiplin pegawai",
    "Sebagian pegawai kontrak wajib menaati disiplin pegawai",
    "Tidak ada pegawai kontrak yang wajib menaati disiplin",
    "Semua yang menaati disiplin adalah pegawai kontrak",
    "Sebagian ASN bukan pegawai kontrak dan tidak menaati disiplin"
   ],
   "kunci": 1,
   "pembahasan": "Pegawai kontrak yang ASN termasuk dalam kelompok semua ASN, sehingga sebagian pegawai kontrak wajib menaati disiplin pegawai."
  },
  {
   "no": 156,
   "kategori": "TIU",
   "materi": "Verbal - Analitis",
   "tipe": "PG",
   "teks": "Lima orang P, Q, R, S, T duduk berjajar dari kiri ke kanan. P duduk paling kiri, R tepat di sebelah kanan P, S tepat di sebelah kiri T, dan Q duduk paling kanan. Siapa yang duduk di tengah?",
   "opsi": [
    "P",
    "Q",
    "R",
    "S",
    "T"
   ],
   "kunci": 3,
   "pembahasan": "Urutan kiri ke kanan: P, R, lalu pasangan S-T (S tepat di kiri T), terakhir Q. Jadi urutannya P, R, S, T, Q dan yang di tengah (posisi ke-3) adalah S."
  },
  {
   "no": 157,
   "kategori": "TIU",
   "materi": "Numerik - Deret Angka",
   "tipe": "PG",
   "teks": "Lanjutan deret 2, 3, 5, 8, 12, 17, ... adalah ....",
   "opsi": [
    "21",
    "22",
    "23",
    "24",
    "25"
   ],
   "kunci": 2,
   "pembahasan": "Selisih antarsuku: 1, 2, 3, 4, 5, lalu 6. Suku berikutnya 17 + 6 = 23."
  },
  {
   "no": 158,
   "kategori": "TIU",
   "materi": "Numerik - Soal Cerita",
   "tipe": "PG",
   "teks": "Harga sebuah buku Rp12.000 dengan diskon 25 persen. Jika Rina membeli 8 buku, total yang harus dibayar adalah ....",
   "opsi": [
    "Rp60.000",
    "Rp68.000",
    "Rp72.000",
    "Rp76.000",
    "Rp80.000"
   ],
   "kunci": 2,
   "pembahasan": "Harga setelah diskon = 12.000 x 75 persen = Rp9.000. Untuk 8 buku: 8 x 9.000 = Rp72.000."
  },
  {
   "no": 159,
   "kategori": "TIU",
   "materi": "Figural - Penalaran Matriks",
   "tipe": "PG",
   "teks": "Perhatikan matriks angka berikut.\nBaris 1: 2 | 4 | 8\nBaris 2: 3 | 6 | 12\nBaris 3: 5 | 10 | ?\nNilai yang menggantikan tanda tanya adalah ....",
   "opsi": [
    "15",
    "18",
    "20",
    "25",
    "30"
   ],
   "kunci": 2,
   "pembahasan": "Pada tiap baris, kolom 2 = 2 x kolom 1 dan kolom 3 = 2 x kolom 2 (4 x kolom 1). Baris 3: 5, 10, 20."
  },
  {
   "no": 160,
   "kategori": "TIU",
   "materi": "Figural - Penalaran Matriks",
   "tipe": "PG",
   "teks": "Perhatikan matriks simbol berikut.\nBaris 1: ■ | ■■ | ■■■\nBaris 2: ▲ | ▲▲ | ▲▲▲\nBaris 3: ● | ●● | ?\nSimbol yang tepat untuk tanda tanya adalah ....",
   "opsi": [
    "●",
    "●●",
    "●●●",
    "●●●●",
    "▲▲▲"
   ],
   "kunci": 2,
   "pembahasan": "Setiap baris memakai satu jenis simbol dengan jumlah bertambah 1, 2, 3 dari kiri ke kanan. Baris 3 menggunakan lingkaran, jadi kolom 3 berisi tiga lingkaran."
  },
  {
   "no": 161,
   "kategori": "TKP",
   "materi": "Pelayanan Publik",
   "tipe": "TKP",
   "teks": "Sepuluh menit sebelum layanan tutup, seorang warga datang dan berkasnya kurang satu dokumen. Sikap Anda ....",
   "opsi": [
    "Meminta warga kembali besok tanpa penjelasan",
    "Menjelaskan dokumen yang kurang dan mencarikan solusi, misalnya memakai salinan digital, agar berkas dapat diproses hari itu",
    "Menjelaskan dokumen yang kurang beserta persyaratan lengkap dan jam layanan besok",
    "Menyampaikan kekurangannya lalu mempersilakan warga mengurus sendiri tanpa arahan",
    "Menolak melayani dan menutup loket lebih awal"
   ],
   "skor": [
    2,
    5,
    4,
    3,
    1
   ],
   "pembahasan": "Pelayanan terbaik adalah proaktif mencari solusi dalam batas aturan (5), disusul penjelasan lengkap (4)."
  },
  {
   "no": 162,
   "kategori": "TKP",
   "materi": "Pelayanan Publik",
   "tipe": "TKP",
   "teks": "Antrean layanan panjang dan seorang lansia terlihat berdiri kelelahan. Sikap Anda ....",
   "opsi": [
    "Mengarahkan lansia ke kursi atau jalur prioritas dan memastikan beliau dilayani dengan ramah sesuai prosedur",
    "Menyarankan lansia datang di hari lain yang lebih sepi",
    "Meminta petugas lain membantu tanpa memeriksa kondisi beliau",
    "Tetap melayani sesuai urutan antrean tanpa perlakuan khusus",
    "Mengabaikan karena semua pengunjung harus antre"
   ],
   "skor": [
    5,
    2,
    3,
    4,
    1
   ],
   "pembahasan": "Pilihan A paling empatik dan tetap sesuai prosedur (5). E mengabaikan kebutuhan pelanggan (1)."
  },
  {
   "no": 163,
   "kategori": "TKP",
   "materi": "Jejaring Kerja",
   "tipe": "TKP",
   "teks": "Dalam proyek lintas unit, unit lain lambat mengirim data yang Anda butuhkan. Sikap Anda ....",
   "opsi": [
    "Menghubungi langsung, menjelaskan urgensi, menawarkan bantuan, dan menyepakati tenggat",
    "Mengirim pengingat tertulis resmi dengan tembusan kepada atasan",
    "Menunggu sambil mengerjakan bagian lain",
    "Memakai data lama tanpa konfirmasi",
    "Menyalahkan unit tersebut dalam rapat"
   ],
   "skor": [
    5,
    4,
    3,
    2,
    1
   ],
   "pembahasan": "Kolaborasi aktif dengan komunikasi langsung dan solusi bersama paling mendukung tujuan organisasi."
  },
  {
   "no": 164,
   "kategori": "TKP",
   "materi": "Jejaring Kerja",
   "tipe": "TKP",
   "teks": "Rekan dari instansi lain meminta informasi yang termasuk informasi publik di unit Anda. Sikap Anda ....",
   "opsi": [
    "Memberikan informasi sesuai kewenangan serta membuka kanal komunikasi untuk kerja sama berikutnya",
    "Memberikan informasi dan menyarankan dia mengajukan permintaan resmi tertulis berikutnya",
    "Mengarahkan dia ke bagian humas tanpa penjelasan",
    "Menunda dengan alasan sibuk",
    "Menolak karena bukan instansi sendiri"
   ],
   "skor": [
    5,
    4,
    3,
    2,
    1
   ],
   "pembahasan": "Membangun hubungan kerja antarinstansi dengan tetap menghormati kewenangan adalah sikap terbaik."
  },
  {
   "no": 165,
   "kategori": "TKP",
   "materi": "Sosial Budaya",
   "tipe": "TKP",
   "teks": "Tim Anda mengundang makan bersama dalam perayaan adat yang berbeda dari budaya Anda. Sikap Anda ....",
   "opsi": [
    "Hadir, menghormati tata cara yang berlaku, dan ikut sesuai batas keyakinan pribadi",
    "Hadir sebentar untuk menjaga hubungan baik",
    "Tidak hadir tetapi menyampaikan ucapan selamat",
    "Tidak hadir tanpa kabar",
    "Menolak dan mengkritik acara tersebut"
   ],
   "skor": [
    5,
    4,
    3,
    2,
    1
   ],
   "pembahasan": "Menghargai keberagaman berarti hadir dan menghormati, tanpa memaksakan diri melanggar keyakinan."
  },
  {
   "no": 166,
   "kategori": "TKP",
   "materi": "Sosial Budaya",
   "tipe": "TKP",
   "teks": "Rekan baru berlogat daerah ditertawakan oleh beberapa pegawai. Sikap Anda ....",
   "opsi": [
    "Menegur dengan santun dan mengajak semua menghargai perbedaan, lalu menyapa rekan baru itu",
    "Mendekati rekan baru dan membuatnya nyaman",
    "Diam karena tidak ingin ikut campur",
    "Ikut tertawa agar diterima kelompok",
    "Melaporkan ke atasan tanpa menegur atau menenangkan rekan tersebut"
   ],
   "skor": [
    5,
    4,
    2,
    1,
    3
   ],
   "pembahasan": "Menghargai keberagaman perlu ditunjukkan dengan tindakan nyata mencegah perundungan."
  },
  {
   "no": 167,
   "kategori": "TKP",
   "materi": "Adaptasi terhadap Perkembangan TIK",
   "tipe": "TKP",
   "teks": "Kantor Anda menerapkan aplikasi pelaporan baru dan Anda kesulitan memakainya. Sikap Anda ....",
   "opsi": [
    "Mengikuti pelatihan, berlatih, bertanya bila perlu, lalu membantu rekan yang kesulitan",
    "Mempelajari sendiri lewat panduan penggunaan",
    "Meminta rekan mengerjakan bagian Anda di aplikasi",
    "Menunggu sampai ada instruksi lebih lanjut",
    "Menolak dan tetap memakai cara manual"
   ],
   "skor": [
    5,
    4,
    3,
    2,
    1
   ],
   "pembahasan": "Adaptasi TIK menuntut kemauan belajar aktif dan berbagi pengetahuan."
  },
  {
   "no": 168,
   "kategori": "TKP",
   "materi": "Adaptasi terhadap Perkembangan TIK",
   "tipe": "TKP",
   "teks": "Anda menerima pesan berisi tautan mencurigakan yang mengatasnamakan pimpinan dan meminta Anda segera mengisi data. Sikap Anda ....",
   "opsi": [
    "Tidak membuka tautan, memverifikasi ke pimpinan atau unit TI, lalu melaporkannya",
    "Tidak membuka tautan dan menghapus pesan",
    "Bertanya kepada rekan apakah mereka menerima pesan serupa",
    "Membuka tautan hanya untuk melihat isinya",
    "Mengisi data karena atas nama pimpinan"
   ],
   "skor": [
    5,
    4,
    3,
    2,
    1
   ],
   "pembahasan": "Pemanfaatan TIK harus bijak dan etis, termasuk waspada terhadap phishing dan melapor ke pihak berwenang."
  },
  {
   "no": 169,
   "kategori": "TKP",
   "materi": "Profesionalisme",
   "tipe": "TKP",
   "teks": "Tenggat laporan besok, dan Anda menemukan kesalahan data yang Anda input kemarin. Sikap Anda ....",
   "opsi": [
    "Memperbaiki data, memberi tahu atasan tentang koreksinya, dan menyelesaikan laporan tepat waktu",
    "Memperbaiki data dan menyelesaikan laporan tanpa memberi tahu siapa pun",
    "Menyelesaikan laporan dengan catatan bahwa ada kemungkinan kesalahan",
    "Membiarkan karena sudah terlanjur dan tenggat mepet",
    "Menyalahkan sistem jika kesalahan ditemukan"
   ],
   "skor": [
    5,
    4,
    3,
    2,
    1
   ],
   "pembahasan": "Profesional bertanggung jawab atas pekerjaannya, transparan, dan tetap tepat waktu."
  },
  {
   "no": 170,
   "kategori": "TKP",
   "materi": "Anti Radikalisme",
   "tipe": "TKP",
   "teks": "Rekan kerja mengajak Anda bergabung dengan kelompok yang menolak Pancasila dan menyebarkan kebencian terhadap kelompok lain. Sikap Anda ....",
   "opsi": [
    "Menolak dengan tegas, menjelaskan alasannya, dan melaporkan kepada pihak berwenang sesuai prosedur",
    "Menolak dengan tegas lalu menjauhi rekan tersebut",
    "Menolak halus tanpa menjelaskan alasan",
    "Mendengarkan dulu karena penasaran",
    "Bergabung agar hubungan kerja tetap baik"
   ],
   "skor": [
    5,
    4,
    3,
    2,
    1
   ],
   "pembahasan": "ASN menolak segala bentuk paksaan kehendak dan intoleransi serta bertindak bijak sesuai aturan."
  }
 ]
};
