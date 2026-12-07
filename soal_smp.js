/*
  =====================================================================
  DATA SOAL - smpdiknas.html   (file ini satu-satunya yang diubah saat update soal)
  =====================================================================
  CARA MENAMBAH SOAL BARU
  1. Salin satu blok soal di bawah, tempel di akhir daftar "soal" (sebelum tanda ]).
  2. Beri nomor "no" berikutnya (urut, tidak boleh sama dengan yang lama).
     Nomor inilah yang dipakai untuk menandai soal BARU bagi siswa.
  3. Ganti "versi" dan "diperbarui" di bawah. Versi harus BERBEDA dari sebelumnya
     (misal 2026-12-05-1). Tanpa mengganti versi, tombol "Cek pembaruan" tidak
     mendeteksi apa pun.
  4. Unggah ulang file ini ke hosting. File smpdiknas.html TIDAK perlu diubah.

  ISI TIAP SOAL
   tipe   : "PG" (pilihan ganda), "MCMA" (pilih semua yang benar), "KAT" (benar/salah)
   kunci  : PG -> nomor opsi mulai 0 (0=A, 1=B, ...)
            MCMA -> daftar nomor opsi benar, contoh [0,2]
            KAT -> daftar true/false per pernyataan, contoh [true,false,true]
   elemen : "Bilangan" | "Aljabar" | "Geometri dan Pengukuran" | "Data dan Peluang"
   langkah: daftar langkah pembahasan (satu kalimat pendek tiap langkah)
   jawaban: kalimat jawaban akhir
  Untuk simbol matematika gunakan kode HTML: &times; &divide; &minus; &sup2; &frac12; dst.
  Tanda kutip ganda di dalam teks harus ditulis \" .
*/
window.SOAL_SMP={
 "versi":"2026-11-29-1",
 "diperbarui":"29 November 2026",
 "soal":[
 {
  "no": 101,
  "elemen": "Bilangan",
  "sub": "Bilangan Real",
  "komp": "Operasi aritmetika pada bilangan",
  "tipe": "PG",
  "teks": "<p>Pak Budi membeli 3 kg apel seharga Rp28.000,00 per kg dan 2 kg jeruk seharga Rp22.500,00 per kg. Toko memberi diskon 10% untuk total belanja di atas Rp100.000,00. Jumlah yang harus dibayar Pak Budi adalah &hellip;</p>",
  "opsi": [
   "Rp129.000,00",
   "Rp116.100,00",
   "Rp119.000,00",
   "Rp106.100,00"
  ],
  "kunci": 1,
  "langkah": [
   "Hitung harga apel: 3 kg &times; Rp28.000 = Rp84.000.",
   "Hitung harga jeruk: 2 kg &times; Rp22.500 = Rp45.000.",
   "Jumlahkan keduanya: 84.000 + 45.000 = Rp129.000.",
   "Cek syarat diskon: 129.000 lebih besar dari 100.000, jadi Pak Budi mendapat diskon 10%.",
   "Hitung diskonnya: 10% berarti dibagi 10. 129.000 &divide; 10 = Rp12.900.",
   "Kurangkan diskon dari total: 129.000 &minus; 12.900 = Rp116.100."
  ],
  "jawaban": "B. Rp116.100,00"
 },
 {
  "no": 102,
  "elemen": "Bilangan",
  "sub": "Bilangan Real",
  "komp": "Estimasi/perkiraan hasil perhitungan",
  "tipe": "MCMA",
  "teks": "<p>Sebuah sekolah memiliki 38 kelas dan setiap kelas berisi 31 siswa.</p><p>Manakah pernyataan yang benar? Pilih semua jawaban benar!</p>",
  "opsi": [
   "Jumlah seluruh siswa kurang dari 1.200 orang.",
   "Jumlah seluruh siswa dapat diperkirakan dengan 40 &times; 30.",
   "Jumlah seluruh siswa lebih dari 1.250 orang.",
   "Jika setiap siswa mendapat 3 buku, total buku lebih dari 3.500."
  ],
  "kunci": [
   0,
   1,
   3
  ],
  "langkah": [
   "Hitung jumlah siswa: 38 &times; 31. Caranya 38 &times; 30 = 1.140, lalu 38 &times; 1 = 38. Jumlahkan: 1.140 + 38 = 1.178 siswa.",
   "Pernyataan 1: apakah 1.178 kurang dari 1.200? Ya. <b>Benar</b>.",
   "Pernyataan 2: bulatkan 38 menjadi 40 dan 31 menjadi 30. 40 &times; 30 = 1.200, dekat dengan 1.178. <b>Benar</b>.",
   "Pernyataan 3: apakah 1.178 lebih dari 1.250? Tidak, 1.178 lebih kecil. <b>Salah</b>.",
   "Pernyataan 4: 3 buku &times; 1.178 siswa = 3.534. Apakah lebih dari 3.500? Ya. <b>Benar</b>."
  ],
  "jawaban": "Pernyataan 1, 2, dan 4"
 },
 {
  "no": 103,
  "elemen": "Bilangan",
  "sub": "Bilangan Real",
  "komp": "Faktorisasi prima, KPK, dan FPB",
  "tipe": "PG",
  "teks": "<p>Tiga lampu hias berkedip dengan periode berbeda: lampu A setiap 12 detik, lampu B setiap 18 detik, dan lampu C setiap 30 detik. Pada pukul 19.00.00 ketiganya menyala bersamaan. Ketiga lampu akan menyala bersamaan lagi untuk pertama kalinya pada pukul &hellip;</p>",
  "opsi": [
   "19.01.30",
   "19.03.00",
   "19.06.00",
   "19.09.00"
  ],
  "kunci": 1,
  "langkah": [
   "Soal bertanya kapan lampu menyala bersamaan lagi. Untuk soal seperti ini kita cari <b>KPK</b> dari 12, 18, dan 30.",
   "Pecah ketiga bilangan menjadi perkalian bilangan prima: 12 = 2 &times; 2 &times; 3; 18 = 2 &times; 3 &times; 3; 30 = 2 &times; 3 &times; 5.",
   "Untuk KPK, ambil semua bilangan prima dengan pangkat terbesar: 2&sup2; &times; 3&sup2; &times; 5.",
   "Hitung: 4 &times; 9 &times; 5 = 180. Artinya lampu menyala bersamaan lagi setelah 180 detik.",
   "Ubah ke menit: 180 &divide; 60 = 3 menit.",
   "Tambahkan ke waktu awal: 19.00.00 + 3 menit = 19.03.00."
  ],
  "jawaban": "B. 19.03.00"
 },
 {
  "no": 104,
  "elemen": "Bilangan",
  "sub": "Bilangan Real",
  "komp": "Rasio (skala, proporsi, dan laju perubahan)",
  "tipe": "PG",
  "teks": "<p>Pada sebuah peta berskala 1 : 250.000, jarak rumah Pak Rudi ke kantor adalah 6,4 cm. Pak Rudi berkendara dengan kecepatan tetap 40 km/jam. Waktu yang dibutuhkan untuk sampai di kantor adalah &hellip;</p>",
  "opsi": [
   "16 menit",
   "24 menit",
   "30 menit",
   "40 menit"
  ],
  "kunci": 1,
  "langkah": [
   "Skala 1 : 250.000 artinya 1 cm di peta sama dengan 250.000 cm di tempat sebenarnya.",
   "Hitung jarak sebenarnya: 6,4 &times; 250.000 = 1.600.000 cm.",
   "Ubah ke km. Ingat 1 km = 100.000 cm. Jadi 1.600.000 &divide; 100.000 = 16 km.",
   "Rumus waktu = jarak &divide; kecepatan. Waktu = 16 &divide; 40 = 0,4 jam.",
   "Ubah jam ke menit: 0,4 &times; 60 = 24 menit."
  ],
  "jawaban": "B. 24 menit"
 },
 {
  "no": 105,
  "elemen": "Bilangan",
  "sub": "Bilangan Real",
  "komp": "Perbandingan senilai dan berbalik nilai",
  "tipe": "KAT",
  "teks": "<p>Sebuah pabrik roti memiliki 5 mesin identik. Dalam 3 jam, kelima mesin tersebut menghasilkan 450 roti. Semua mesin bekerja dengan kecepatan yang sama.</p><p>Tentukan Benar atau Salah!</p>",
  "opsi": [
   "Satu mesin menghasilkan 30 roti dalam 1 jam.",
   "Dengan 8 mesin, jumlah roti yang dihasilkan dalam 3 jam adalah 720.",
   "Untuk membuat 900 roti dalam 2 jam diperlukan 6 mesin."
  ],
  "kunci": [
   true,
   true,
   false
  ],
  "langkah": [
   "Cari dulu hasil 1 mesin dalam 3 jam: 450 &divide; 5 = 90 roti.",
   "Cari hasil 1 mesin dalam 1 jam: 90 &divide; 3 = 30 roti.",
   "Pernyataan A: satu mesin menghasilkan 30 roti per jam. <b>Benar</b>.",
   "Pernyataan B: 8 mesin &times; 30 roti = 240 roti per jam. Dalam 3 jam: 240 &times; 3 = 720 roti. <b>Benar</b>.",
   "Pernyataan C: 900 roti dalam 2 jam berarti 900 &divide; 2 = 450 roti per jam. Mesin yang dibutuhkan: 450 &divide; 30 = 15 mesin, bukan 6. <b>Salah</b>."
  ],
  "jawaban": "Benar &ndash; Benar &ndash; Salah"
 },
 {
  "no": 106,
  "elemen": "Bilangan",
  "sub": "Laju Perubahan",
  "komp": "Menyelesaikan masalah sehari-hari terkait laju perubahan",
  "tipe": "PG",
  "teks": "<p>Sebuah mobil melaju dengan kecepatan 60 km/jam selama 1,5 jam, kemudian dengan kecepatan 80 km/jam selama 45 menit. Kecepatan rata-rata mobil selama seluruh perjalanan adalah &hellip;</p>",
  "opsi": [
   "65,0 km/jam",
   "66,7 km/jam",
   "70,0 km/jam",
   "140,0 km/jam"
  ],
  "kunci": 1,
  "langkah": [
   "Rumus: jarak = kecepatan &times; waktu. Bagian pertama: 60 &times; 1,5 = 90 km.",
   "Ubah 45 menit ke jam: 45 &divide; 60 = 0,75 jam.",
   "Bagian kedua: 80 &times; 0,75 = 60 km.",
   "Jarak total = 90 + 60 = 150 km. Waktu total = 1,5 + 0,75 = 2,25 jam.",
   "Kecepatan rata-rata = jarak total &divide; waktu total = 150 &divide; 2,25, hasilnya sekitar 66,7 km/jam.",
   "Hati-hati: jangan hanya merata-ratakan 60 dan 80 (hasilnya 70), karena lamanya perjalanan kedua bagian berbeda."
  ],
  "jawaban": "B. 66,7 km/jam"
 },
 {
  "no": 107,
  "elemen": "Bilangan",
  "sub": "Laju Perubahan",
  "komp": "Menyelesaikan masalah sehari-hari terkait laju perubahan",
  "tipe": "MCMA",
  "teks": "<p>Sebuah bak berkapasitas 400 liter awalnya berisi 80 liter air. Air masuk dari keran dengan laju 12 liter/menit, sedangkan air keluar melalui lubang dengan laju 4 liter/menit. Keran dan lubang berfungsi bersamaan.</p><p>Manakah pernyataan yang benar? Pilih semua jawaban benar!</p>",
  "opsi": [
   "Laju pertambahan air bersih di dalam bak adalah 8 liter/menit.",
   "Bak penuh setelah 40 menit.",
   "Setelah 20 menit, bak berisi 160 liter.",
   "Setelah 30 menit, bak berisi 320 liter."
  ],
  "kunci": [
   0,
   1,
   3
  ],
  "langkah": [
   "Hitung laju bersih: air masuk dikurangi air keluar. 12 &minus; 4 = 8 liter per menit. Pernyataan 1 <b>benar</b>.",
   "Hitung ruang kosong di bak: 400 &minus; 80 = 320 liter.",
   "Waktu sampai penuh = 320 &divide; 8 = 40 menit. Pernyataan 2 <b>benar</b>.",
   "Isi setelah 20 menit: tambahan air 8 &times; 20 = 160 liter. Jangan lupa isi awal 80 liter, jadi 80 + 160 = 240 liter. Pernyataan 3 (160 liter) <b>salah</b>.",
   "Isi setelah 30 menit: tambahan 8 &times; 30 = 240 liter, jadi 80 + 240 = 320 liter. Pernyataan 4 <b>benar</b>."
  ],
  "jawaban": "Pernyataan 1, 2, dan 4"
 },
 {
  "no": 108,
  "elemen": "Aljabar",
  "sub": "Bentuk Aljabar",
  "komp": "Bentuk aljabar dan sifat-sifat operasinya",
  "tipe": "PG",
  "teks": "<p>Bentuk paling sederhana dari 3(2x &minus; 4) &minus; 2(x &minus; 5) adalah &hellip;</p>",
  "opsi": [
   "4x &minus; 22",
   "4x &minus; 2",
   "8x &minus; 2",
   "4x + 2"
  ],
  "kunci": 1,
  "langkah": [
   "Kalikan 3 ke dalam kurung pertama: 3 &times; 2x = 6x dan 3 &times; (&minus;4) = &minus;12. Hasilnya 6x &minus; 12.",
   "Kalikan &minus;2 ke dalam kurung kedua: &minus;2 &times; x = &minus;2x dan &minus;2 &times; (&minus;5) = +10. Ingat: minus kali minus hasilnya plus.",
   "Tulis gabungannya: 6x &minus; 12 &minus; 2x + 10.",
   "Kumpulkan suku yang memuat x: 6x &minus; 2x = 4x.",
   "Kumpulkan angka biasa: &minus;12 + 10 = &minus;2.",
   "Hasil akhirnya 4x &minus; 2."
  ],
  "jawaban": "B. 4x &minus; 2"
 },
 {
  "no": 109,
  "elemen": "Aljabar",
  "sub": "Bentuk Aljabar",
  "komp": "Bentuk aljabar dan sifat-sifat operasinya",
  "tipe": "KAT",
  "teks": "<p>Sebuah persegi panjang memiliki panjang (3x + 2) cm dan lebar (x + 4) cm.</p><p>Tentukan Benar atau Salah!</p>",
  "opsi": [
   "Keliling persegi panjang tersebut adalah (8x + 12) cm.",
   "Jika x = 3, luas persegi panjang tersebut adalah 77 cm&sup2;.",
   "Jika keliling persegi panjang 52 cm, maka x = 6."
  ],
  "kunci": [
   true,
   true,
   false
  ],
  "langkah": [
   "Rumus keliling persegi panjang = 2 &times; (panjang + lebar). Jumlahkan dulu: (3x + 2) + (x + 4) = 4x + 6.",
   "Keliling = 2 &times; (4x + 6) = 8x + 12. Pernyataan A <b>benar</b>.",
   "Pernyataan B: ganti x dengan 3. Panjang = 3 &times; 3 + 2 = 11. Lebar = 3 + 4 = 7. Luas = 11 &times; 7 = 77 cm&sup2;. <b>Benar</b>.",
   "Pernyataan C: keliling 52, jadi 8x + 12 = 52. Kurangi 12: 8x = 40. Bagi 8: x = 5. Bukan 6. <b>Salah</b>."
  ],
  "jawaban": "Benar &ndash; Benar &ndash; Salah"
 },
 {
  "no": 110,
  "elemen": "Aljabar",
  "sub": "Persamaan dan Pertidaksamaan Linier",
  "komp": "Sistem persamaan linear dua variabel",
  "tipe": "PG",
  "teks": "<p>Di sebuah toko, harga 2 buku dan 3 pensil adalah Rp19.000,00, sedangkan harga 3 buku dan 1 pensil adalah Rp18.000,00. Harga 4 buku dan 2 pensil adalah &hellip;</p>",
  "opsi": [
   "Rp24.000,00",
   "Rp26.000,00",
   "Rp28.000,00",
   "Rp30.000,00"
  ],
  "kunci": 1,
  "langkah": [
   "Beri nama: harga buku = b, harga pensil = p.",
   "Tulis soal dalam persamaan: (1) 2b + 3p = 19.000 dan (2) 3b + p = 18.000.",
   "Dari persamaan (2), pindahkan 3b: p = 18.000 &minus; 3b.",
   "Masukkan ke persamaan (1): 2b + 3(18.000 &minus; 3b) = 19.000, jadi 2b + 54.000 &minus; 9b = 19.000.",
   "Sederhanakan: &minus;7b + 54.000 = 19.000, sehingga &minus;7b = &minus;35.000, maka b = 5.000.",
   "Cari p: 18.000 &minus; 3 &times; 5.000 = 3.000.",
   "Cek persamaan (1): 2 &times; 5.000 + 3 &times; 3.000 = 10.000 + 9.000 = 19.000. Cocok.",
   "Soal bertanya 4 buku + 2 pensil: 4 &times; 5.000 + 2 &times; 3.000 = 20.000 + 6.000 = 26.000."
  ],
  "jawaban": "B. Rp26.000,00"
 },
 {
  "no": 111,
  "elemen": "Aljabar",
  "sub": "Persamaan dan Pertidaksamaan Linier",
  "komp": "Pertidaksamaan linear satu variabel",
  "tipe": "MCMA",
  "teks": "<p>Tarif parkir sebuah mal adalah Rp3.000,00 untuk jam pertama dan Rp2.000,00 untuk setiap jam berikutnya. Dewi membawa uang Rp15.000,00 khusus untuk parkir. Misalkan x adalah lama parkir (jam, x &ge; 1).</p><p>Manakah pernyataan yang benar? Pilih semua jawaban benar!</p>",
  "opsi": [
   "Permasalahan dapat dimodelkan dengan 3.000 + 2.000(x &minus; 1) &le; 15.000.",
   "Lama parkir maksimum yang dapat dibayar Dewi adalah 7 jam.",
   "Jika Dewi parkir 8 jam, biaya parkirnya Rp17.000,00.",
   "Jika Dewi parkir 5 jam, biaya parkirnya Rp13.000,00."
  ],
  "kunci": [
   0,
   1,
   2
  ],
  "langkah": [
   "Jam pertama Rp3.000. Jam berikutnya (x &minus; 1) jam, masing-masing Rp2.000. Uang Dewi paling banyak 15.000, jadi modelnya 3.000 + 2.000(x &minus; 1) &le; 15.000. Pernyataan 1 <b>benar</b>.",
   "Selesaikan: kurangi 3.000 di kedua sisi, 2.000(x &minus; 1) &le; 12.000.",
   "Bagi 2.000: x &minus; 1 &le; 6, maka x &le; 7. Parkir paling lama 7 jam. Pernyataan 2 <b>benar</b>.",
   "Parkir 8 jam: 3.000 + 2.000 &times; 7 = 3.000 + 14.000 = 17.000. Pernyataan 3 <b>benar</b>.",
   "Parkir 5 jam: 3.000 + 2.000 &times; 4 = 3.000 + 8.000 = 11.000, bukan 13.000. Pernyataan 4 <b>salah</b>."
  ],
  "jawaban": "Pernyataan 1, 2, dan 3"
 },
 {
  "no": 112,
  "elemen": "Aljabar",
  "sub": "Persamaan dan Pertidaksamaan Linier",
  "komp": "Sistem persamaan linear dua variabel",
  "tipe": "KAT",
  "teks": "<p>Pak Andi memelihara kambing dan ayam, seluruhnya 20 ekor. Jumlah kaki seluruh hewan tersebut adalah 56.</p><p>Tentukan Benar atau Salah!</p>",
  "opsi": [
   "Banyak kambing adalah 8 ekor.",
   "Banyak ayam lebih banyak daripada banyak kambing.",
   "Jika seekor kambing dijual Rp2.000.000,00 dan seekor ayam Rp100.000,00, hasil penjualan seluruhnya lebih dari Rp18.000.000,00."
  ],
  "kunci": [
   true,
   true,
   false
  ],
  "langkah": [
   "Beri nama: kambing = k, ayam = a. Jumlah hewan: k + a = 20. Jumlah kaki (kambing 4 kaki, ayam 2 kaki): 4k + 2a = 56.",
   "Bagi persamaan kedua dengan 2 supaya lebih mudah: 2k + a = 28.",
   "Kurangkan dengan persamaan pertama: (2k + a) &minus; (k + a) = 28 &minus; 20, hasilnya k = 8.",
   "Cari ayam: a = 20 &minus; 8 = 12.",
   "Pernyataan A: kambing 8 ekor. <b>Benar</b>. Pernyataan B: ayam 12 lebih banyak dari kambing 8. <b>Benar</b>.",
   "Pernyataan C: kambing 8 &times; 2.000.000 = 16.000.000. Ayam 12 &times; 100.000 = 1.200.000. Jumlahnya 17.200.000, tidak lebih dari 18.000.000. <b>Salah</b>."
  ],
  "jawaban": "Benar &ndash; Benar &ndash; Salah"
 },
 {
  "no": 113,
  "elemen": "Aljabar",
  "sub": "Fungsi",
  "komp": "Relasi dan fungsi (domain, kodomain, range)",
  "tipe": "PG",
  "teks": "<p>Diketahui fungsi f(x) = 2x &minus; 3 dengan domain {&minus;1, 0, 2, 4}. Daerah hasil (range) fungsi tersebut adalah &hellip;</p>",
  "opsi": [
   "{&minus;5, &minus;3, 1, 5}",
   "{&minus;5, &minus;3, &minus;1, 5}",
   "{&minus;1, 0, 2, 4}",
   "{&minus;3, &minus;1, 1, 5}"
  ],
  "kunci": 0,
  "langkah": [
   "Range adalah semua hasil f(x) dari anggota domain. Jadi kita hitung f untuk setiap anggota domain.",
   "f(&minus;1) = 2 &times; (&minus;1) &minus; 3 = &minus;2 &minus; 3 = &minus;5.",
   "f(0) = 2 &times; 0 &minus; 3 = &minus;3.",
   "f(2) = 2 &times; 2 &minus; 3 = 4 &minus; 3 = 1.",
   "f(4) = 2 &times; 4 &minus; 3 = 8 &minus; 3 = 5.",
   "Kumpulkan hasilnya: {&minus;5, &minus;3, 1, 5}."
  ],
  "jawaban": "A. {&minus;5, &minus;3, 1, 5}"
 },
 {
  "no": 114,
  "elemen": "Aljabar",
  "sub": "Fungsi",
  "komp": "Relasi dan fungsi (domain, kodomain, range)",
  "tipe": "MCMA",
  "teks": "<p>Relasi dari himpunan A = {1, 2, 3, 4} ke himpunan B = {a, b, c, d} dinyatakan dengan pasangan berurutan {(1, a), (2, b), (3, b), (4, c)}.</p><p>Manakah pernyataan yang benar? Pilih semua jawaban benar!</p>",
  "opsi": [
   "Relasi tersebut merupakan fungsi.",
   "Daerah hasil relasi tersebut adalah {a, b, c}.",
   "Daerah kawan (kodomain) relasi tersebut adalah {a, b, c}.",
   "Relasi tersebut bukan fungsi karena anggota B yaitu b memiliki dua pasangan di A."
  ],
  "kunci": [
   0,
   1
  ],
  "langkah": [
   "Ingat aturan fungsi: setiap anggota A harus punya <b>tepat satu</b> pasangan di B.",
   "Periksa: 1 &rarr; a, 2 &rarr; b, 3 &rarr; b, 4 &rarr; c. Semua anggota A punya satu pasangan, jadi ini fungsi. Pernyataan 1 <b>benar</b>.",
   "Range = anggota B yang benar-benar menjadi pasangan, yaitu a, b, dan c. Pernyataan 2 <b>benar</b>.",
   "Kodomain = seluruh himpunan B = {a, b, c, d}. Pernyataan 3 (tanpa d) <b>salah</b>.",
   "Anggota B boleh dipakai oleh dua anggota A. Yang tidak boleh adalah satu anggota A punya dua pasangan. Pernyataan 4 <b>salah</b>."
  ],
  "jawaban": "Pernyataan 1 dan 2"
 },
 {
  "no": 115,
  "elemen": "Aljabar",
  "sub": "Barisan dan Deret",
  "komp": "Barisan dan deret aritmetika",
  "tipe": "PG",
  "teks": "<p>Lina menabung setiap bulan. Pada bulan pertama ia menabung Rp50.000,00, dan setiap bulan berikutnya tabungannya bertambah Rp15.000,00 dari bulan sebelumnya. Total tabungan Lina selama 12 bulan adalah &hellip;</p>",
  "opsi": [
   "Rp1.440.000,00",
   "Rp1.530.000,00",
   "Rp1.590.000,00",
   "Rp1.620.000,00"
  ],
  "kunci": 2,
  "langkah": [
   "Ini deret aritmetika (tiap bulan bertambah sama banyak). Catat: a = 50.000 (bulan pertama), b = 15.000 (tambahan), n = 12 (bulan).",
   "Rumus jumlah: S = n/2 &times; (2a + (n &minus; 1) &times; b).",
   "Hitung (n &minus; 1) &times; b = 11 &times; 15.000 = 165.000.",
   "Hitung 2a = 2 &times; 50.000 = 100.000. Isi kurung: 100.000 + 165.000 = 265.000.",
   "Hitung n/2 = 12/2 = 6. Jadi S = 6 &times; 265.000 = 1.590.000.",
   "Cek cara lain: tabungan bulan ke-12 = 50.000 + 165.000 = 215.000. Rata-rata (50.000 + 215.000) &divide; 2 = 132.500. Kali 12 bulan = 1.590.000. Sama."
  ],
  "jawaban": "C. Rp1.590.000,00"
 },
 {
  "no": 116,
  "elemen": "Aljabar",
  "sub": "Barisan dan Deret",
  "komp": "Barisan berhingga bilangan",
  "tipe": "KAT",
  "teks": "<p>Batang korek api disusun membentuk deretan persegi: pola ke-1 memerlukan 5 batang, pola ke-2 memerlukan 9 batang, pola ke-3 memerlukan 13 batang, pola ke-4 memerlukan 17 batang, dan seterusnya.</p><p>Tentukan Benar atau Salah!</p>",
  "opsi": [
   "Pola ke-10 memerlukan 41 batang korek api.",
   "Dengan 100 batang korek api, dapat dibentuk tepat pola ke-25.",
   "Selisih banyak batang pola ke-7 dan pola ke-4 adalah 12."
  ],
  "kunci": [
   true,
   false,
   true
  ],
  "langkah": [
   "Lihat pola: 5, 9, 13, 17. Setiap pola bertambah 4. Rumusnya 4n + 1 (cek: n = 1 menjadi 5, n = 2 menjadi 9).",
   "Pernyataan A: pola ke-10 = 4 &times; 10 + 1 = 41. <b>Benar</b>.",
   "Pernyataan B: cari n dari 4n + 1 = 100. Maka 4n = 99 dan n = 24,75, bukan bilangan bulat. Pola ke-25 butuh 4 &times; 25 + 1 = 101 batang. <b>Salah</b>.",
   "Pernyataan C: pola ke-7 = 4 &times; 7 + 1 = 29. Pola ke-4 = 17. Selisihnya 29 &minus; 17 = 12. <b>Benar</b>."
  ],
  "jawaban": "Benar &ndash; Salah &ndash; Benar"
 },
 {
  "no": 117,
  "elemen": "Geometri dan Pengukuran",
  "sub": "Objek Geometri",
  "komp": "Hubungan antar-sudut pada dua garis sejajar yang dipotong transversal",
  "tipe": "KAT",
  "teks": "<p>Garis k sejajar dengan garis l, dan keduanya dipotong oleh garis m. Sudut P dan sudut Q terletak di antara garis k dan l (di dalam) dan berada pada sisi yang sama dari garis m (sudut dalam sepihak). Besar sudut P adalah (2x + 10)&deg; dan besar sudut Q adalah (3x + 20)&deg;.</p><p>Tentukan Benar atau Salah!</p>",
  "opsi": [
   "Nilai x adalah 30.",
   "Besar sudut Q adalah 110&deg;.",
   "Sudut P dan sudut Q sama besar."
  ],
  "kunci": [
   true,
   true,
   false
  ],
  "langkah": [
   "Ingat: sudut dalam sepihak pada garis sejajar jumlahnya 180&deg;.",
   "Tulis persamaan: (2x + 10) + (3x + 20) = 180, jadi 5x + 30 = 180.",
   "Kurangi 30: 5x = 150. Bagi 5: x = 30. Pernyataan A <b>benar</b>.",
   "Cari sudut P = 2 &times; 30 + 10 = 70&deg;. Cari sudut Q = 3 &times; 30 + 20 = 110&deg;. Pernyataan B <b>benar</b>.",
   "Sudut P (70&deg;) tidak sama dengan sudut Q (110&deg;). Pernyataan C <b>salah</b>."
  ],
  "jawaban": "Benar &ndash; Benar &ndash; Salah"
 },
 {
  "no": 118,
  "elemen": "Geometri dan Pengukuran",
  "sub": "Objek Geometri",
  "komp": "Kekongruenan dan kesebangunan bangun datar",
  "tipe": "PG",
  "teks": "<p>Sebuah tongkat setinggi 1,5 m yang ditegakkan di tanah menghasilkan bayangan 2 m. Pada saat yang sama, bayangan sebuah pohon adalah 12 m. Tinggi pohon tersebut adalah &hellip;</p>",
  "opsi": [
   "8 m",
   "9 m",
   "10,5 m",
   "16 m"
  ],
  "kunci": 1,
  "langkah": [
   "Tongkat dan pohon membentuk dua segitiga yang sebangun, jadi perbandingan tinggi dan bayangannya sama.",
   "Tulis: tinggi tongkat / bayangan tongkat = tinggi pohon / bayangan pohon, yaitu 1,5 / 2 = t / 12.",
   "Kali silang: t &times; 2 = 1,5 &times; 12.",
   "Hitung: 1,5 &times; 12 = 18, jadi 2t = 18.",
   "Bagi 2: t = 9."
  ],
  "jawaban": "B. 9 m"
 },
 {
  "no": 119,
  "elemen": "Geometri dan Pengukuran",
  "sub": "Objek Geometri",
  "komp": "Kekongruenan dan kesebangunan bangun datar",
  "tipe": "KAT",
  "teks": "<p>Sebuah segitiga siku-siku memiliki dua sisi siku-siku yang panjangnya 9 cm dan 12 cm.</p><p>Tentukan Benar atau Salah!</p>",
  "opsi": [
   "Panjang sisi miring segitiga tersebut adalah 15 cm.",
   "Segitiga siku-siku dengan panjang sisi 6 cm, 8 cm, dan 10 cm sebangun dengan segitiga tersebut.",
   "Luas segitiga tersebut adalah 108 cm&sup2;."
  ],
  "kunci": [
   true,
   true,
   false
  ],
  "langkah": [
   "Cari sisi miring dengan rumus Pythagoras: &radic;(9&sup2; + 12&sup2;) = &radic;(81 + 144) = &radic;225 = 15 cm. Pernyataan A <b>benar</b>.",
   "Bandingkan sisi segitiga: 9 : 12 : 15. Bagi semuanya dengan 3, hasilnya 3 : 4 : 5.",
   "Segitiga 6, 8, 10: bagi semuanya dengan 2, hasilnya 3 : 4 : 5. Perbandingannya sama, jadi sebangun. Pernyataan B <b>benar</b>.",
   "Luas segitiga = &frac12; &times; alas &times; tinggi = &frac12; &times; 9 &times; 12 = 54 cm&sup2;. Angka 108 muncul kalau lupa dikali &frac12;. Pernyataan C <b>salah</b>."
  ],
  "jawaban": "Benar &ndash; Benar &ndash; Salah"
 },
 {
  "no": 120,
  "elemen": "Geometri dan Pengukuran",
  "sub": "Pengukuran",
  "komp": "Keliling dan luas bangun datar (segi banyak, lingkaran, gabungan)",
  "tipe": "KAT",
  "teks": "<p>Sebuah taman berbentuk persegi panjang berukuran 20 m &times; 14 m. Di dalam taman terdapat kolam berbentuk lingkaran dengan diameter 14 m. Gunakan &pi; = 22/7.</p><p>Tentukan Benar atau Salah!</p>",
  "opsi": [
   "Luas kolam adalah 154 m&sup2;.",
   "Luas daerah taman di luar kolam adalah 126 m&sup2;.",
   "Keliling kolam adalah 88 m."
  ],
  "kunci": [
   true,
   true,
   false
  ],
  "langkah": [
   "Cari jari-jari kolam: diameter 14 m, jadi r = 14 &divide; 2 = 7 m.",
   "Luas kolam = &pi; &times; r &times; r = 22/7 &times; 7 &times; 7. Coret 7 dengan 7, sisa 22 &times; 7 = 154 m&sup2;. Pernyataan A <b>benar</b>.",
   "Luas taman = 20 &times; 14 = 280 m&sup2;.",
   "Luas di luar kolam = 280 &minus; 154 = 126 m&sup2;. Pernyataan B <b>benar</b>.",
   "Keliling kolam = &pi; &times; diameter = 22/7 &times; 14 = 44 m. Angka 88 itu dua kali lipatnya. Pernyataan C <b>salah</b>."
  ],
  "jawaban": "Benar &ndash; Benar &ndash; Salah"
 },
 {
  "no": 121,
  "elemen": "Geometri dan Pengukuran",
  "sub": "Objek Geometri",
  "komp": "Jaring-jaring dan luas permukaan bangun ruang",
  "tipe": "PG",
  "teks": "<p>Sebuah kotak kado berbentuk balok berukuran 20 cm &times; 10 cm &times; 5 cm akan dibungkus dengan kertas kado tanpa ada bagian yang saling menumpuk. Luas kertas kado minimum yang diperlukan adalah &hellip;</p>",
  "opsi": [
   "350 cm&sup2;",
   "700 cm&sup2;",
   "800 cm&sup2;",
   "1.000 cm&sup2;"
  ],
  "kunci": 1,
  "langkah": [
   "Balok punya 6 sisi, terdiri dari 3 pasang sisi yang sama: (panjang &times; lebar), (panjang &times; tinggi), dan (lebar &times; tinggi).",
   "Hitung tiap pasang: 20 &times; 10 = 200; 20 &times; 5 = 100; 10 &times; 5 = 50.",
   "Jumlahkan: 200 + 100 + 50 = 350.",
   "Karena ada dua sisi untuk tiap pasang, kalikan 2: 2 &times; 350 = 700 cm&sup2;."
  ],
  "jawaban": "B. 700 cm&sup2;"
 },
 {
  "no": 122,
  "elemen": "Geometri dan Pengukuran",
  "sub": "Transformasi Geometri",
  "komp": "Transformasi tunggal dan gabungan",
  "tipe": "PG",
  "teks": "<p>Titik A(3, &minus;2) dicerminkan terhadap sumbu-Y, kemudian hasilnya ditranslasi oleh T(&minus;1, 4). Koordinat bayangan akhir titik A adalah &hellip;</p>",
  "opsi": [
   "(&minus;4, 2)",
   "(2, 2)",
   "(&minus;2, &minus;6)",
   "(&minus;4, &minus;6)"
  ],
  "kunci": 0,
  "langkah": [
   "Langkah pertama: pencerminan terhadap sumbu-Y. Aturannya (x, y) menjadi (&minus;x, y). Jadi (3, &minus;2) menjadi (&minus;3, &minus;2).",
   "Langkah kedua: translasi (&minus;1, 4). Tambahkan &minus;1 pada x dan 4 pada y.",
   "x baru = &minus;3 + (&minus;1) = &minus;4. y baru = &minus;2 + 4 = 2.",
   "Bayangan akhirnya (&minus;4, 2)."
  ],
  "jawaban": "A. (&minus;4, 2)"
 },
 {
  "no": 123,
  "elemen": "Geometri dan Pengukuran",
  "sub": "Transformasi Geometri",
  "komp": "Transformasi tunggal (dilatasi)",
  "tipe": "KAT",
  "teks": "<p>Segitiga ABC memiliki titik sudut A(1, 1), B(4, 1), dan C(1, 3). Segitiga tersebut didilatasi dengan pusat O(0, 0) dan faktor skala 2 menghasilkan segitiga A&prime;B&prime;C&prime;.</p><p>Tentukan Benar atau Salah!</p>",
  "opsi": [
   "Koordinat B&prime; adalah (8, 2).",
   "Luas segitiga A&prime;B&prime;C&prime; adalah 4 kali luas segitiga ABC.",
   "Panjang A&prime;C&prime; adalah 6 satuan."
  ],
  "kunci": [
   true,
   true,
   false
  ],
  "langkah": [
   "Dilatasi dengan pusat O dan faktor 2: setiap koordinat dikali 2, yaitu (x, y) menjadi (2x, 2y).",
   "Hitung: A&prime;(2, 2), B&prime;(8, 2), C&prime;(2, 6). Pernyataan A (B&prime; = (8, 2)) <b>benar</b>.",
   "Luas ABC: alas AB = 4 &minus; 1 = 3, tinggi = 3 &minus; 1 = 2. Luas = &frac12; &times; 3 &times; 2 = 3.",
   "Luas A&prime;B&prime;C&prime;: alas = 8 &minus; 2 = 6, tinggi = 6 &minus; 2 = 4. Luas = &frac12; &times; 6 &times; 4 = 12. Karena 12 = 4 &times; 3, pernyataan B <b>benar</b>.",
   "Panjang AC = 3 &minus; 1 = 2. Panjang A&prime;C&prime; = 6 &minus; 2 = 4 (dua kali AC), bukan 6. Pernyataan C <b>salah</b>."
  ],
  "jawaban": "Benar &ndash; Benar &ndash; Salah"
 },
 {
  "no": 124,
  "elemen": "Geometri dan Pengukuran",
  "sub": "Pengukuran",
  "komp": "Volume bangun ruang (prisma dan limas)",
  "tipe": "PG",
  "teks": "<p>Sebuah wadah berbentuk limas segiempat beraturan dengan alas persegi bersisi 12 cm dan tinggi 15 cm terisi penuh pasir. Seluruh pasir tersebut dituang ke kotak berbentuk balok yang alasnya berukuran 10 cm &times; 6 cm. Tinggi pasir di dalam kotak adalah &hellip;</p>",
  "opsi": [
   "8 cm",
   "12 cm",
   "24 cm",
   "36 cm"
  ],
  "kunci": 1,
  "langkah": [
   "Cari volume limas. Rumusnya: volume limas = &frac13; &times; luas alas &times; tinggi.",
   "Luas alas (persegi) = 12 &times; 12 = 144 cm&sup2;.",
   "Hitung: &frac13; &times; 144 = 48. Lalu 48 &times; 15 = 720 cm&sup3;. Jadi pasirnya 720 cm&sup3;.",
   "Pasir dituang ke kotak. Volume pasir tetap 720 cm&sup3;. Luas alas kotak = 10 &times; 6 = 60 cm&sup2;.",
   "Rumus volume balok = luas alas &times; tinggi, jadi tinggi = volume &divide; luas alas = 720 &divide; 60 = 12 cm.",
   "Hati-hati: kalau lupa mengalikan &frac13;, hasilnya 2.160 &divide; 60 = 36 cm. Itu jawaban jebakan."
  ],
  "jawaban": "B. 12 cm"
 },
 {
  "no": 125,
  "elemen": "Geometri dan Pengukuran",
  "sub": "Pengukuran",
  "komp": "Volume bangun ruang (prisma, limas, dan bola)",
  "tipe": "PG",
  "teks": "<p>Sebuah bak berbentuk balok berukuran 80 cm &times; 50 cm &times; 40 cm berisi air sebanyak &frac34; bagian. Kemudian air diambil dengan ember berkapasitas 8 liter sebanyak 5 kali. Sisa air di dalam bak adalah &hellip;</p>",
  "opsi": [
   "40 liter",
   "60 liter",
   "80 liter",
   "100 liter"
  ],
  "kunci": 2,
  "langkah": [
   "Hitung volume bak: 80 &times; 50 &times; 40. Mulai 80 &times; 50 = 4.000, lalu 4.000 &times; 40 = 160.000 cm&sup3;.",
   "Ubah ke liter: 160.000 &divide; 1.000 = 160 liter.",
   "Bak terisi &frac34; bagian: 160 &divide; 4 = 40, lalu 40 &times; 3 = 120 liter.",
   "Air yang diambil: 5 ember &times; 8 liter = 40 liter.",
   "Sisa air = 120 &minus; 40 = 80 liter."
  ],
  "jawaban": "C. 80 liter"
 },
 {
  "no": 126,
  "elemen": "Data dan Peluang",
  "sub": "Data",
  "komp": "Penentuan rerata, median, modus, dan jangkauan",
  "tipe": "MCMA",
  "teks": "<p>Nilai ulangan matematika 10 siswa adalah: 6, 7, 7, 8, 8, 8, 8, 9, 9, 10.</p><p>Manakah pernyataan yang benar? Pilih semua jawaban benar!</p>",
  "opsi": [
   "Rata-rata nilai adalah 8.",
   "Median nilai adalah 8.",
   "Modus nilai adalah 7.",
   "Jangkauan nilai adalah 4."
  ],
  "kunci": [
   0,
   1,
   3
  ],
  "langkah": [
   "Hitung jumlah semua nilai: 6 + 7 + 7 + 8 + 8 + 8 + 8 + 9 + 9 + 10 = 80. Banyak data = 10.",
   "Rata-rata = jumlah &divide; banyak data = 80 &divide; 10 = 8. Pernyataan 1 <b>benar</b>.",
   "Median = nilai tengah. Data sudah urut. Dengan 10 data, tengahnya data ke-5 dan ke-6, yaitu 8 dan 8. Median = (8 + 8) &divide; 2 = 8. Pernyataan 2 <b>benar</b>.",
   "Modus = nilai yang paling sering muncul. Nilai 8 muncul 4 kali, nilai 7 hanya 2 kali. Modus = 8, bukan 7. Pernyataan 3 <b>salah</b>.",
   "Jangkauan = nilai terbesar &minus; nilai terkecil = 10 &minus; 6 = 4. Pernyataan 4 <b>benar</b>."
  ],
  "jawaban": "Pernyataan 1, 2, dan 4"
 },
 {
  "no": 127,
  "elemen": "Data dan Peluang",
  "sub": "Data",
  "komp": "Penyajian dan penginterpretasian data",
  "tipe": "PG",
  "teks": "<p>Data peserta ekstrakurikuler di sebuah sekolah disajikan pada tabel berikut.</p><table class=\"kat\"><tr><th>Ekstrakurikuler</th><th>Pramuka</th><th>PMR</th><th>Basket</th><th>Musik</th></tr><tr><td>Jumlah siswa</td><td class=\"c\">40</td><td class=\"c\">25</td><td class=\"c\">20</td><td class=\"c\">15</td></tr></table><p>Jika data disajikan dengan diagram lingkaran, besar sudut juring untuk PMR adalah &hellip;</p>",
  "opsi": [
   "60&deg;",
   "75&deg;",
   "90&deg;",
   "100&deg;"
  ],
  "kunci": 2,
  "langkah": [
   "Jumlahkan semua siswa: 40 + 25 + 20 + 15 = 100.",
   "Bagian PMR = 25 dari 100, atau 25/100.",
   "Satu lingkaran penuh = 360&deg;. Sudut PMR = 25/100 &times; 360&deg;.",
   "Hitung: 360 &divide; 4 = 90 (karena 25/100 sama dengan seperempat). Sudutnya 90&deg;."
  ],
  "jawaban": "C. 90&deg;"
 },
 {
  "no": 128,
  "elemen": "Data dan Peluang",
  "sub": "Data",
  "komp": "Penentuan dan penaksiran rerata",
  "tipe": "KAT",
  "teks": "<p>Rata-rata lima nilai ulangan Rina adalah 80. Setelah mengikuti ulangan keenam, rata-rata keenam nilainya menjadi 82.</p><p>Tentukan Benar atau Salah!</p>",
  "opsi": [
   "Jumlah lima nilai pertama Rina adalah 400.",
   "Nilai ulangan keenam Rina adalah 92.",
   "Jika nilai ulangan keenam hanya 76, rata-rata keenam nilai lebih dari 80."
  ],
  "kunci": [
   true,
   true,
   false
  ],
  "langkah": [
   "Rumus: jumlah nilai = rata-rata &times; banyak nilai.",
   "Lima nilai pertama: 5 &times; 80 = 400. Pernyataan A <b>benar</b>.",
   "Enam nilai: 6 &times; 82 = 492.",
   "Nilai ke-6 = jumlah enam nilai &minus; jumlah lima nilai = 492 &minus; 400 = 92. Pernyataan B <b>benar</b>.",
   "Pernyataan C: jika nilai ke-6 hanya 76, jumlahnya 400 + 76 = 476. Rata-rata = 476 &divide; 6 &asymp; 79,3. Itu kurang dari 80. Pernyataan C <b>salah</b>."
  ],
  "jawaban": "Benar &ndash; Benar &ndash; Salah"
 },
 {
  "no": 129,
  "elemen": "Data dan Peluang",
  "sub": "Peluang",
  "komp": "Peluang kejadian tunggal",
  "tipe": "PG",
  "teks": "<p>Sebuah kantong berisi 5 bola merah, 3 bola biru, dan 2 bola hijau. Satu bola diambil secara acak. Peluang terambilnya bola yang bukan merah adalah &hellip;</p>",
  "opsi": [
   "1/5",
   "3/10",
   "1/2",
   "3/5"
  ],
  "kunci": 2,
  "langkah": [
   "Hitung semua bola: 5 + 3 + 2 = 10 bola.",
   "Bola yang bukan merah adalah bola biru dan hijau: 3 + 2 = 5 bola.",
   "Peluang = banyak yang diinginkan &divide; banyak semua = 5/10.",
   "Sederhanakan: bagi 5, hasilnya 1/2."
  ],
  "jawaban": "C. 1/2"
 },
 {
  "no": 130,
  "elemen": "Data dan Peluang",
  "sub": "Peluang",
  "komp": "Peluang dan frekuensi relatif dari kejadian tunggal",
  "tipe": "MCMA",
  "teks": "<p>Sebuah dadu bersisi enam dilempar 60 kali. Mata dadu 6 muncul sebanyak 14 kali.</p><p>Manakah pernyataan yang benar? Pilih semua jawaban benar!</p>",
  "opsi": [
   "Frekuensi relatif munculnya mata dadu 6 adalah 7/30.",
   "Peluang teoritis munculnya mata dadu 6 adalah 1/6.",
   "Frekuensi harapan munculnya mata dadu 6 pada 120 kali lemparan adalah 20.",
   "Frekuensi relatif munculnya mata dadu 6 sama dengan peluang teoritisnya."
  ],
  "kunci": [
   0,
   1,
   2
  ],
  "langkah": [
   "Frekuensi relatif = berapa kali muncul &divide; banyak lemparan = 14/60. Sederhanakan dengan membagi 2: 7/30. Pernyataan 1 <b>benar</b>.",
   "Dadu punya 6 sisi sama peluangnya, jadi peluang teoritis mata 6 adalah 1/6. Pernyataan 2 <b>benar</b>.",
   "Frekuensi harapan = banyak lemparan &times; peluang teoritis = 120 &times; 1/6 = 20. Pernyataan 3 <b>benar</b>.",
   "Bandingkan: 7/30 &asymp; 0,23 sedangkan 1/6 &asymp; 0,17. Tidak sama. Pernyataan 4 <b>salah</b>."
  ],
  "jawaban": "Pernyataan 1, 2, dan 3"
 },
 {
  "no": 131,
  "elemen": "Data dan Peluang",
  "sub": "Peluang",
  "komp": "Peluang dan frekuensi relatif dari kejadian tunggal",
  "tipe": "KAT",
  "teks": "<p>Dari sampel 200 produk, ditemukan 8 produk cacat. Data tersebut digunakan untuk memperkirakan peluang produk cacat.</p><p>Tentukan Benar atau Salah!</p>",
  "opsi": [
   "Peluang sebuah produk cacat diperkirakan 0,04.",
   "Dari 5.000 produk, diperkirakan ada 200 produk cacat.",
   "Peluang sebuah produk tidak cacat diperkirakan 0,94."
  ],
  "kunci": [
   true,
   true,
   false
  ],
  "langkah": [
   "Peluang cacat = produk cacat &divide; semua sampel = 8/200 = 0,04. Pernyataan A <b>benar</b>.",
   "Frekuensi harapan = banyak produk &times; peluang = 5.000 &times; 0,04 = 200. Pernyataan B <b>benar</b>.",
   "Peluang tidak cacat = 1 &minus; peluang cacat = 1 &minus; 0,04 = 0,96, bukan 0,94. Pernyataan C <b>salah</b>."
  ],
  "jawaban": "Benar &ndash; Benar &ndash; Salah"
 },
 {
  "no": 132,
  "elemen": "Bilangan",
  "sub": "Bilangan Real",
  "komp": "Operasi aritmetika pada bilangan",
  "tipe": "PG",
  "teks": "<p>Dina berbelanja di toko perlengkapan sekolah. Ia membeli 2 buku gambar seharga Rp9.000,00 per buah dan 2 pensil warna seharga Rp6.000,00 per kotak. Toko sedang mengadakan promo &ldquo;Beli 4 Lebih Hemat&rdquo;: untuk setiap 4 barang yang dibeli (jenis apa pun), pembeli tidak perlu membayar satu barang yang harganya paling murah di antara keempat barang itu.</p><p>Berapa uang yang harus dibayar Dina?</p>",
  "opsi": [
   "Rp27.000,00",
   "Rp24.000,00",
   "Rp30.000,00",
   "Rp33.000,00"
  ],
  "kunci": 1,
  "langkah": [
   "Hitung harga buku gambar: 2 &times; 9.000 = 18.000.",
   "Hitung harga pensil warna: 2 &times; 6.000 = 12.000.",
   "Jumlahkan: 18.000 + 12.000 = 30.000.",
   "Promo: dari 4 barang, yang paling murah gratis. Barang paling murah adalah pensil warna Rp6.000.",
   "Kurangkan: 30.000 &minus; 6.000 = Rp24.000."
  ],
  "jawaban": "B. Rp24.000,00"
 },
 {
  "no": 133,
  "elemen": "Bilangan",
  "sub": "Bilangan Real",
  "komp": "Estimasi/perkiraan hasil perhitungan",
  "tipe": "MCMA",
  "teks": "<p>Seorang pedagang menjual gula pasir seharga Rp14.800,00 per kilogram. Bu Sari membeli gula sebanyak 24,7 kg.</p><p>Manakah pernyataan yang masuk akal tentang jumlah uang yang dibayar Bu Sari? Pilih semua jawaban benar!</p>",
  "opsi": [
   "Jumlah uangnya kurang dari Rp380.000,00.",
   "Jumlah uangnya lebih dari Rp350.000,00.",
   "Jumlah uangnya dapat ditaksir dengan 25 &times; 15.000,00.",
   "Jumlah uangnya hampir mencapai Rp330.000,00."
  ],
  "kunci": [
   0,
   1,
   2
  ],
  "langkah": [
   "Hitung 24,7 &times; 14.800. Pecah dulu: 24 &times; 14.800 = 355.200 dan 0,7 &times; 14.800 = 10.360. Jumlahkan: 365.560.",
   "Pernyataan 1: apakah 365.560 kurang dari 380.000? Ya. <b>Benar</b>.",
   "Pernyataan 2: apakah 365.560 lebih dari 350.000? Ya. <b>Benar</b>.",
   "Pernyataan 3: bulatkan 24,7 menjadi 25 dan 14.800 menjadi 15.000. 25 &times; 15.000 = 375.000, dekat dengan 365.560. <b>Benar</b>.",
   "Pernyataan 4: 330.000 jauh dari 365.560. <b>Salah</b>."
  ],
  "jawaban": "Pernyataan 1, 2, dan 3"
 },
 {
  "no": 134,
  "elemen": "Bilangan",
  "sub": "Bilangan Real",
  "komp": "Faktorisasi prima bilangan asli",
  "tipe": "MCMA",
  "teks": "<p>Diberikan tiga bilangan: A = 28&sup2; &minus; 8&sup2;, B = 12&sup2; + 216, dan C = 24 &times; 35.</p><p>Manakah bentuk faktorisasi prima berikut yang merupakan faktor dari A, B, sekaligus C? Pilih semua jawaban benar!</p>",
  "opsi": [
   "2<sup>3</sup> &times; 3 &times; 5",
   "2&sup2; &times; 3 &times; 5",
   "2<sup>4</sup> &times; 3 &times; 5",
   "2<sup>3</sup> &times; 3&sup2; &times; 5"
  ],
  "kunci": [
   0,
   1
  ],
  "langkah": [
   "Hitung dulu tiap bilangan: A = 28&sup2; &minus; 8&sup2; = 784 &minus; 64 = 720. B = 12&sup2; + 216 = 144 + 216 = 360. C = 24 &times; 35 = 840.",
   "Pecah menjadi faktor prima: 720 = 2<sup>4</sup> &times; 3&sup2; &times; 5. 360 = 2&sup3; &times; 3&sup2; &times; 5. 840 = 2&sup3; &times; 3 &times; 5 &times; 7.",
   "Cari FPB: ambil faktor yang ada di ketiganya dengan pangkat terkecil. 2 terkecil pangkat 3, 3 terkecil pangkat 1, 5 pangkat 1. FPB = 2&sup3; &times; 3 &times; 5 = 120.",
   "Faktor persekutuan adalah bilangan yang habis membagi 120. Sekarang cek setiap pilihan.",
   "Pilihan 1: 2&sup3; &times; 3 &times; 5 = 120, habis membagi 120. <b>Benar</b>.",
   "Pilihan 2: 2&sup2; &times; 3 &times; 5 = 60, habis membagi 120. <b>Benar</b>.",
   "Pilihan 3: 2<sup>4</sup> &times; 3 &times; 5 = 240, lebih besar dari 120, tidak membagi. <b>Salah</b>.",
   "Pilihan 4: 2&sup3; &times; 3&sup2; &times; 5 = 360, tidak membagi 120. <b>Salah</b>."
  ],
  "jawaban": "Pilihan 1 dan 2"
 },
 {
  "no": 135,
  "elemen": "Bilangan",
  "sub": "Bilangan Real",
  "komp": "Rasio (skala, proporsi, dan laju perubahan)",
  "tipe": "PG",
  "teks": "<p>Petugas sekolah membuat cairan pembersih meja dengan mencampur cairan A dan cairan B dengan perbandingan volume A : B = 2 : 5. Cairan A tersedia cukup banyak, tetapi cairan B hanya ada 3,5 liter. Volume cairan pembersih paling banyak yang dapat dibuat adalah &hellip;</p>",
  "opsi": [
   "4,2 liter",
   "4,9 liter",
   "5,6 liter",
   "8,75 liter"
  ],
  "kunci": 1,
  "langkah": [
   "Perbandingan A : B = 2 : 5. Berarti cairan B ada 5 bagian.",
   "Cairan B = 3,5 liter, jadi 1 bagian = 3,5 &divide; 5 = 0,7 liter.",
   "Cairan A = 2 bagian = 2 &times; 0,7 = 1,4 liter.",
   "Volume total = A + B = 1,4 + 3,5 = 4,9 liter."
  ],
  "jawaban": "B. 4,9 liter"
 },
 {
  "no": 136,
  "elemen": "Bilangan",
  "sub": "Bilangan Real",
  "komp": "Perbandingan senilai dan berbalik nilai",
  "tipe": "PG",
  "teks": "<p>Di pasar, harga bawang merah &frac12; kg adalah Rp24.000,00. Bu Ratna membeli bawang merah seberat 3&frac14; kg. Uang yang harus dibayar Bu Ratna adalah &hellip;</p>",
  "opsi": [
   "Rp72.000,00",
   "Rp144.000,00",
   "Rp156.000,00",
   "Rp192.000,00"
  ],
  "kunci": 2,
  "langkah": [
   "&frac12; kg harganya Rp24.000, jadi 1 kg = 2 &times; 24.000 = Rp48.000.",
   "Ubah 3&frac14; menjadi desimal: 3,25 kg.",
   "Hitung harga: 3 kg &times; 48.000 = 144.000. Seperempat kg (0,25) &times; 48.000 = 12.000.",
   "Jumlahkan: 144.000 + 12.000 = Rp156.000."
  ],
  "jawaban": "C. Rp156.000,00"
 },
 {
  "no": 137,
  "elemen": "Bilangan",
  "sub": "Bilangan Real",
  "komp": "Perbandingan senilai dan berbalik nilai",
  "tipe": "PG",
  "teks": "<p><b>Pembangunan Ruang Kelas Baru</b></p><p>Sebuah sekolah membangun ruang kelas baru yang harus rampung paling lambat 48 hari sejak mulai dikerjakan. Kontraktor menganggap semua pekerja bekerja sama cepat setiap harinya, sehingga makin banyak pekerja makin singkat waktu pengerjaan. Pembangunan dinyatakan selesai jika seluruh pekerjaan telah dituntaskan.</p><p>Menurut rencana, 15 pekerja dapat menyelesaikan pembangunan dalam 48 hari. Jika kontraktor menambah menjadi 20 pekerja, waktu pengerjaan menjadi &hellip;</p>",
  "opsi": [
   "32 hari",
   "36 hari",
   "40 hari",
   "64 hari"
  ],
  "kunci": 1,
  "langkah": [
   "Hitung beban kerja seluruhnya = pekerja &times; hari = 15 &times; 48 = 720 (disebut pekerja-hari).",
   "Beban kerja tetap 720, tetapi pekerja menjadi 20.",
   "Waktu = beban kerja &divide; pekerja = 720 &divide; 20 = 36 hari.",
   "Cek masuk akal: pekerja bertambah, maka waktu berkurang (48 menjadi 36). Cocok."
  ],
  "jawaban": "B. 36 hari"
 },
 {
  "no": 138,
  "elemen": "Bilangan",
  "sub": "Bilangan Real",
  "komp": "Perbandingan senilai dan berbalik nilai",
  "tipe": "KAT",
  "teks": "<p><b>Pembangunan Ruang Kelas Baru</b></p><p>Pembangunan ruang kelas baru ditargetkan selesai dalam 48 hari. Semua pekerja bekerja sama cepat setiap harinya.</p><p>Rencananya dikerjakan oleh 12 pekerja. Namun, selama 8 hari pertama hanya 8 pekerja yang hadir karena sebagian sedang sakit. Mulai hari ke-9, seluruh pekerja (12 orang) hadir.</p><p>Tentukan Benar atau Salah untuk setiap pernyataan berikut!</p>",
  "opsi": [
   "Pekerjaan yang masih tersisa setelah hari ke-8 sama dengan pekerjaan yang diselesaikan 1 pekerja dalam 512 hari.",
   "Pada 8 hari pertama, pekerjaan yang tertinggal sebanding dengan hasil kerja 4 pekerja selama 8 hari.",
   "Supaya selesai tepat waktu, cukup 12 pekerja yang bekerja penuh pada sisa waktu tanpa tambahan pekerja."
  ],
  "kunci": [
   true,
   true,
   false
  ],
  "langkah": [
   "Hitung beban kerja seluruhnya: 12 pekerja &times; 48 hari = 576.",
   "Pekerjaan yang selesai di 8 hari pertama: 8 pekerja &times; 8 hari = 64.",
   "Sisa pekerjaan = 576 &minus; 64 = 512. Pernyataan A <b>benar</b>.",
   "Seharusnya 8 hari pertama selesai 12 &times; 8 = 96. Yang terjadi hanya 64. Tertinggal 96 &minus; 64 = 32, sama dengan 4 pekerja &times; 8 hari. Pernyataan B <b>benar</b>.",
   "Sisa waktu = 48 &minus; 8 = 40 hari. Pekerja yang dibutuhkan = 512 &divide; 40 = 12,8. Pekerja harus bilangan bulat, jadi dibulatkan ke atas menjadi 13.",
   "Karena 12 pekerja belum cukup, pernyataan C <b>salah</b>."
  ],
  "jawaban": "Benar &ndash; Benar &ndash; Salah"
 },
 {
  "no": 139,
  "elemen": "Bilangan",
  "sub": "Bilangan Real",
  "komp": "Perbandingan senilai dan berbalik nilai",
  "tipe": "MCMA",
  "teks": "<p><b>Pembangunan Ruang Kelas Baru</b></p><p>Pembangunan ruang kelas baru ditargetkan selesai dalam 48 hari. Semua pekerja bekerja sama cepat setiap harinya.</p><p>Rencana awalnya dikerjakan oleh 15 pekerja. Setelah berjalan 16 hari, pekerjaan terhenti total selama 8 hari karena hujan deras. Kontraktor lalu menghitung jumlah pekerja yang dibutuhkan untuk mengejar target.</p><p>Manakah pernyataan yang sesuai dengan keadaan tersebut? Pilih semua jawaban benar!</p>",
  "opsi": [
   "Waktu efektif yang tersisa untuk menuntaskan seluruh pekerjaan adalah 24 hari.",
   "Pekerjaan yang tersisa sebanding dengan hasil kerja 15 pekerja selama 48 hari.",
   "Kontraktor harus menyiapkan seluruhnya 20 pekerja agar tepat waktu.",
   "Kontraktor cukup menambah 10 pekerja dari jumlah semula agar tepat waktu."
  ],
  "kunci": [
   0,
   2
  ],
  "langkah": [
   "Hitung beban kerja seluruhnya: 15 &times; 48 = 720.",
   "Pekerjaan yang sudah selesai: 15 &times; 16 = 240. Sisa pekerjaan = 720 &minus; 240 = 480.",
   "Waktu yang tersisa = 48 &minus; 16 &minus; 8 = 24 hari. Pernyataan 1 <b>benar</b>.",
   "Pernyataan 2: sisa pekerjaan 480 sama dengan 15 pekerja &times; 32 hari, bukan 15 &times; 48 (itu 720). <b>Salah</b>.",
   "Pekerja yang dibutuhkan = 480 &divide; 24 = 20 orang. Pernyataan 3 <b>benar</b>.",
   "Tambahan pekerja = 20 &minus; 15 = 5 orang, bukan 10. Pernyataan 4 <b>salah</b>."
  ],
  "jawaban": "Pernyataan 1 dan 3"
 },
 {
  "no": 140,
  "elemen": "Aljabar",
  "sub": "Persamaan dan Pertidaksamaan Linier",
  "komp": "Pertidaksamaan linear satu variabel",
  "tipe": "MCMA",
  "teks": "<p>Seorang siswa memesan ojek online untuk mengirim paket. Biaya pemesanan Rp10.000,00 ditambah tarif Rp3.500,00 untuk setiap kilometer. Uang yang ia miliki untuk ongkos paling banyak Rp45.000,00.</p><p>Manakah pernyataan yang benar? Pilih semua jawaban benar!</p>",
  "opsi": [
   "Jika x adalah jarak tempuh (km), situasi ini dapat dituliskan 3.500x + 10.000 &le; 45.000.",
   "Jarak terjauh yang masih terjangkau oleh uang siswa adalah 10 km.",
   "Untuk jarak 12 km, ongkosnya melebihi uang yang dimiliki siswa.",
   "Setiap tambahan 1 km menambah ongkos sebesar Rp13.500,00."
  ],
  "kunci": [
   0,
   1,
   2
  ],
  "langkah": [
   "Biaya = Rp10.000 ditambah Rp3.500 setiap km, yaitu 3.500x + 10.000. Uang paling banyak 45.000, jadi tandanya &le;. Pernyataan 1 <b>benar</b>.",
   "Selesaikan: 3.500x + 10.000 &le; 45.000. Kurangi 10.000: 3.500x &le; 35.000.",
   "Bagi 3.500: x &le; 10. Jarak terjauh 10 km. Pernyataan 2 <b>benar</b>.",
   "Jarak 12 km: 3.500 &times; 12 = 42.000, ditambah 10.000 = 52.000. Itu lebih dari 45.000. Pernyataan 3 <b>benar</b>.",
   "Tiap tambahan 1 km hanya menambah Rp3.500, bukan Rp13.500. Pernyataan 4 <b>salah</b>."
  ],
  "jawaban": "Pernyataan 1, 2, dan 3"
 },
 {
  "no": 141,
  "elemen": "Aljabar",
  "sub": "Barisan dan Deret",
  "komp": "Barisan berhingga bilangan",
  "tipe": "PG",
  "teks": "<p>Petugas aula menata kursi membentuk susunan segitiga. Susunan ke-1 terdiri dari 1 baris (1 kursi). Susunan ke-2 terdiri dari 2 baris (1 dan 2 kursi). Susunan ke-3 terdiri dari 3 baris (1, 2, dan 3 kursi). Susunan ke-4 terdiri dari 4 baris (1, 2, 3, dan 4 kursi), dan seterusnya.</p><p>Banyak kursi pada susunan ke-7 adalah &hellip;</p>",
  "opsi": [
   "21",
   "28",
   "35",
   "36"
  ],
  "kunci": 1,
  "langkah": [
   "Lihat polanya: susunan ke-1 = 1 kursi. Susunan ke-2 = 1 + 2 = 3. Susunan ke-3 = 1 + 2 + 3 = 6. Susunan ke-4 = 1 + 2 + 3 + 4 = 10.",
   "Jadi susunan ke-7 = 1 + 2 + 3 + 4 + 5 + 6 + 7.",
   "Jumlahkan pelan-pelan: 1 + 2 = 3; 3 + 3 = 6; 6 + 4 = 10; 10 + 5 = 15; 15 + 6 = 21; 21 + 7 = 28.",
   "Cara cepat: n &times; (n + 1) &divide; 2 = 7 &times; 8 &divide; 2 = 28. Hasilnya sama."
  ],
  "jawaban": "B. 28"
 },
 {
  "no": 142,
  "elemen": "Aljabar",
  "sub": "Barisan dan Deret",
  "komp": "Barisan berhingga bilangan",
  "tipe": "KAT",
  "teks": "<p>Seorang pengrajin memotong sebatang bambu menjadi 9 potong untuk dijadikan tiang. Potongan pertama panjangnya 300 cm, dan tiap potongan berikutnya 15 cm lebih pendek daripada potongan sebelumnya.</p><p>Tentukan Benar atau Salah!</p>",
  "opsi": [
   "Potongan bambu ke-5 panjangnya 245 cm.",
   "Potongan bambu yang terakhir panjangnya 180 cm.",
   "Panjang potongan ke-2 lebih panjang 90 cm daripada potongan ke-8."
  ],
  "kunci": [
   false,
   true,
   true
  ],
  "langkah": [
   "Setiap potongan lebih pendek 15 cm. Tulis satu per satu: 300, 285, 270, 255, 240, 225, 210, 195, 180.",
   "Potongan ke-5 adalah 240 cm, bukan 245 cm. Pernyataan A <b>salah</b>.",
   "Potongan ke-9 (terakhir) adalah 180 cm. Pernyataan B <b>benar</b>.",
   "Potongan ke-2 = 285 cm dan potongan ke-8 = 195 cm. Selisih = 285 &minus; 195 = 90 cm. Pernyataan C <b>benar</b>."
  ],
  "jawaban": "Salah &ndash; Benar &ndash; Benar"
 },
 {
  "no": 143,
  "elemen": "Data dan Peluang",
  "sub": "Data",
  "komp": "Penentuan dan penaksiran rerata, median, modus, dan jangkauan",
  "tipe": "PG",
  "teks": "<p>Rata-rata bobot telur ayam adalah 40 gram untuk ukuran kecil, 50 gram untuk ukuran sedang, dan 60 gram untuk ukuran besar. Seorang pegawai swalayan mengisi setiap boks dengan 10 butir telur supaya rata-rata bobot per telur dalam boks tepat 50 gram.</p><p>Sebuah boks sudah berisi 2 telur besar, 5 telur sedang, dan 1 telur kecil. Dua telur terakhir yang harus dimasukkan agar aturan tersebut terpenuhi adalah &hellip;</p>",
  "opsi": [
   "2 telur kecil",
   "1 telur sedang dan 1 telur kecil",
   "2 telur sedang",
   "1 telur besar dan 1 telur kecil"
  ],
  "kunci": 1,
  "langkah": [
   "Bobot total yang diinginkan: 10 telur &times; 50 gram = 500 gram.",
   "Bobot telur yang sudah ada: 2 besar = 2 &times; 60 = 120. 5 sedang = 5 &times; 50 = 250. 1 kecil = 40. Jumlahnya 120 + 250 + 40 = 410 gram.",
   "Sisa bobot untuk 2 telur terakhir = 500 &minus; 410 = 90 gram.",
   "Coba tiap pilihan: 2 kecil = 40 + 40 = 80. Sedang + kecil = 50 + 40 = 90. 2 sedang = 100. Besar + kecil = 60 + 40 = 100.",
   "Hanya pilihan sedang + kecil yang jumlahnya 90 gram."
  ],
  "jawaban": "B. 1 telur sedang dan 1 telur kecil"
 }
 ]
};
