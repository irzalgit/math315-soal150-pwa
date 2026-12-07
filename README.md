# Math315 Soal150 – PWA

Versi Progressive Web App (PWA) dari repositori `irzalgit/math315-soal150-android`.

## Struktur Proyek
- `index.html`: Portal utama Matematika SD, TKA SMP (Diknas), 155 Rumus SMP, Matematika SMP, dan Latihan CPNS.
- `rumus-smp.html`: Halaman web pengganti `SoalKotlinActivity.kt` yang membaca `data/rumus-smp.json` dan merender LaTeX dengan KaTeX.
- `soalsd.html`, `soal.html` (`soal_smp.js`), `smpdiknasdoc.html`, `cpnsbaru1.html` (`cpnsbaru.js`): Modul latihan soal & pembahasan.
- `login.html` & `auth.js`: Autentikasi Firebase (WhatsApp + PIN, Email/Password, Voucher, Google Sign-In web).
- `manifest.webmanifest`, `pwa-register.js`, `sw.js`, `icons/`: Konfigurasi PWA, ikon install, dan Service Worker untuk dukungan offline & caching.

## Menjalankan Secara Lokal
Service Worker membutuhkan `http://localhost` atau `https://`:

```bash
python3 -m http.server 8080
```

Lalu buka `http://localhost:8080/` di browser.

## Catatan Deploy
- Bisa langsung di-host sebagai situs statis di **GitHub Pages**, **Vercel**, **Netlify**, atau **Firebase Hosting**.
- Tambahkan domain hosting PWA Anda ke **Firebase Console → Authentication → Settings → Authorized domains** agar Google Sign-In web (`signInWithPopup`) berjalan.
