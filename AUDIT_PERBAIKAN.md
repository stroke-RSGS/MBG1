# Audit R4: kompatibilitas dan perubahan utama

- Mesin kompatibilitas R3 dipertahankan. Seluruh game tetap memakai MeshBasicMaterial atau CompatMaterial (vertex shading CPU), tanpa shader lit/PBR aktif.
- Profile grafis dan Auto mengatur jumlah piksel render (bukan mengaktifkan kembali shader berisiko). Mode Darurat mencoba WebGL1.
- State wallet dan rekor tetap memakai kunci localStorage versi lama untuk kompatibilitas migrasi; data R4 ditambahkan sebagai properti baru.
- Progres simulator disimpan berkala, pada aksi penting, dan saat halaman ditinggalkan. Progres puzzle disimpan setelah menang. Data sesi arkade hanya rekor akhir dan statistik misi, bukan checkpoint di tengah balapan.
- Misi, pencapaian, dan pembelian skin memakai mata uang permainan lokal. Tidak membutuhkan server eksternal.
- Thumbnail adalah cuplikan game asli yang dirender pada pengujian, bukan konsep visual terpisah.
- PWA terpisah dari R3 menggunakan cache bernama R4 serta halaman dan library bernama -r4 untuk menghindari cache lama.
- Tidak ada rendering universal yang dijamin; pengujian dilakukan dalam Chromium dengan SwiftShader, bukan GPU ponsel atau PC pengguna. Fitur online belum diimplementasikan.

## Hasil pengujian smoke test
Chromium 131 / ANGLE SwiftShader, desktop WebGL2 1220×700 dan profil sentuh portrait WebGL1 412×880. Screenshot setiap game diperiksa secara visual. Enam game merender berwarna pada kedua konfigurasi. Semua enam game pada uji desktop memiliki jumlah material lit/PBR aktif nol. Uji sentuh terakhir tidak menghasilkan error JavaScript atau warning console. Uji desktop mencakup pause/resume seluruh game; masak dan pemulihan stok MBG; kontrol harga/waktu dan save Kopdes; nitro Nyelip; aiming Sling; petunjuk sampai menyelesaikan papan Flow; kontrol jet dan indikator perisai Slipstream.

| Tes | Hasil |
|---|---|
| 6 game WebGL2 desktop | Lulus smoke test |
| 6 game WebGL1 portrait + sentuh | Lulus smoke test akhir |
| Klaim misi dan pencegahan klaim ganda | Lulus |
| Pembelian serta pemakaian skin Emerald | Lulus |
| Pilihan profil Low dari portal | Lulus |
| Service worker, portal offline, game Flow Lock offline | Lulus |
| Tes piksel diagnostik darurat WebGL1 | Lulus |
| Tautan lokal dan sintaks JavaScript | Lulus |

Cakupan pengujian tidak mencakup penyelesaian 100 level, seluruh kondisi acak dalam setiap game, instalasi PWA pada perangkat fisik atau perbandingan FPS/baterai nyata. Satu percobaan pemulihan stok MBG pada profil portrait menggunakan state pengujian lama mengalami timeout; pengujian sentuh akhir dengan sesi bersih berhasil membuka game dan memasak. Progres penyimpanan MBG sebelumnya telah diuji pada desktop.
