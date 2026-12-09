# Revisi Website Pempek Kevin — Hero, Typography, dan Product Card

Dokumen ini menjadi acuan implementasi redesign website Pempek Kevin berdasarkan hasil audit repository dan deskripsi banner promosi yang diberikan.

## 1. Tujuan Revisi

Menyelaraskan tampilan website dengan identitas visual banner Pempek Kevin yang memiliki karakter **Bold, Playful, Colorful, dan Traditional Street Food Branding**, tanpa mengorbankan keterbacaan, responsivitas, maupun fungsi website yang sudah berjalan.

Banner adalah referensi identitas visual. Jangan menyalin seluruh komposisi banner secara mentah ke website.

## 2. Referensi Visual Banner

### 2.1 Color Palette

Gunakan karakter warna berikut:

- Merah terang sebagai warna dominan.
- Kuning keemasan sebagai aksen dan penekanan visual.
- Putih untuk outline dan keterbacaan teks.
- Cokelat gelap atau hitam untuk bayangan dan kontras.

Warna merah dan kuning harus terasa cerah, berani, hangat, dan menggugah selera. Sesuaikan penerapannya dengan sistem warna website yang sudah ada; jangan membuat semua section menjadi terlalu ramai.

### 2.2 Background dan Elemen Grafis

Referensi banner menggunakan:

- Halftone pattern atau pola titik-titik.
- Abstract organic shapes berwarna kuning.
- Checkerboard texture.
- Gradasi merah.
- Elemen geometris dekoratif.
- Drop shadow dan outline untuk memberi dimensi.

Adaptasikan elemen tersebut secara selektif menggunakan CSS atau aset yang sudah tersedia. Prioritaskan keterbacaan dan jangan menambahkan dekorasi yang tidak memiliki fungsi visual.

### 2.3 Tipografi

Arah tipografi banner:

- **Headline:** display font extra-bold, rounded, playful, huruf kapital, dengan karakter seperti Lilita One, Titan One, atau Bungee.
- **Informasi produk:** rounded bold sans-serif, seperti Baloo 2 ExtraBold atau Fredoka Bold.
- **Tagline:** handwritten/script, seperti Pacifico atau Caveat Bold.

Ketentuan proyek:
- Pertahankan integrasi font Thesead sebagai font utama Hero sesuai keputusan revisi sebelumnya.
- Jangan mengganti font Thesead tanpa alasan teknis yang jelas.
- Gunakan font display secara selektif untuk headline, bukan untuk seluruh teks website.
- Pastikan body text tetap mudah dibaca.

### 2.4 Komposisi Banner

Banner asli menggunakan layout horizontal asimetris:

- Area kiri sekitar 50% untuk logo, headline “PEMPEK KEVIN”, dan tagline.
- Area kanan sekitar 50% untuk foto beberapa produk pempek dalam bentuk product cutout.
- Bagian bawah berisi informasi pemesanan, akun media sosial, tombol “ORDER SEKARANG”, dan nomor WhatsApp.

Gunakan komposisi ini sebagai inspirasi pembagian fokus Hero website. Informasi harga, kontak, dan produk yang sudah tersedia di website harus tetap bersumber dari data proyek, bukan dibuat ulang berdasarkan banner.

### 2.5 Fotografi Produk pada Banner

Banner menampilkan variasi:
- Pempek Lenjer Besar — 21K
- Tekwan — 16K
- Pempek Campur — All Variant 6K/PCS
- Model — 16K
- Kapal Selam — 21K

Foto menggunakan commercial food photography dengan detail tajam, pencahayaan terang, dan warna makanan natural. Produk ditampilkan dengan piring atau mangkuk putih serta pelengkap sesuai jenisnya.

**Penting:** Daftar dan harga di atas adalah informasi yang tertulis pada deskripsi banner. Jangan menimpa data produk website secara otomatis. Pertahankan data produk yang sudah ada kecuali memang diminta untuk diperbarui.

## 3. Revisi Hero Section

File yang perlu diperiksa:
- `components/home/Hero.tsx`
- `data/site.ts`
- `app/globals.css`
- Komponen layout/container yang membatasi lebar Hero, jika relevan.

Temuan audit awal:
- Layout gambar Hero sebelumnya dibatasi oleh wrapper seperti `mx-auto w-full max-w-xl md:max-w-none`.
- Gambar menggunakan rasio aspek tertentu dan `object-contain`, sehingga berpotensi terlihat kecil atau menyisakan ruang kosong.
- Terdapat elemen dekoratif `HeroBlob`.
- Tagline di `data/site.ts` sebelumnya menggunakan `["LEMAKK NIANN", "OYY!!"]`.
- `Hero.tsx` dan `data/site.ts` perlu diperiksa konsistensi sumber aset Hero karena audit menemukan indikasi path gambar yang berbeda.

Instruksi implementasi:
1. Buat Hero dengan komposisi asimetris yang jelas.
2. Area kanan harus menampilkan foto/banner produk berukuran besar dan mengisi seluruh sisi kanan layar sesuai layout yang dirancang.
3. Jangan membatasi gambar kanan dengan `max-width` container yang membuatnya tampak kecil.
4. Pastikan gambar dapat mencapai tepi kanan viewport apabila memang menjadi bagian dari komposisi full-bleed.
5. Atur tinggi Hero secara proporsional terhadap viewport dan ukuran konten; jangan memaksakan tinggi yang menyebabkan konten terpotong.
6. Tentukan `object-fit` berdasarkan jenis aset:
   - `object-cover` untuk banner/foto dengan background yang memang boleh memenuhi bidang.
   - `object-contain` untuk foto cutout/transparan yang seluruh objeknya harus terlihat.
7. Jangan mendistorsi gambar. Periksa titik crop pada desktop dan mobile.
8. Gunakan `banner.jpg` sebagai referensi visual untuk warna, karakter, dan komposisi jika file tersedia.
9. Jangan menganggap deskripsi teks sebagai pengganti file gambar. Jika `banner.jpg` belum tersedia di repository/workspace, laporkan bahwa aset harus disediakan dan jangan mengarang detail visual yang tidak terlihat.
10. Sesuaikan tagline berdasarkan tulisan yang benar-benar terlihat pada banner asli. Deskripsi menyebut “Lemak nian oy”; jangan otomatis mengubah ejaan menjadi versi lain sebelum memeriksa aset.
11. Pertahankan font Thesead sebagai font utama Hero sesuai keputusan proyek sebelumnya.
12. Dekorasi halftone, checkerboard, organic shapes, outline, dan shadow boleh diadaptasi secara selektif. Hindari menumpuk semua efek hingga Hero terlalu ramai.
13. Pastikan layout tetap responsif pada desktop, tablet, dan mobile. Pada layar kecil, atur ulang urutan/ukuran konten tanpa menyebabkan horizontal overflow.

## 4. Revisi Typography — Category Section

File yang perlu diperiksa:
- `components/home/CategoryShowcase.tsx`
- `data/site.ts`

Temuan audit awal:
- `CategoryShowcase.tsx` menampilkan deskripsi kategori dengan melakukan loop pada `site.categorySectionDescription`.
- Karena datanya berupa array, dua kalimat tampil sebagai dua elemen paragraf terpisah.

Instruksi:
1. Gabungkan deskripsi menjadi **satu paragraf utuh**.
2. Jangan merender dua elemen `<p>` terpisah untuk deskripsi tersebut.
3. Pertahankan maksud dan informasi deskripsi.
4. Gunakan teks gabungan berikut jika tidak ada revisi redaksional lain:

   “Mau menikmati pempek sendiri atau bersama keluarga? Temukan beragam pilihan pempek khas Palembang untuk setiap momen. Mulai dari pempek signature, paket keluarga, kuliner khas Palembang, hingga frozen food. Pilih favoritmu dan pesan dengan mudah melalui WhatsApp.”

5. Pastikan lebar teks, line-height, dan jarak dari heading tetap nyaman dibaca pada desktop maupun mobile.

## 5. Revisi Product Card — Floating Product Image Card

File yang perlu diperiksa:
- `components/home/FeaturedBento.tsx`
- `components/produk/ProductCard.tsx`
- `components/produk/ProductGrid.tsx` (jika ada)
- Komponen terkait yang digunakan untuk menampilkan kartu produk.

Temuan audit awal:
- `FeaturedBento.tsx` secara eksplisit menggunakan `BlobPattern` pada kartu produk.
- Gambar di FeaturedBento menggunakan layout yang diposisikan absolut pada desktop dan ukuran relatif terhadap kartu.
- `ProductCard.tsx` memiliki pendekatan tampilan gambar yang berbeda, termasuk `object-cover` dalam area yang ter-clipping.
- Perlu diperiksa agar tampilan foto pada seluruh jenis product card konsisten.

Instruksi implementasi:
1. Terapkan konsep **Floating Product Image Card** dengan karakter playful, bold, dan appetizing.
2. Foto produk harus menjadi elemen visual dominan pada kartu.
3. Samakan ukuran visual, skala, alignment, dan posisi foto antarproduk.
4. Buat foto sedikit menonjol keluar dari area utama kartu untuk menghasilkan efek floating/protruding yang halus.
5. Pastikan efek menonjol tidak memotong objek dan tidak menyebabkan horizontal overflow.
6. Gunakan `object-contain` untuk foto cutout atau aset dengan background transparan agar seluruh produk terlihat.
7. Untuk foto yang memang memiliki background dan perlu memenuhi bidang, gunakan `object-cover` hanya jika crop tidak merusak komposisi.
8. Hilangkan `BlobPattern` atau blob vector yang tidak diperlukan pada product card.
9. Jangan menghapus komponen dekoratif secara global apabila masih dipakai oleh bagian lain.
10. Pertahankan nama produk, deskripsi, harga, badge, tombol, link, dan fungsi interaksi yang sudah ada.
11. Jangan mengganti foto produk dengan gambar acak, gambar generatif, atau foto dari internet.
12. Periksa seluruh varian kartu agar tidak ada foto yang terlalu besar/kecil dibanding produk lain.
13. Pastikan informasi harga dan nama produk memiliki alignment yang konsisten.

## 6. Batasan Implementasi

- Jangan mengubah struktur data produk tanpa kebutuhan dan persetujuan yang jelas.
- Jangan mengubah routing, fitur pemesanan, tombol WhatsApp, atau fungsi interaksi yang sudah berjalan.
- Jangan menghapus section yang tidak termasuk ruang lingkup revisi.
- Jangan melakukan redesign menyeluruh pada bagian yang tidak diminta.
- Jangan menambahkan dependency baru jika implementasi dapat dilakukan dengan teknologi yang sudah digunakan proyek.
- Gunakan aset asli dari repository.
- Periksa konsistensi path aset, khususnya aset Hero.
- Jangan menimpa file revisi lain yang sudah ada, termasuk `revisi.md`.
- Lakukan perubahan secara terukur dan laporkan file yang benar-benar diubah.

## 7. Validasi Wajib

Setelah implementasi:

### Visual
- Hero memiliki komposisi asimetris yang jelas.
- Gambar Hero berukuran besar dan mengisi sisi kanan sesuai arahan.
- Gambar tidak terdistorsi atau ter-crop secara tidak sengaja.
- Headline dan tagline memiliki hierarki yang jelas.
- Warna merah dan kuning menjadi identitas visual tanpa membuat seluruh halaman terlalu ramai.
- Deskripsi “Temukan Pempek Favoritmu!” hanya tampil sebagai satu paragraf.
- Product card tidak lagi menggunakan blob yang tidak diperlukan.
- Foto produk konsisten dalam ukuran, skala, dan posisi.
- Efek floating terlihat tetapi tidak mengganggu informasi produk.

### Responsivitas
Uji setidaknya pada lebar viewport:
- 1440 px
- 1280 px
- 768 px
- 390 px
- 360 px

Pastikan tidak ada horizontal overflow, teks terpotong, gambar pecah, atau elemen bertumpuk secara tidak semestinya.

### Teknis
- Jalankan lint sesuai script yang tersedia pada `package.json`.
- Jalankan production build (`npm run build` atau package manager yang digunakan proyek).
- Periksa error pada terminal dan browser console.
- Periksa network tab untuk memastikan aset gambar berhasil dimuat.
- Jangan menyatakan validasi berhasil jika perintah tidak benar-benar dijalankan.

## 8. Format Laporan OpenCode

Setelah selesai, laporkan:
1. Ringkasan perubahan.
2. Daftar file yang diubah.
3. Cara Hero dan banner diimplementasikan.
4. Perubahan pada Category Section.
5. Perubahan pada Product Card.
6. Hasil pengujian lint dan build.
7. Hasil pemeriksaan responsivitas.
8. Kendala atau aset yang masih dibutuhkan, khususnya `banner.jpg` jika belum tersedia.

