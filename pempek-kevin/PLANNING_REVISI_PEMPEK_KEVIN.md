# Planning Revisi Website Pempek Kevin

**Repository:** https://github.com/mkevin1178-jpg/website-katalog  
**Project aktif:** `pempek-kevin/`  
**Branch yang diperiksa:** `main`  
**Tanggal audit:** 10 Desember 2026

## 1. Tujuan

Melakukan penyempurnaan tampilan dan pengalaman pengguna pada website Pempek Kevin berdasarkan daftar revisi terbaru. Fokus perubahan adalah ketepatan aset produk, konsistensi ornamen visual, responsivitas mobile, kelengkapan jalur pemesanan WhatsApp dan GoFood, galeri, serta kerapian footer.

Perubahan harus mengikuti struktur Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, komponen, token warna, dan pola desain yang sudah digunakan. Ini bukan redesign total.

## 2. Temuan Audit Repository

Struktur aplikasi berada di `pempek-kevin/`, dengan halaman utama pada `app/` dan komponen reusable pada `components/`.

| Area | File/komponen yang ditemukan | Catatan audit |
|---|---|---|
| Data produk | `data/products.ts` | `paket-serbu-10-pcs` dan `paket-mini-5-pcs` sama-sama memakai `paket-serbu.webp`. |
| Produk unggulan | `components/home/FeaturedBento.tsx` | Menampilkan dua produk pertama dari `getFeaturedProducts()`. |
| Hero | `components/home/Hero.tsx` | Foto hero menggunakan `object-contain`; ornamen cuko, cabe, timun dirender di area hero dari `site.assets.heroDecorations`. |
| Konfigurasi aset | `data/site.ts` | Daftar dekorasi hero disimpan di `site.assets.heroDecorations`. |
| Preview galeri beranda | `components/home/GalleryPreview.tsx` | Saat ini memakai `galleryItems.slice(0, 6)`, walaupun data galeri sudah memiliki 8 item. |
| Grid galeri | `components/galeri/GalleryGrid.tsx` | Grid responsif sudah tersedia: 2 kolom mobile, 3 tablet, 4 desktop. |
| Halaman galeri | `app/galeri/page.tsx` | Judul saat ini masih “Foto produk & proses produksi”. |
| Halaman tentang | `app/tentang/page.tsx` | Bagian penutup “Terima Kasih Telah Menjadi Bagian dari Cerita Kami” perlu ditemukan/dipastikan pada bagian akhir file sebelum menempatkan CTA baru. |
| Navbar | `components/layout/Navbar.tsx` | Sudah memiliki navigasi desktop/mobile dan CTA WhatsApp. |
| Footer | `components/layout/Footer.tsx` | Saat ini tiga kolom: identitas, navigasi, kontak/lokasi; tombol sosial dan WhatsApp berada di bawah grid. |
| CTA beranda | `components/home/CtaBanner.tsx` | Memiliki copy CTA yang diminta dan satu tombol WhatsApp. |

### Pemeriksaan aset yang penting

- `public/images/assets/PEMPEK/paket-serbu.webp` **terdeteksi** di repository.
- `public/images/assets/PEMPEK/paket-mini.webp` **belum terdeteksi** pada tree repository `main` saat audit. Jangan menganggap file tersebut sudah tersedia. Sebelum implementasi, periksa kembali apakah aset baru telah diunggah ke branch kerja atau apakah nama/path-nya berbeda. Jika tetap tidak ada, tandai sebagai blocker aset dan minta file tersebut; jangan diam-diam menggunakan gambar lain.
- Aset dekorasi yang terdeteksi: `public/images/assets/cabe.webp`, `cuko.webp`, dan `timun.webp`.
- Folder galeri berisi 8 foto WebP, dan `data/gallery.ts` sudah mendaftarkan 8 item.

## 3. Prinsip Implementasi

1. Pertahankan identitas visual Pempek Kevin, palet warna, tipografi, radius, dan gaya komponen yang sudah ada.
2. Jangan mengubah data produk, harga, slug, route, SEO, atau copywriting yang tidak disebut dalam revisi.
3. Gunakan path aset yang benar-benar ada. Hindari placeholder/dummy untuk aset final.
4. Buat komponen reusable untuk elemen yang muncul di banyak halaman.
5. Semua tautan eksternal dibuka dengan `target="_blank"` dan `rel="noopener noreferrer"` bila sesuai.
6. Pastikan tombol dan logo memiliki accessible name/alt text.
7. Animasi ornamen harus halus, konsisten, tidak mengganggu konten, dan menghormati `prefers-reduced-motion`.
8. Uji layout pada mobile, tablet, dan desktop. Hindari horizontal overflow.

## 4. Daftar Revisi dan Rencana Teknis

### R1 — Koreksi foto Paket Serbu dan Paket Mini
**Prioritas: Sangat tinggi**

- Pada produk `Paket Serbu — 10 Pcs`, gunakan `/images/assets/PEMPEK/paket-serbu.webp`.
- Samakan skala visual foto Paket Serbu dengan foto Kapal Selam Jumbo di area Produk Unggulan. Periksa `object-fit`, ukuran wrapper, posisi, dan ruang gambar; jangan mengubah dimensi card atau memotong gambar secara tidak perlu.
- Pada produk `Paket Mini — 5 Pcs`, ubah sumber gambar menjadi `/images/assets/PEMPEK/paket-mini.webp`.
- Lokasi data utama: `pempek-kevin/data/products.ts`.
- Pastikan perubahan berlaku konsisten pada FeaturedBento, katalog, dan halaman detail karena komponen menggunakan `product.image`.
- **Prasyarat aset:** file `paket-mini.webp` belum terlihat pada tree `main` saat audit. Verifikasi ulang sebelum mengubah referensi; jika belum tersedia, jangan membuat nama file palsu atau mengganti dengan aset Paket Serbu.

**Kriteria selesai**
- Paket Serbu menggunakan foto yang benar dan skala tampilannya sebanding dengan Kapal Selam Jumbo.
- Paket Mini menggunakan aset khusus `paket-mini.webp`.
- Foto tidak terdistorsi, tidak terpotong secara tidak sengaja, dan tampil baik di semua breakpoint.

### R2 — Relokasi ornamen cabe, cuko, dan timun dari Hero
**Prioritas: Tinggi**

- Hilangkan render ornamen dekoratif cabe, cuko, dan timun dari Hero agar area hero lebih bersih. Foto utama hero tetap dipertahankan.
- Pindahkan ornamen ke area konten di bawah hero, terutama section Produk Unggulan.
- Sediakan ornamen pada section/halaman lain yang memang memiliki ruang kosong dan membutuhkan aksen visual. Jangan memaksakan ornamen pada setiap section.
- Rekomendasi implementasi: buat komponen reusable, misalnya `components/ui/FloatingFoodDecor.tsx`, dengan varian/konfigurasi posisi per section.
- Gunakan aset yang sudah ada dari `public/images/assets/`.
- Atur posisi secara kontekstual: ornamen tidak menutupi judul, foto produk, harga, tombol, teks, atau area interaksi.
- Pertahankan animasi naik-turun yang konsisten. Gunakan durasi, easing, dan amplitude yang sama; posisi dasar boleh berbeda sesuai layout.
- Pada mobile, kurangi ukuran dan/atau jumlah ornamen jika ruang terbatas.
- Hapus konfigurasi `heroDecorations` dari `data/site.ts` hanya setelah semua pemakaian lama dipindahkan dan tidak ada referensi tersisa.

**Kriteria selesai**
- Tidak ada ornamen cabe/cuko/timun yang dirender di Hero.
- Ornamen menjadi aksen section di bawah Hero dan area lain yang sesuai.
- Animasi tidak berubah-ubah antarhalaman dan tidak mengganggu keterbacaan.
- `prefers-reduced-motion` dihormati.

### R3 — Galeri beranda menjadi 8 grid
**Prioritas: Tinggi**

- Ubah `GalleryPreview.tsx` dari `galleryItems.slice(0, 6)` menjadi seluruh 8 item.
- Pastikan data `galleryItems` tetap menjadi sumber tunggal.
- Pertahankan grid responsif yang sudah ada pada `GalleryGrid.tsx`: 2 kolom mobile, 3 kolom tablet, dan 4 kolom desktop.
- Periksa tinggi, jarak, dan urutan gambar agar komposisi 8 item seimbang.

**Kriteria selesai**
- Beranda menampilkan tepat 8 foto.
- Lightbox tetap bekerja dan navigasi foto tetap benar.
- Tidak ada gambar yang rusak atau layout overflow.

### R4 — Perbaikan crop foto Hero pada mobile
**Prioritas: Tinggi**

- Audit wrapper gambar Hero pada lebar 360px, 390px, dan 430px.
- Pertahankan gambar utuh di mobile; bagian atas foto tidak boleh terpotong.
- Evaluasi `object-position`, rasio wrapper, tinggi section, dan ruang vertikal. Jangan sekadar memperbesar container hingga membuat hero terlalu panjang.
- Pertahankan perilaku desktop yang sudah baik.
- Jika sumber foto memiliki ruang transparan, sesuaikan posisi gambar tanpa mengubah file sumber.

**Kriteria selesai**
- Bagian atas objek/foto hero terlihat utuh pada mobile.
- CTA dan teks tetap terbaca serta tidak bertumpuk dengan gambar.
- Tidak ada horizontal scroll.

### R5 — Tambahkan CTA pemesanan pada penutup halaman Tentang Kami
**Prioritas: Tinggi**

Pada bagian penutup dengan judul **“Terima Kasih Telah Menjadi Bagian dari Cerita Kami”**, pertahankan teks berikut:

> Dari keluarga kami untuk keluarga Anda, terima kasih telah mempercayakan Pempek Kevin sebagai bagian dari momen kebersamaan. Kami akan terus menghadirkan pempek homemade berbahan ikan tenggiri pilihan dengan cita rasa khas Palembang yang dapat dinikmati lintas generasi.

Tambahkan card CTA dengan gaya visual yang konsisten dengan card **“Pesan Sekarang, Lebih Mudah!”** di beranda. Isi copy:

**Judul:** Pesan Sekarang, Lebih Mudah!  
**Deskripsi:** Tanya menu, harga, atau langsung pesan lewat WhatsApp — untuk pengiriman luar daerah, silakan hubungi kami terlebih dahulu.

- Tempatkan card setelah narasi penutup, bukan di tengah narasi.
- CTA harus memiliki dua pilihan: WhatsApp dan GoFood.
- Hindari duplikasi komponen dengan membuat CTA reusable atau mengekstrak bagian CTA yang memang dapat dipakai bersama.

### R6 — Integrasi pemesanan GoFood
**Prioritas: Sangat tinggi**

URL GoFood yang diberikan:

`https://gofood.link/a/Tpgw85y`

Tambahkan akses GoFood pada tiga area berikut:

1. **Navbar**
   - Desktop: tampilkan pilihan GoFood di samping CTA WhatsApp, dengan ukuran dan hierarki visual yang seimbang.
   - Mobile: sediakan tombol/ikon GoFood yang mudah ditemukan tanpa membuat navbar terlalu padat. Jika perlu, tampilkan kedua kanal pemesanan pada menu mobile.
   - Gunakan logo GoFood sebagai identitas link jika aset logo resmi tersedia. Periksa aset repository terlebih dahulu. Jangan membuat logo tiruan yang menyesatkan; jika tidak ada aset resmi, gunakan ikon/link teks yang rapi dan aksesibel.

2. **Footer**
   - Tambahkan GoFood di area kanal pemesanan bersama WhatsApp.
   - Gunakan logo resmi jika tersedia dan samakan ukuran visualnya dengan ikon kanal lain.

3. **Card CTA “Pesan Sekarang, Lebih Mudah!”**
   - Tambahkan tombol WhatsApp dan tombol “Pesan via GoFood”.
   - Terapkan pada CTA beranda dan CTA penutup halaman Tentang Kami.
   - Deskripsi CTA tetap sama seperti copy yang ditentukan.

- Simpan URL GoFood pada satu konfigurasi terpusat, misalnya `site.gofoodUrl`, bukan menyalin URL di banyak komponen.
- Gunakan `target="_blank"` dan `rel="noopener noreferrer"`.
- Pastikan tombol membuka URL yang tepat.

**Kriteria selesai**
- Link GoFood berfungsi di navbar, footer, CTA beranda, dan CTA halaman Tentang Kami.
- Tampilan desktop dan mobile rapi.
- Logo/ikon tidak pecah dan memiliki label aksesibel.

### R7 — Ubah caption/judul halaman Galeri
**Prioritas: Sedang**

- Pada `app/galeri/page.tsx`, ubah judul `Foto produk & proses produksi` menjadi **`Foto Produk & Suasana Kedai`**.
- Pertahankan deskripsi halaman kecuali memang perlu penyesuaian kecil agar konsisten dengan judul baru.

### R8 — Rapikan layout Footer dan navigasi
**Prioritas: Tinggi**

- Evaluasi ulang `components/layout/Footer.tsx` yang saat ini menggunakan tiga kolom sederhana.
- Buat layout lebih terstruktur dan seimbang, dengan card/panel navigasi yang jelas.
- Rekomendasi struktur:
  - **Brand:** logo, deskripsi singkat, tagline.
  - **Navigasi:** daftar link dalam card/panel yang terorganisasi.
  - **Kontak & Jam Operasional:** alamat, jam buka, nomor WhatsApp.
  - **Pesan Online:** tombol WhatsApp dan GoFood.
  - **Media Sosial:** Instagram dan TikTok.
- Pertahankan warna brand dan kontras teks.
- Gunakan grid responsif; jangan membuat terlalu banyak card kecil yang menyebabkan footer terlihat penuh.
- Pastikan urutan konten mobile logis dan seluruh link memiliki tap target memadai.
- Pertahankan copyright.

## 5. Urutan Pengerjaan yang Disarankan

| Tahap | Pekerjaan | Alasan |
|---|---|---|
| 0 | Verifikasi aset `paket-mini.webp` dan logo GoFood | Menghindari implementasi dengan path yang tidak tersedia |
| 1 | R1 — Foto Paket Serbu/Paket Mini | Koreksi aset produk menjadi fondasi visual |
| 2 | R2 — Relokasi ornamen | Menata ulang dekorasi dan komponen reusable |
| 3 | R3 + R4 — Galeri 8 foto dan hero mobile | Perbaikan visual responsif yang terisolasi |
| 4 | R6 — Konfigurasi dan integrasi GoFood | Menyiapkan kanal pemesanan lintas komponen |
| 5 | R5 — CTA penutup Tentang Kami | Menggunakan pola CTA WhatsApp + GoFood yang sudah tersedia |
| 6 | R7 — Judul halaman Galeri | Perubahan konten kecil |
| 7 | R8 — Footer | Penyempurnaan layout setelah kanal pemesanan tersedia |
| 8 | QA lintas halaman dan breakpoint | Memastikan tidak ada regresi |

## 6. File yang Kemungkinan Terdampak

- `pempek-kevin/data/products.ts`
- `pempek-kevin/data/site.ts`
- `pempek-kevin/components/home/FeaturedBento.tsx`
- `pempek-kevin/components/home/Hero.tsx`
- `pempek-kevin/components/home/GalleryPreview.tsx`
- `pempek-kevin/components/home/CtaBanner.tsx`
- `pempek-kevin/components/layout/Navbar.tsx`
- `pempek-kevin/components/layout/Footer.tsx`
- `pempek-kevin/app/tentang/page.tsx`
- `pempek-kevin/app/galeri/page.tsx`
- Komponen reusable baru untuk dekorasi/CTA bila diperlukan.

Daftar ini bersifat indikatif. Agent wajib memeriksa pemakaian dan import aktual sebelum mengedit.

## 7. Checklist QA / Definition of Done

### Aset dan produk
- [ ] Paket Serbu menggunakan `paket-serbu.webp`.
- [ ] Skala Paket Serbu sebanding dengan Kapal Selam Jumbo.
- [ ] Paket Mini menggunakan `paket-mini.webp` setelah file terverifikasi.
- [ ] Tidak ada path gambar yang 404.

### Visual dan responsif
- [ ] Ornamen tidak lagi muncul di Hero.
- [ ] Ornamen tampil pada section yang sesuai dan tidak menutupi konten.
- [ ] Animasi naik-turun konsisten dan menghormati reduced motion.
- [ ] Galeri beranda menampilkan 8 item.
- [ ] Hero mobile tidak memotong bagian atas foto.
- [ ] Footer rapi pada mobile, tablet, dan desktop.
- [ ] Tidak ada horizontal overflow pada 360px, 390px, 430px, 768px, 1024px, dan 1280px.

### Navigasi dan pemesanan
- [ ] GoFood dapat dibuka dari Navbar desktop.
- [ ] GoFood dapat dibuka dari navigasi mobile.
- [ ] GoFood dapat dibuka dari Footer.
- [ ] GoFood dapat dibuka dari CTA beranda.
- [ ] GoFood dapat dibuka dari CTA halaman Tentang Kami.
- [ ] WhatsApp tetap berfungsi di seluruh lokasi sebelumnya.
- [ ] Logo/ikon memiliki alt atau accessible label yang sesuai.

### Konten dan build
- [ ] Judul halaman Galeri menjadi “Foto Produk & Suasana Kedai”.
- [ ] Narasi penutup Tentang Kami dipertahankan.
- [ ] CTA baru berada setelah narasi penutup.
- [ ] Tidak ada perubahan harga, slug, kategori, route, atau copy lain di luar ruang lingkup.
- [ ] `npm run lint` berhasil.
- [ ] `npm run build` berhasil.

## 8. Batasan Perubahan

- Jangan melakukan redesign total atau mengganti stack teknologi.
- Jangan menghapus komponen lama sebelum seluruh pemakaian dan import diperiksa.
- Jangan mengubah harga, nama, kategori, slug, metadata, atau konten produk yang tidak diminta.
- Jangan mengubah konfigurasi deploy, environment variable, atau integrasi yang tidak relevan.
- Jangan mengklaim QA berhasil jika perintah/test belum benar-benar dijalankan.
- Jika aset wajib tidak tersedia, laporkan sebagai blocker dan lanjutkan hanya pada pekerjaan yang tidak bergantung pada aset tersebut.
