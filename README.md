# MBG — Main Browser Gratis | R4 Gameplay & Visual Update

Pembaruan dari R3. Seluruh enam game tetap menggunakan material unlit dengan vertex shading yang terbukti merender di R3. Shader pencahayaan PBR, PMREM, dan shadow map tidak diaktifkan kembali.

## Cara bermain
1. Ekstrak ZIP ke folder baru.
2. Buka index-v4.html atau index.html. Untuk penyimpanan lintas halaman yang lebih konsisten, jalankan melalui hosting HTTPS atau server lokal.
3. Pilih permainan. Penanda kecil R4 • 3D AMAN • AUTO/LOW/MEDIUM/HIGH • GL1/GL2 menunjukkan versi dan jalur grafis.
4. Tombol II Menu di setiap game menjeda permainan, menampilkan panduan, kualitas grafis dan layar penuh. Perubahan kualitas memuat ulang game; sesi arkade berjalan akan berakhir.
5. Di bagian Progres portal, klaim hadiah misi yang selesai, pencapaian dan pilih skin.

### Grafis
- Auto: mulai dengan resolusi moderat, turunkan resolusi render saat FPS rendah dan naikkan lagi saat FPS cukup tinggi.
- Low: resolusi 0,8x, antialias mati, render sekitar 30 FPS. Simulasi tetap diperbarui per frame.
- Medium: resolusi hingga DPR 1,25.
- High: resolusi hingga DPR 1,8, tidak menambahkan PBR.
- Darurat: material flat tanpa vertex shading, WebGL1 jika tersedia, antialias mati.
- Tes Grafis: tiga objek warna + pembacaan piksel RGBA8.
Auto menargetkan responsivitas tetapi bukan jaminan FPS tertentu untuk semua perangkat.

### Gameplay baru
- MBG: menu nasi ayam, tempe dan ikan dengan jumlah bahan, hasil masak, nilai porsi dan warna makanan berbeda; progres uang, level, stok, transaksi masak/kemas dan truk yang sedang menuju dapur tersimpan. Pilihan menu di layar awal, setelah makanan lama habis.
- Kopdes: pelanggan perlu dilayani sesuai kebutuhan, tiga fase harga pasar per 40 detik, harga barang ditampilkan, data kas, anggota, level, stok dan waktu tersimpan otomatis.
- Nyelip: nitro dengan energi terbatas dan regenerasi saat dilepas, zona per 500 poin dengan perubahan cuaca/kerapatan lalu lintas.
- Sling Orbit: sektor per empat orbit dengan jarak planet bertambah; pembersihan bintang lama.
- Flow Lock: 100 papan level dengan seed tetap, ukuran meningkat dari 4 sampai 8, satu petunjuk gratis per papan dan petunjuk selanjutnya 20 koin. Reset membentuk papan yang sama. Level berikutnya dan skor tersimpan setelah penyelesaian.
- Slipstream: bonus perisai untuk satu benturan, penghalang bergerak setelah skor 450, cincin boost dan warna sektor tetap.

### Progres lokal
6 misi harian, 1 misi mingguan, 6 pencapaian permanen dan 4 skin (original gratis plus 3 warna yang dapat dibeli dengan koin game). Skin motor, kapal orbit dan jet dibagikan lintas ketiga game. Misi dihitung dari aksi yang berhasil, hadiah hanya sekali pada periode tersebut. Reset harian dan mingguan memakai kalender perangkat. Rekor lokal bukan leaderboard online. Koin lama dipertahankan jika R3 dan R4 di hosting dengan origin yang sama. Save simulator baru R4; antrean pengunjung dan event sementara dibentuk ulang pada reload. Penyimpanan tetap berada di browser, bukan akun atau cloud.
Koin hanya mata uang internal game, bukan uang nyata.

## Instal PWA & bermain offline
Di hosting HTTPS (termasuk GitHub Pages) atau localhost, browser yang mendukung instalasi PWA dapat menampilkan tombol Instal aplikasi. PWA meng-cache portal, enam game, runtime, dan thumbnail saat service worker aktif. Setelah pengunduhan pertama selesai, game bisa dimainkan offline. Tidak berfungsi sebagai PWA jika HTML dibuka langsung dengan file://; sebagian browser juga membatasi localStorage file://.

Windows: di folder proyek jalankan `py -m http.server 8000`. Linux/macOS: `python3 -m http.server 8000`. Buka http://localhost:8000/index-v4.html.

GitHub Pages: unggah seluruh isi folder MBG_Portal_R4 ke root repository, termasuk .nojekyll, folder shared, games, icons dan thumbnails. Buka /index-v4.html langsung setelah deployment. Tautan R3 lokal diarahkan ke R4. Jangan unggah ZIP tanpa ekstraksi.

## Catatan
Tidak ada backend, akun online, cloud sync, leaderboard global atau iklan sungguhan. Hook iklan lama adalah simulasi. Peta 3D, tekstur dan suara efek asli tetap lokal. Pengujian menggunakan Chromium SwiftShader; hasil di perangkat pengguna tetap perlu diverifikasi, terutama GPU Poco X8 Pro Max dan PC.
