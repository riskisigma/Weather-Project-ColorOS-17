# Changelog (Android)

## v6.0.0
- Gaya tampilan baru: pilih ColorOS 17 atau HyperOS 4 di Pengaturan. Gaya HyperOS 4 memakai angka tipis rata kiri, prakiraan harian di atas, kartu biru tembus pandang, tombol kota di kiri dan kanan bawah, dan cahaya sentuh yang merembet ke tepi elemen di sebelahnya
- Radar hujan: peta hujan 100 menit terakhir sampai perkiraan 1 jam ke depan di sekitar kota. Peta dasarnya ada di dalam aplikasi, jadi yang diunduh hanya gambar hujannya
- Widget Aktivitas: jam terbaik untuk lari, jemur baju, cuci motor, motoran, dan buka jendela di layar utama
- Widget bisa pindah kota dengan tombol panah di kanan atas
- Widget ikut lokasi (Pengaturan > Widget): kota "lokasi saya" berganti sendiri saat berpindah tempat, walau aplikasinya tidak dibuka
- Perbaikan: widget dan aplikasi macet di tempat lama setelah berpindah kota
- Efek depth digambar ulang di GPU bersama langit pada frame yang sama, jadi awan di depan angka tidak lagi telat saat di-scroll
- Langit 60 fps selama aplikasi dipakai, lalu 30 fps kalau layar tidak disentuh 30 detik dan tidak ada hujan atau salju
- Layar gelap setelah logo hilang: diganti warna langit terakhir pada jam yang mirip
- Cek versi baru sekali sehari, dengan tombol Unduh. Bisa dimatikan
- Hemat baterai: gambar berhenti total saat panel terbuka penuh, widget tidak digambar ulang kalau tidak ada yang berubah, dan ikut melambat saat mode hemat baterai HP menyala
- Hemat data: data per jam yang diunduh 48 jam (sebelumnya 168), kota yang tidak dibuka lebih jarang diperbarui, dan widget memakai data yang sudah diunduh aplikasi

## v5.1.1
- Pindah kota: awan lama menipis dan menjauh, warna langit bergeser, lalu awan kota baru tumbuh mendekat
- Buka aplikasi: isi halaman langsung di tempatnya tanpa animasi masuk dari bawah, dan awannya yang berkumpul
- Buka Pengaturan: halaman cuaca ikut bergeser, dan sudut panelnya membulat selama bergerak
- Perbaikan: garis percikan hujan tidak lagi muncul di atas kartu saat aplikasi baru dibuka
- Perbaikan: isi kartu Aktivitas hari ini tidak lagi kosong saat dibuka, dan tombolnya langsung bisa ditekan lagi setelah ditutup

## v5.1.0
- Tombol baru di kiri bawah: Aktivitas hari ini. Tombolnya membesar jadi kartu berisi jam terbaik untuk lari, jemur baju, cuci motor, motoran, dan buka jendela dalam 24 jam ke depan
- Pindah kota lebih mulus: langit lama melebur ke langit baru, termasuk dari hujan ke cerah
- Hujan sekarang mengenai angka suhu: airnya memercik, mengalir mengikuti bentuk angka, lalu menetes
- Air juga mengalir turun di kartu. Hujan ringan hanya sedikit, hujan deras dan badai petir banyak
- Efek tetes air di layar dihapus
- Petir baru: satu sambaran ramping yang keluar dari awan dengan sedikit cabang
- Perbaikan: titik kota tidak lagi menabrak tombol di sampingnya saat kotanya banyak
- Perbaikan: daftar pilihan di Pengaturan tidak lagi ikut ter-scroll saat contour glow menyala
- Geser jari di daftar untuk memilih sekarang juga jalan di daftar panjang seperti Pratinjau efek cuaca, dan kotaknya diam selama jari di dalamnya
- Efek depth lebih terasa: awan lewat di atas, tengah, atau bawah angka suhu, termasuk saat mendung dan hujan
- Opasitas awan bisa diatur (muncul saat Efek depth menyala): 100% menutup angka sepenuhnya, 0% tidak menutup

## v5.0.0
- Langit ikut jam: subuh, siang, senja, dan malam punya warna sendiri, dan matahari serta bulan bergeser sesuai waktu terbit dan terbenam di tiap kota
- Pratinjau baru di Pengaturan: Subuh dan Senja
- Contour glow jauh lebih ringan: tanpa mask, tanpa blur, dan lapisan cahaya sentuhnya dibuang setelah padam
- Logo aplikasi baru dengan contour glow, termasuk versi satu warna untuk ikon bertema
- Hujan tetap lancar saat halaman di-scroll
- Perbaikan: simbol derajat tidak lagi terlalu jauh dari angka 1

## v4.5.0
- Efek depth: awan melintas di depan angka suhu, jadi angkanya tertutup sebagian. Sakelarnya di Pengaturan > Performa
- Hujan memercik di tepi atas kartu pertama, dan percikannya hilang saat halaman di-scroll. Bisa dimatikan di Pengaturan > Performa
- Pil AQI di bawah suhu; ketuk untuk melihat grafik 24 jam
- Posisi suhu bisa di kiri, tengah, atau kanan (Pengaturan > Tampilan)
- Lingkaran cahaya tipis di sekitar matahari saat cerah
- Performa: saat hujan dan salju, awan digambar separuh lebih jarang tanpa mengurangi kehalusan hujannya
- Opasitas panel sekarang membuat kartu makin gelap, bukan makin putih
- Awan tidak lagi melompat saat pindah ke kota yang anginnya berbeda
- Suhu dan ikon "Kini" di prakiraan per jam sekarang selalu sama dengan suhu besar
- Nama aplikasi dan widget sekarang Weather

## v4.4.1
- Perbaikan: aplikasi tertutup sendiri saat Peringatan hujan atau Ringkasan pagi dinyalakan
- Animasi kartu detail disamakan dengan animasi kartu kota: kartunya sendiri yang membesar, isinya melebur ke grafik

## v4.4.0
- Widget didesain ulang, ada ukuran baru 4x4, dan beranimasi sekitar 5 detik lalu berhenti
- Tiap widget bisa menampilkan kota berbeda; ketuk nama kota di widget untuk menggantinya
- Peringatan hujan dan ringkasan pagi (Pengaturan > Notifikasi, bawaannya mati)
- Kartu detail bisa diketuk dan membesar jadi grafik 24 jam yang bisa digeser
- Kota bisa diurutkan dengan menahan lalu menggeser kartunya
- "Gunakan lokasi saya" tidak lagi memindahkan kota lokasi ke urutan pertama
- APK rilis dengan kunci tanda tangan tetap, jadi versi berikutnya bisa langsung menimpa

## v4.3.0
- Pengaturan > Performa: sakelar untuk menyalakan atau mematikan contour glow

## v4.2.0
- Animasi baru Kelola Kota: halaman cuaca mengecil jadi kartu kotanya, dan kartu yang ditekan membesar jadi halaman cuaca
- Kota dari hasil pencarian terbuka dari baris yang ditekan
- Animasi bisa dibalik di tengah jalan dengan tombol Kembali

## v4.1.0
- Langit tetap bergerak saat pindah kota, dan baru berganti cuaca setelah halaman berhenti di kota baru
- Nama kota di header hanya bergeser beberapa piksel sambil berganti
- Semua elemen dengan contour glow bisa ditarik: melar ke arah jari lalu memantul, termasuk kartu, menu popup, dan Pengaturan
- Cahaya sentuhan mengikuti jari di semua elemen itu
- Pengaturan tidak bisa lagi tergeser ke samping
- Kartu Tentang memakai wallpaper ColorOS 17 dan judul "Weather"
- Langit lebih ringan: resolusi render dan perhitungan awan dikurangi, dan 30 fps saat tidak ada hujan, salju, atau petir

## v4.0.0
Rilis besar yang merangkum semua perubahan sejak v3.1.0 (rinciannya di v3.2.0 sampai v3.2.2 di bawah).
- Langit baru: awan volumetrik, bulan dari peta foto NASA, matahari, hujan, dan petir bercabang
- Geser antar kota menempel ke jari, lalu memegas ala Pusat Kontrol ColorOS 17
- Contour glow di kartu dan tombol
- Pengaturan bergaya ColorOS 17 dengan kartu Tentang, font OPPO Sans
- Langit digambar GPU dan semua blur dihapus

## v3.2.2
- Geser antar kota menempel 1:1 ke jari; pegas per elemen baru aktif setelah jari dilepas
- Kota sebelah digambar lebih dulu, dan animasi langit berhenti sejenak selama jari menggeser supaya GPU tidak rebutan
- Batas geser lebih pendek dan jentikan pelan sudah dikenali
- Contour glow di semua kartu, menu popup, kolom cari, pilihan Garis/Daftar, dan kartu kota
- Kartu Tentang besar di atas Pengaturan

## v3.2.1
- Gradient gelap di header dihapus; isi halaman berhenti tepat di bawah nama kota saat scroll
- Geser antar kota ala Pusat Kontrol ColorOS 17: tiap elemen punya pegas sendiri, merenggang sesuai kecepatan jari lalu memantul
- Lapisan awan depan (depth) dan slidernya dihapus; semua awan sekarang di belakang angka suhu
- Contour glow di tombol titik tiga, tombol kota, pil bawah, tombol kembali, dan tombol tambah, dengan cahaya yang mengikuti jari

## v3.2.0
Langit
- Awan diganti total: hasil render volumetrik 3D dengan cahaya dan bayangan nyata, bukan gumpalan gradient
- Bulan memakai peta foto permukaan bulan NASA, dengan fase sesuai tanggal; matahari berupa silau alami dengan pendar
- Langit jingga di sekitar matahari terbit dan terbenam
- Petir baru, sekitar 1,25 detik: merambat turun, sambaran utama bercabang, dua sambaran ulang, lalu memudar sambil menerangi awan
- Ikon cuaca, kartu kota, dan widget memakai gambar awan/matahari/bulan yang sama

Animasi
- Semua gerakan memakai fisika pegas dan bisa dipotong di tengah jalan
- Geser kota: kota sebelah langsung ikut terlihat saat jari menggeser, kecepatan jari diteruskan
- Tarik ke bawah untuk menyegarkan; angka suhu mengecil dan memudar saat scroll
- App meminta refresh rate tertinggi layar

Tampilan
- Font OPPO Sans dibundel di app
- Pengaturan dirombak mengikuti ColorOS 17: tombol kembali bulat, kartu tanpa ikon, menu popup, sub-halaman kartu
- Blur di header diganti gradient gelap yang muncul saat scroll

Performa
- Tiga kanvas 2D yang digambar CPU diganti satu kanvas WebGL; hujan dan salju dihitung di GPU
- Semua blur dihapus (header, bar bawah, opsi blur panel)

## v3.1.0 (stable)
Animasi
- Geser antar kota sekarang mengikuti jari: tahan dan geser, berhenti di tengah pun kontennya ikut; dilepas → lanjut ke kota berikutnya atau balik lagi. Lebih lurus (tanpa miring) dan fluid
- Animasi buka Pengaturan diganti jadi geser mulus dari kanan ke kiri (tidak lagi patah-patah), dan background di belakang tidak lagi ikut nge-zoom — diam di tempat
- Animasi buka Kelola Kota dibuat zoom dari besar ke kecil (dan sebaliknya saat ditutup), tanpa nge-zoom background

Tampilan
- Pengaturan di-redesign ala ColorOS 17: background hitam flat, kartu abu gelap (bukan abu-putih lagi)
- Halaman Kelola Kota: tiap kota jadi kartu dengan background sesuai cuacanya (suhu, AQI, kondisi), seperti ColorOS
- Buka Kelola Kota tidak lagi otomatis memunculkan keyboard; untuk menambah kota tekan tombol + (FAB)
- Ketuk kartu kota untuk langsung pindah ke kota itu

Performa
- Optimasi untuk HP kelas menengah (mis. Helio G99): render dioptimalkan, jumlah partikel awan/hujan/salju dikurangi, dan mode Auto lebih cepat menurunkan kualitas efek saat terdeteksi framedrop

## v3.0.1
Struktur & UI
- Tombol dipisah: titik tiga (kanan atas) = Pengaturan; tombol kanan bawah = halaman Kelola Kota tersendiri (bukan lagi di dalam Pengaturan), lengkap dengan search, Gunakan lokasi saya, daftar kota, dan tombol tambah (FAB) ala ColorOS 17
- Pengaturan dirapikan gaya ColorOS 17 dengan kartu About di paling atas: foto, nama pembuat (riskigma), dan versi aplikasi
- Perbaikan: tombol "Gunakan lokasi saya" tidak lagi nabrak dengan kolom pencarian

Animasi
- Animasi buka/tutup panel dibuat bertahap dan lebih fluid: muncul sebagai bubble dari tombol, sedikit memantul, baru melebar penuh (dan sebaliknya saat ditutup)
- Animasi geser antar kota diperkuat: perpindahan lebih jauh, sedikit rotasi, dan pegas yang lebih terasa

Tampilan
- Awan kini ikut bergerak saat layar di-scroll (efek parallax; lapisan awan dekat bergeser lebih jauh dari yang jauh)

> Catatan: foto di kartu About adalah placeholder. Ganti dengan fotomu dengan menimpa file `app/src/main/assets/avatar.png`.

## v3.0.0
Tampilan
- Awan dirombak jadi realistis ala ColorOS 17: gumpalan bervolume dengan dasar rata, puncak berlobus, cahaya dari atas dan bayangan di bawah (menggantikan awan gumpal blur yang lama)
- Judul kota dan tombol titik tiga di pojok kanan atas sekarang fixed — tidak ikut ter-scroll
- Ada gradient bayangan halus di area atas (dari judul kota sampai tombol) supaya teks tetap terbaca saat konten di-scroll ke atas
- Pengaturan dibuat lebih mirip ColorOS 17: kartu lebih bulat dengan bayangan lembut, ikon berwarna timbul, dan segmented control pil putih (°C/°F, satuan angin, Garis/Daftar)

Animasi
- Animasi masuk, pindah kota, dan kartu dibuat lebih fluid (springy) mengikuti rasa animasi Control Center ColorOS 17; tombol memantul lebih halus

## v2.2.0
Animasi
- Pindah kota (geser atau ketuk titik): isi lama keluar, isi baru masuk dari samping dengan pegas, kartu menyusul satu per satu, angka suhu menghitung ke nilai baru
- Pill bawah ala ColorOS 17: titik aktif melar dengan efek memantul, pill ikut "berdenyut" saat pindah dan melebar halus saat kota ditambah
- Pengaturan terbuka dari bubble tombol (melebar jadi layar penuh) dan menutup kembali mengecil ke tombol; halaman utama ikut mundur sedikit; isi pengaturan muncul berurutan
- Beralih Garis/Daftar punya transisi, jam per jam muncul berurutan, tombol dan saklar punya efek pegas

Tampilan
- Pengaturan dirombak: judul besar, tombol tutup bulat, kelompok kartu dengan ikon berwarna, latar mengikuti warna langit
- Depth: awan depan diturunkan lagi supaya lebih menutupi angka suhu

Fitur
- Bahasa: Indonesia, English, Melayu, Español, 中文, 日本語 (mengikuti bahasa HP, bisa diganti di Pengaturan; widget ikut)
- Pertama kali dibuka, kota langsung diambil dari lokasi sendiri (nama tempat otomatis), bukan Jakarta; ada layar sambutan kalau izin ditolak
- Lokasi diperbarui otomatis saat app dibuka lagi dan kamu sudah pindah tempat
- Widget baru 2x2, dan widget 4x2 diberi latar bergambar sesuai cuaca (matahari, awan, hujan, petir, salju, kabut, bulan dan bintang) menggantikan emoji

## v2.1.0
Tampilan
- Angka suhu jauh lebih besar dan tebal (bold), posisinya diturunkan ke sekitar 28% layar seperti ColorOS; derajat kecil di pojok atas angka
- Header baru: nama kota besar + "Diperbarui X menit lalu" (ketuk untuk menyegarkan), tombol titik tiga bulat
- Kondisi + tertinggi/terendah satu baris di bawah angka ("Hujan sedang 25° / 31°")
- Awan depan diturunkan sedikit supaya masih menutupi angka (efek depth tetap), awan tidak lagi menimpa teks kondisi
- Font mengikuti font sistem HP (di ColorOS otomatis OPPO Sans)
- Kartu kaca lebih gelap tipis supaya teks terbaca di atas awan putih
- Bar bawah: titik kota + tombol tambah kota (seperti ColorOS)

Fitur baru
- Geser kiri/kanan untuk pindah kota
- Prakiraan per jam 24 jam (bisa digeser)
- Prakiraan 7 hari dengan tampilan Garis (grafik suhu) atau Daftar
- Ringkasan hujan ("Hujan diperkirakan reda sekitar 19:00")
- Saran hari ini (payung, tabir surya, minum air, jaket, masker, petir)
- Kartu baru: kualitas udara (AQI, PM2.5, PM10), jarak pandang, titik embun, tutupan awan, curah hujan, lintasan matahari, fase bulan
- Pengaturan: satuan angin (km/j, m/s, mph), pilih kartu yang tampil, mode performa
- Data terakhir disimpan, jadi app langsung tampil walau sinyal lambat

Performa
- Kanvas efek tidak lagi menggambar 120 fps di HP 120Hz (dibatasi 60/45/30 fps)
- Resolusi kanvas diturunkan, blur kaca mati secara bawaan
- Mode Otomatis menurunkan kualitas sendiri kalau frame lambat; ada mode Tinggi dan Hemat
- Efek berhenti saat pengaturan dibuka atau app di latar belakang
- Animasi masuk tidak berulang tiap data disegarkan

## v2.0.0
- Rilis pertama untuk Android: aplikasi WebView memakai tampilan yang sama dengan versi Windows
- Layar penuh dengan area aman untuk status bar, poni, dan bar navigasi
- Tombol "Gunakan lokasi saya" (izin lokasi diminta saat dipakai)
- Tombol Back menutup pengaturan dulu sebelum keluar
- Animasi buka diputar ulang dan data disegarkan setiap aplikasi dibuka kembali
- Widget layar utama 4x2 (emoji cuaca, suhu, kondisi, kota, tertinggi/terendah)
- Workflow GitHub Actions untuk membuat APK otomatis
