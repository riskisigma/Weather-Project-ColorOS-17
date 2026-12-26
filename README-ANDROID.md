# Weather untuk Android (v6.0.0)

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
   **cuaca-widget-apk** di bagian Artifacts. Ekstrak zip-nya untuk mendapat `Weather.<versi>.apk`.

## Cara 2: Android Studio

1. Pasang Android Studio dari developer.android.com/studio.
2. File > Open, pilih folder ini, tunggu Gradle sync selesai (butuh internet).
3. Build > Build Bundle(s) / APK(s) > Build APK(s). Hasilnya ada di
   `app/build/outputs/apk/debug/app-debug.apk`.
   Atau sambungkan HP (USB debugging aktif) lalu tekan Run.

## Memasang di HP

1. Kirim file APK ke HP (kabel USB, Google Drive, atau Telegram).
2. Buka file-nya. Kalau diminta, izinkan "Pasang dari sumber ini".
3. Buka aplikasi **Weather**. Saat pertama kali, izinkan akses lokasi: kota pertama
   otomatis diambil dari lokasimu. Kalau ditolak, cari kota lewat tombol di kanan bawah.
   Bahasa mengikuti bahasa HP dan bisa diganti di Pengaturan.

## Memasang widget layar utama

Tekan lama di layar utama > Widget > **Weather 2x2**, **4x2**, **4x4**, atau **Weather Aktivitas** > seret ke layar.
Susunannya menyesuaikan kalau ukurannya diubah. Animasinya berjalan sekitar 5 detik saat widget
muncul, lalu berhenti.

- Ketuk widget untuk membuka aplikasi di kota itu.
- Ketuk nama kotanya untuk memilih kota lain khusus widget itu. Bawaannya kota pertama di aplikasi.
- Ketuk panah di kanan atas untuk pindah ke kota berikutnya.
- Supaya kota "lokasi saya" ikut berpindah tanpa membuka aplikasi, nyalakan Pengaturan > Widget > Widget ikut lokasi,
  lalu pilih "Izinkan sepanjang waktu".
- Data diperbarui sekitar tiap 30 menit dan saat kota, satuan, atau bahasa diubah.

## Catatan

- Kunci tanda tangan: isi secret `KEYSTORE_BASE64` dan `KEYSTORE_PASSWORD` di repo
  (Settings > Secrets and variables > Actions). Dengan kunci tetap, APK baru bisa menimpa yang lama.
  Tanpa itu, build tetap jalan tapi memakai kunci debug. Jangan pernah menaruh file kunci di repo.
- Notifikasi diperiksa sekitar tiap 45 menit sampai 1 jam. Di beberapa HP, pengelola baterai bisa
  menundanya; izinkan aplikasi berjalan di latar belakang kalau notifikasi sering terlambat.
- Gambar kartu Tentang di Pengaturan: `app/src/main/assets/art/about.webp` (rasio 4:3),
  potongan wallpaper ColorOS 17 © OPPO. Bisa diganti dengan gambar lain.
- Data cuaca dari Open-Meteo (gratis, tanpa API key).
- Font: OPPO Sans 3.0 © OPPO, dibundel tanpa modifikasi. Lisensinya ada di
  `app/src/main/assets/fonts/OPPO-Sans-LICENSE.txt` dan harus tetap ikut kalau app dibagikan.
- Tekstur bulan berasal dari peta permukaan bulan NASA (lewat repo three.js).
