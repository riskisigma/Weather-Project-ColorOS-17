# Cuaca Widget untuk Android (v4.1.0)

Isi proyek ini: aplikasi cuaca bergaya ColorOS 17 dengan langit realistis dan animasi
pegas, ditambah widget layar utama.
Butuh Android 8.0 atau lebih baru.

## Cara 1: tanpa Android Studio (lewat GitHub, gratis)

1. Buat akun di github.com, lalu buat repository baru (boleh private).
2. Unggah SEMUA isi folder ini ke repository, termasuk folder `.github`
   (folder berawalan titik sering tidak ikut kalau diseret lewat browser;
   kalau begitu pakai GitHub Desktop atau perintah git).
3. Buka tab **Actions**, pilih workflow **Build APK**, klik **Run workflow**.
4. Tunggu sekitar 5 menit sampai hijau. Buka run-nya, lalu unduh
   **cuaca-widget-apk** di bagian Artifacts. Ekstrak zip-nya untuk mendapat `app-debug.apk`.

## Cara 2: Android Studio

1. Pasang Android Studio dari developer.android.com/studio.
2. File > Open, pilih folder ini, tunggu Gradle sync selesai (butuh internet).
3. Build > Build Bundle(s) / APK(s) > Build APK(s). Hasilnya ada di
   `app/build/outputs/apk/debug/app-debug.apk`.
   Atau sambungkan HP (USB debugging aktif) lalu tekan Run.

## Memasang di HP

1. Kirim `app-debug.apk` ke HP (kabel USB, Google Drive, atau Telegram).
2. Buka file-nya. Kalau diminta, izinkan "Pasang dari sumber ini".
3. Buka aplikasi **Cuaca**. Saat pertama kali, izinkan akses lokasi: kota pertama
   otomatis diambil dari lokasimu. Kalau ditolak, cari kota lewat tombol di kanan bawah.
   Bahasa mengikuti bahasa HP dan bisa diganti di Pengaturan.

## Memasang widget layar utama

Tekan lama di layar utama > Widget > **Cuaca 4x2** atau **Cuaca 2x2** > seret ke layar.
Widget menampilkan kota pertama di daftar kota aplikasi (lokasimu kalau memakai
lokasi sendiri), suhu, kondisi, dan suhu tertinggi/terendah, dengan latar bergambar
yang berubah sesuai cuaca (matahari, awan, hujan, petir, salju, kabut, bintang dan bulan).
Ia diperbarui sekitar tiap 30 menit dan langsung disegarkan saat kota, satuan suhu,
atau bahasa diubah. Ketuk widget untuk membuka aplikasi.

## Catatan

- Ini APK debug yang ditandatangani kunci debug: aman dipasang sendiri,
  tapi tidak untuk diunggah ke Play Store.
- Gambar kartu Tentang di Pengaturan: `app/src/main/assets/art/about.webp` (rasio 4:3),
  potongan wallpaper ColorOS 17 © OPPO. Bisa diganti dengan gambar lain.
- Data cuaca dari Open-Meteo (gratis, tanpa API key).
- Font: OPPO Sans 3.0 © OPPO, dibundel tanpa modifikasi. Lisensinya ada di
  `app/src/main/assets/fonts/OPPO-Sans-LICENSE.txt` dan harus tetap ikut kalau app dibagikan.
- Tekstur bulan berasal dari peta permukaan bulan NASA (lewat repo three.js).
