<picture><source media="(max-width: 650px)" srcset="assets/profile-hp.svg"><img width="100%" src="assets/profile.svg" alt="Muhammad Rizqullah Saputra · Aplikasi mobile dan web · Sela, direktori 69 tempat di 13 kawasan"></picture>

<p align="center"><a href="#tentang-saya">Profil</a> · <a href="#proyek">Proyek</a> · <a href="#tech-stack--tools">Tech Stack</a> · <a href="#aktivitas-github">GitHub</a></p>

## Tentang saya

Saya **Putra**. Saya membangun aplikasi mobile dan web, mulai dari antarmuka Flutter hingga layanan backend dengan Node.js dan Python.

Di **Sela**, saya menggabungkan katalog tempat belajar, peta, dan pengingat kunjungan dalam satu aplikasi Android.

## Proyek

<details open>
<summary><strong>Sela</strong> · Pencarian tempat belajar di Malang</summary>

<picture><source media="(max-width: 650px)" srcset="assets/sela-hp.svg"><img width="100%" src="assets/sela.svg" alt="Sela · Katalog, peta, dan pengingat"></picture>

Sela membantu mahasiswa memilih tempat untuk belajar sendiri atau diskusi kelompok. Dari halaman detail, pengguna bisa menyimpan tempat dan menjadwalkan pengingat belajar.

<picture>
  <source media="(max-width: 600px)" srcset="assets/sela-phone.jpg">
  <img src="assets/sela-showcase.jpg" width="100%" alt="Tiga layar Sela di Android, dari beranda hingga penjadwalan pengingat.">
</picture>

**Lihat layar asli**

[Beranda](https://github.com/rizqullahsaptr/sela-final/blob/main/docs/bukti-progres-4/15-beranda-siap-demo.png) · [Detail](https://github.com/rizqullahsaptr/sela-final/blob/main/docs/bukti-progres-4/12-detail.png) · [Pengingat](https://github.com/rizqullahsaptr/sela-final/blob/main/docs/bukti-progres-4/13-pemilih-jadwal.png)

Saya membangun antarmuka Android dengan **Flutter** dan layanan katalog dengan **Node.js**. Simpanan pribadi berada di perangkat, sedangkan **SQLite** di server menyimpan riwayat kunjungan dan ulasan per akun.

[Lihat kode dan cara menjalankan Sela ↗](https://github.com/rizqullahsaptr/sela-final)

</details>

<details>
<summary><strong>Kantin POS</strong> · Transaksi dan persediaan kantin</summary>

<picture><source media="(max-width: 650px)" srcset="assets/kantin-hp.svg"><img width="100%" src="assets/kantin.svg" alt="Penjualan · Struk · Stok terkini"></picture>

Kasir mencatat pesanan dan mencetak struk. Pemilik bisa melihat penjualan hari ini dan memeriksa stok yang perlu diisi ulang.

<picture>
  <source media="(max-width: 600px)" srcset="assets/kantin-phone.jpg">
  <img src="assets/kantin-showcase.jpg" width="100%" alt="Kantin POS dengan katalog kasir, struk penjualan, dan dashboard pemilik. Data demo.">
</picture>

**Layar aplikasi** · [Katalog](https://github.com/rizqullahsaptr/kantin-pos/blob/main/docs/screens/kasir.png) · [Struk](https://github.com/rizqullahsaptr/kantin-pos/blob/main/docs/screens/nota.png) · [Dashboard](https://github.com/rizqullahsaptr/kantin-pos/blob/main/docs/screens/pemilik.png)

Saya menggunakan **Flask** untuk memeriksa ulang harga dan stok saat kasir menyimpan pesanan. **SQLite** mencatat penjualan, rincian barang, dan perubahan stok dalam satu transaksi. Kalau penyimpanan gagal, stok tetap seperti semula.

[Lihat kode dan cara menjalankan Kantin POS ↗](https://github.com/rizqullahsaptr/kantin-pos)

</details>

<details>
<summary><strong>PresensiIN</strong> · Presensi perkuliahan dengan kode sesi</summary>

<picture><source media="(max-width: 650px)" srcset="assets/presensi-hp.svg"><img width="100%" src="assets/presensi.svg" alt="Dosen membuka sesi, mahasiswa memasukkan kode enam karakter, lalu presensi tercatat."></picture>

Di PresensiIN 1.1.0, dosen mengelola peserta, pertemuan, dan rekap dalam satu kelas. Mahasiswa bergabung dengan kode kelas, lalu memakai kode sesi untuk mencatat kehadiran.

<picture>
  <source media="(max-width: 600px)" srcset="assets/presensi-phone.jpg">
  <img src="assets/presensi-showcase.jpg" width="100%" alt="Layar PresensiIN untuk sesi aktif, input kode, dan konfirmasi kehadiran dengan data simulasi.">
</picture>

**Layar asli dengan data simulasi** · [Sesi aktif](https://github.com/rizqullahsaptr/presensi-mahasiswa-flutter/blob/38d9e7e4d7d25c60346829c9f456703021b385da/deliverables/screenshots/04-active-detail-code.png) · [Masukkan kode](https://github.com/rizqullahsaptr/presensi-mahasiswa-flutter/blob/38d9e7e4d7d25c60346829c9f456703021b385da/deliverables/screenshots/07-code-entry.png) · [Konfirmasi](https://github.com/rizqullahsaptr/presensi-mahasiswa-flutter/blob/38d9e7e4d7d25c60346829c9f456703021b385da/deliverables/screenshots/14-attendance-success.png)

Saat dosen membuka sesi, aplikasi mencatat daftar peserta saat itu. Mahasiswa yang baru bergabung mulai dihitung dari pertemuan berikutnya. Tim kami menggunakan **Flutter**, **Provider**, dan **Firebase Realtime Database**.

[Lihat kode dan cara menjalankan PresensiIN ↗](https://github.com/rizqullahsaptr/presensi-mahasiswa-flutter)

</details>

<details>
<summary><strong>Prioritas Lab</strong> · Simulasi antrean perbaikan komputer</summary>

<picture><source media="(max-width: 650px)" srcset="assets/prioritas-hp.svg"><img width="100%" src="assets/prioritas.svg" alt="PC terdampak · Sisa waktu · Skor prioritas"></picture>

Delapan komputer di Lab A bermasalah, sementara di Lab B hanya tiga. Lab B didahulukan karena praktikumnya mulai satu jam lagi. Kalau jadwal Lab A dimajukan dari 24 jam menjadi satu jam lagi, skornya naik dari **17,59** ke **62,08**, melewati Lab B yang mendapat **50,00**.

<picture>
  <source media="(max-width: 600px)" srcset="assets/prioritas-phone.jpg">
  <img width="100%" src="assets/prioritas-showcase.jpg" alt="Saat praktikum Lab A semakin dekat, skornya naik dari 17,59 menjadi 62,08 dan melampaui Lab B.">
</picture>

**Layar aplikasi** · [24 jam](https://github.com/rizqullahsaptr/prioritas-lab/blob/main/docs/screens/awal-desktop.png) · [1 jam](https://github.com/rizqullahsaptr/prioritas-lab/blob/main/docs/screens/ubah-hp.png) · [Antrean dan aturan aktif](https://github.com/rizqullahsaptr/prioritas-lab/blob/main/docs/screens/antrean-desktop.png)

Saya menggunakan **JavaScript** untuk menghitung skor dengan sembilan aturan Fuzzy Mamdani. Pilih satu kasus untuk melihat aturan yang aktif dan kurva pembentuk skornya.

[Lihat kode dan cara menjalankan Prioritas Lab ↗](https://github.com/rizqullahsaptr/prioritas-lab)

</details>

<details>
<summary><strong>Odoo ATK</strong> · Simulasi toko alat tulis</summary>

<picture><source media="(max-width: 650px)" srcset="assets/odoo-hp.svg"><img width="100%" src="assets/odoo.svg" alt="Produk ATK · Penjualan · Persediaan"></picture>

Pesanan berisi dua pulpen biru. Apa yang terjadi kalau petugas gudang memasukkan satu atau tiga? Modul **atk_guard** menolak keduanya. Setelah jumlahnya sesuai, Odoo mencatat pengiriman dan stok turun dari **45 ke 43 unit**.

<picture>
  <source media="(max-width: 600px)" srcset="assets/odoo-phone.jpg">
  <img width="100%" src="assets/odoo-showcase.jpg" alt="Odoo menandai pengiriman dua pulpen biru sebagai Done. Stok ATK-002 tersisa 43 unit.">
</picture>

**Layar Odoo dengan data simulasi** · [Validasi ditolak](https://github.com/rizqullahsaptr/odoo-atk-kelompok-10/blob/main/docs/screens/B28.jpg) · [Pengiriman selesai](https://github.com/rizqullahsaptr/odoo-atk-kelompok-10/blob/main/docs/screens/B30.jpg) · [Stok akhir](https://github.com/rizqullahsaptr/odoo-atk-kelompok-10/blob/main/docs/screens/B31.jpg)

Bersama Kelompok 10, saya menggunakan **Python**, **Odoo Community 19**, dan **PostgreSQL** untuk menghubungkan pesanan, pengiriman, dan persediaan toko alat tulis.

[Lihat kode dan cara menjalankan Odoo ATK ↗](https://github.com/rizqullahsaptr/odoo-atk-kelompok-10)

</details>

<details>
<summary><strong>CMLE-APP</strong> · Pengelolaan produk dan kampanye</summary>

<picture><source media="(max-width: 650px)" srcset="assets/cmle-hp.svg"><img width="100%" src="assets/cmle.svg" alt="Produk · Kampanye · Laporan"></picture>

Aplikasi PHP dengan tiga modul untuk mengelola produk, kampanye, dan laporan.

[Lihat repositori CMLE-APP](https://github.com/rizqullahsaptr/CMLE-APP)

</details>

### Praktikum

[Mobile Programming Practicum](https://github.com/rizqullahsaptr/Mobile-Programming-Practicum) · Dokumentasi dan kode praktikum Flutter, modul 1–11.

## Tech Stack & Tools

<picture><source media="(prefers-reduced-motion: reduce) and (max-width: 650px)" srcset="assets/still-hp.svg"><source media="(prefers-reduced-motion: reduce)" srcset="assets/still.svg"><source media="(max-width: 650px)" srcset="assets/stack-hp.svg"><img width="100%" src="assets/stack.svg" alt="Flutter, Dart, Firebase, Python, Flask, SQLite, JavaScript, Node.js, PHP, Git, Docker, Android Studio"></picture>

## Aktivitas GitHub

<!-- profile-stats:start -->
<picture><source media="(max-width: 650px)" srcset="assets/bahasa.svg"><img width="100%" src="assets/languages.svg" alt="Ukuran kode di 8 repositori publik. Dart 64,3%, JavaScript 7,7%, PHP 5,2%, HTML 4,6%, Python 4,1%, Lainnya 14,1%"></picture>

<picture>
  <source media="(max-width: 600px)" srcset="assets/kontribusi-mobile.svg">
  <img src="assets/kontribusi.svg" width="100%" alt="56 kontribusi dari 28 Oktober 2026 sampai 26 Desember 2026">
</picture>

<sub>Data GitHub per 26 Desember 2026 &nbsp; ·&nbsp; [Lihat semua repositori](https://github.com/rizqullahsaptr?tab=repositories)</sub>
<!-- profile-stats:end -->
