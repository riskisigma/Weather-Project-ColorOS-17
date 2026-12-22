# Cuaca

Aplikasi cuaca Android dengan langit yang tampak nyata, animasi yang mengikuti jari, dan widget layar utama. Tampilannya terinspirasi ColorOS 17.

![Tampilan aplikasi Cuaca](docs/pratinjau.jpg)

*Data cuaca di gambar hanya contoh.*

## Fitur

- **Langit hidup:** awan volumetrik, hujan, salju, kabut, bintang, dan petir bercabang yang menerangi awan
- **Bulan sesuai fase hari ini**, dari peta foto permukaan bulan NASA
- **Prakiraan** 24 jam dan 7 hari, ringkasan hujan, dan saran harian
- **Kartu detail:** kualitas udara, UV, angin, kelembapan, tekanan, matahari terbit/terbenam, fase bulan, dan lainnya; tiap kartu bisa disembunyikan
- **Banyak kota:** geser untuk berpindah, dengan gerakan pegas
- **Widget** 4x2 dan 2x2 yang latarnya berubah sesuai cuaca
- **6 bahasa:** Indonesia, Inggris, Melayu, Spanyol, Mandarin, Jepang
- **Mode animasi** Otomatis, Tinggi, dan Hemat
- Tanpa akun dan tanpa API key

## Pasang

Butuh Android 8.0 atau lebih baru.

1. Buka tab **Actions**, pilih run **Build APK** terbaru yang hijau.
2. Unduh **cuaca-widget-apk** di bagian Artifacts (perlu login GitHub), lalu ekstrak.
3. Kirim `app-debug.apk` ke HP dan buka.

Kalau pembaruan ditolak, hapus dulu versi lama. Daftar kota dan pengaturan ikut terhapus.

Panduan lengkap, termasuk Android Studio dan widget, ada di [README-ANDROID.md](README-ANDROID.md). Riwayat perubahan ada di [CHANGELOG.md](CHANGELOG.md).

## Teknologi

Antarmuka HTML/CSS/JavaScript tanpa library di dalam WebView, langit dengan WebGL, widget dan aplikasi pembungkus dengan Kotlin.

## Kredit

- Data cuaca, kualitas udara, dan pencarian kota: [Open-Meteo](https://open-meteo.com)
- Nama lokasi: BigDataCloud
- Font: OPPO Sans 3.0 © OPPO ([lisensi](app/src/main/assets/fonts/OPPO-Sans-LICENSE.txt))
- Peta permukaan bulan: NASA, lewat repo three.js

Dibuat oleh **riskigma**. Proyek ini tidak berafiliasi dengan OPPO.
