
## Anggota Kelompok PromptScript
- 160424031 - Oey Mathew Farrel Wiyono
- 160424095 - Aston Christianto
- 160424120 - Imanuel Ferdinand Sormin
- 160424132 - Artchie Leonheart Constantianus

## Setup Aplikasi SIMOBILE Aplikasi Kasir Mobile Toko Makmur Jaya
## Cek database dengan phpMyAdmin
1. Buka https://ubaya.fun/phpmyadmin dan login:
Username: hybrid_160424132
Password: ubaya
2. Pilih database hybrid_160424132.
3. Untuk menyecek database.

## Cek file PHP dengan WinSCP
1. Buka WinSCP, buat sesi baru dengan isian berikut lalu klik Login:
File protocol : SCP
Host name : 103.16.116.155
Port number : 22
User name : hybrid_160424132
Password : ubaya

2. Di panel server, masuk ke folder /var/www/html/hybrid/160424132/.
3. Semua file .php ke folder tersebut.
4. Uji di browser: https://ubaya.fun/hybrid/160424132/produk.php harus menampilkan JSON daftar produk.

## Menjalankan Aplikasi
cd simobile
ionic serve

## File PHP
login.php 
produk.php 
produk_detail.php
new_produk.php
update_produk.php
delete_produk.php
upload_image.php
transaksi.php
transaksi_detail.php
new_transaksi.php

## Cara Menguji Mode Offline (saat demo)
1. Login, buka Dashboard, Produk, dan Transaksi sekali
   agar cache terisi.
2. Matikan internet dan refresh. Daftar produk dan riwayat terakhir tetap tampil dengan banner offline.
3. Tambah/ubah/hapus produk dan checkout dinonaktifkan saat offline dan isi keranjang tetap tersimpan.
4. Hidupkan internet lagi.