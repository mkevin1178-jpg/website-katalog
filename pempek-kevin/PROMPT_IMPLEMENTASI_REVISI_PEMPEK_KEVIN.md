# Prompt Implementasi Revisi Website Pempek Kevin

Kamu bertindak sebagai **Senior Frontend Engineer** yang melanjutkan repository:

`https://github.com/mkevin1178-jpg/website-katalog`

Project Next.js berada di folder `pempek-kevin/`.

## Instruksi utama

Sebelum menulis atau mengubah kode:

1. Baca dokumen `revisi.md`, `DESIGN (3).md`, `WORKFLOW (1).md`, dan `prompt.md` di root repository jika tersedia.
2. Audit implementasi terbaru pada branch aktif. Jangan hanya mengandalkan dokumen atau asumsi lama.
3. Baca seluruh komponen dan data yang relevan dengan daftar revisi.
4. Verifikasi keberadaan aset secara langsung di repository. Khususnya:
   - `public/images/assets/PEMPEK/paket-serbu.webp`
   - `public/images/assets/PEMPEK/paket-mini.webp`
   - `public/images/assets/cabe.webp`
   - `public/images/assets/cuko.webp`
   - `public/images/assets/timun.webp`
   - `public/images/assets/Vector-CTA/logo-gofood-baru.webp`
5. Catat kondisi awal dan file yang akan terdampak. Setelah audit, implementasikan perubahan secara bertahap.

**Penting:** pada audit repository `main` tanggal 10 Desember 2026, `paket-serbu.webp` ditemukan tetapi `paket-mini.webp` belum terlihat pada tree. Verifikasi ulang branch dan aset sebelum mengubah path. Jika file masih tidak tersedia, jangan membuat path palsu dan jangan menggantinya diam-diam dengan foto lain. Laporkan sebagai blocker aset.

## Konteks teknologi dan batasan

- Next.js App Router + TypeScript.
- Tailwind CSS.
- Framer Motion untuk animasi yang memang diperlukan.
- `next/image` untuk gambar.
- Data produk dan konfigurasi website berada di file TypeScript lokal.
- Pertahankan struktur, komponen, desain, palet warna, tipografi, dan pola yang sudah digunakan.
- Jangan mengganti stack, melakukan redesign total, atau mengubah bagian yang tidak diminta.
- Jangan mengubah harga, slug, kategori, route, SEO, metadata, atau konten produk lain.
- Gunakan komponen reusable jika pola yang sama muncul di beberapa halaman.
- Jangan menambah dependency baru kecuali benar-benar diperlukan dan sudah dijelaskan alasannya.

## Daftar pekerjaan

### 1. Foto Paket Serbu dan Paket Mini

- Produk `Paket Serbu — 10 Pcs` harus menggunakan:
  `/images/assets/PEMPEK/paket-serbu.webp`
- Sesuaikan skala/ukuran tampilannya agar sebanding dengan foto Kapal Selam Jumbo pada area Produk Unggulan.
- Jangan mengubah ukuran card secara tidak perlu. Periksa wrapper, ukuran gambar, `object-fit`, dan `object-position`.
- Produk `Paket Mini — 5 Pcs` harus menggunakan:
  `/images/assets/PEMPEK/paket-mini.webp`
- Perubahan data utama berada di `data/products.ts` dan harus konsisten pada FeaturedBento, katalog, serta halaman detail.
- Jangan menyentuh data produk lain.

### 2. Pindahkan dekorasi cabe, cuko, dan timun dari Hero

- Hilangkan dekorasi cabe, cuko, dan timun dari komposisi Hero. Foto utama Hero tetap dipertahankan.
- Tempatkan aset dekorasi pada area di bawah Hero, terutama section Produk Unggulan.
- Tambahkan dekorasi pada section/halaman lain hanya jika terdapat ruang kosong yang memang cocok secara komposisi.
- Buat komponen reusable bila diperlukan, misalnya `FloatingFoodDecor`.
- Pertahankan animasi naik-turun yang halus dan konsisten. Gunakan durasi, easing, dan amplitudo yang sama di semua lokasi.
- Posisi dasar dekorasi boleh berbeda agar sesuai dengan komposisi section.
- Dekorasi tidak boleh menutupi teks, foto produk, harga, tombol, atau elemen interaktif.
- Pada layar kecil, atur ukuran/jumlah dekorasi agar tidak membuat layout sesak.
- Hormati `prefers-reduced-motion`.
- Hapus konfigurasi dekorasi dari Hero hanya setelah seluruh referensi lama sudah dipindahkan.

### 3. Galeri beranda menjadi 8 foto

- Beranda harus menampilkan 8 foto galeri, bukan 6.
- Saat ini `GalleryPreview.tsx` menggunakan `galleryItems.slice(0, 6)`, sedangkan `data/gallery.ts` sudah berisi 8 item.
- Tampilkan seluruh 8 item.
- Pertahankan grid responsif dan fungsi lightbox yang sudah ada.
- Jangan menduplikasi item atau mengubah sumber data foto tanpa alasan.

### 4. Perbaiki tampilan foto Hero pada mobile

- Pada mobile, bagian atas foto Hero tidak boleh terpotong.
- Audit rasio wrapper, tinggi container, `object-fit`, dan `object-position`.
- Pertahankan tampilan desktop yang sudah benar.
- Uji minimal pada viewport 360px, 390px, dan 430px.
- Pastikan teks dan tombol Hero tidak bertabrakan dengan gambar serta tidak ada horizontal overflow.

### 5. Tambahkan CTA di akhir halaman Tentang Kami

Pada section penutup dengan judul:

**Terima Kasih Telah Menjadi Bagian dari Cerita Kami**

Pertahankan narasi berikut tanpa mengubah maknanya:

“Dari keluarga kami untuk keluarga Anda, terima kasih telah mempercayakan Pempek Kevin sebagai bagian dari momen kebersamaan. Kami akan terus menghadirkan pempek homemade berbahan ikan tenggiri pilihan dengan cita rasa khas Palembang yang dapat dinikmati lintas generasi.”

Setelah narasi tersebut, tambahkan card CTA dengan gaya konsisten dengan card CTA beranda:

**Pesan Sekarang, Lebih Mudah!**

“Tanya menu, harga, atau langsung pesan lewat WhatsApp — untuk pengiriman luar daerah, silakan hubungi kami terlebih dahulu.”

Card ini harus menyediakan tombol WhatsApp dan GoFood. Tempatkan setelah narasi penutup, bukan di tengahnya. Gunakan komponen reusable bila memungkinkan.

### 6. Integrasi GoFood di seluruh titik pemesanan

Gunakan URL resmi yang diberikan:

`https://gofood.link/a/Tpgw85y`

Tambahkan akses GoFood pada:

1. Navbar desktop.
2. Navigasi/menu mobile.
3. Footer.
4. CTA “Pesan Sekarang, Lebih Mudah!” di beranda.
5. CTA baru pada penutup halaman Tentang Kami.

Ketentuan:
- Simpan URL pada satu konfigurasi terpusat, misalnya `site.gofoodUrl`.
- Jangan menyalin URL literal berulang kali di banyak komponen.
- Gunakan logo GoFood resmi jika file/logo yang valid tersedia di repository.
- Jika logo resmi tidak tersedia, jangan menggambar logo tiruan. Gunakan ikon sederhana disertai label teks “GoFood” yang jelas.
- Pastikan link membuka tab baru dengan `target="_blank"` dan `rel="noopener noreferrer"`.
- Pertahankan tombol WhatsApp yang sudah ada.
- Pada mobile, pastikan kedua kanal pemesanan mudah ditemukan tanpa membuat navbar penuh atau berdesakan.
- Pastikan semua tombol memiliki label aksesibel.

### 7. Perbarui judul halaman Galeri

Pada `app/galeri/page.tsx`, ubah:

`Foto produk & proses produksi`

menjadi:

`Foto Produk & Suasana Kedai`

Jangan mengubah konten lain yang tidak diminta.

### 8. Rapikan Footer

Perbaiki layout Footer agar lebih rapi, terstruktur, dan seimbang. Footer saat ini terdiri dari area identitas, navigasi, kontak/lokasi, serta tombol sosial.

Arah struktur yang disarankan:
- Identitas brand: logo, deskripsi singkat, tagline.
- Navigasi: card/panel navigasi dengan link halaman.
- Kontak dan jam operasional.
- Pesan online: WhatsApp dan GoFood.
- Media sosial: Instagram dan TikTok.
- Copyright.

Ketentuan:
- Gunakan gaya visual yang konsisten dengan identitas Pempek Kevin.
- Card navigasi harus membantu keterbacaan, bukan sekadar dekorasi.
- Hindari terlalu banyak card kecil atau layout yang terlalu padat.
- Buat urutan mobile yang logis dan mudah discan.
- Pastikan alamat, jam operasional, dan link yang sudah ada tidak hilang.
- Pertahankan seluruh link navigasi yang valid.
- Pastikan tombol memiliki tap target yang nyaman.

## Urutan implementasi

Kerjakan dengan urutan berikut:

1. Audit dan verifikasi aset wajib.
2. Perbaiki foto Paket Serbu dan Paket Mini.
3. Relokasi ornamen dekoratif dari Hero ke section yang sesuai.
4. Tampilkan 8 foto pada galeri beranda.
5. Perbaiki crop foto Hero mobile.
6. Tambahkan konfigurasi dan tombol GoFood.
7. Terapkan CTA WhatsApp + GoFood pada beranda dan halaman Tentang Kami.
8. Ubah judul halaman Galeri.
9. Rapikan Footer.
10. Jalankan QA dan laporkan hasilnya.

## QA wajib

Setelah implementasi:

- Jalankan `npm run lint`.
- Jalankan `npm run build`.
- Periksa semua route yang terdampak.
- Periksa semua gambar dan pastikan tidak ada path yang 404.
- Uji link WhatsApp dan GoFood dari setiap lokasi tombol.
- Uji grid galeri 8 foto dan lightbox.
- Uji Hero mobile pada 360px, 390px, dan 430px.
- Uji layout keseluruhan pada 360px, 390px, 430px, 768px, 1024px, dan 1280px.
- Pastikan tidak ada horizontal overflow, elemen bertumpuk, gambar terpotong tidak sengaja, atau tombol yang sulit disentuh.
- Pastikan animasi dekorasi konsisten dan menghormati reduced motion.

## Aturan menjaga pekerjaan yang sudah ada

- Jangan melakukan refactor besar yang tidak berkaitan dengan revisi.
- Jangan menghapus komponen atau file sebelum memeriksa seluruh import/pemakaiannya.
- Jangan mengubah desain section lain di luar ruang lingkup.
- Jangan mengubah data produk selain path gambar yang diminta.
- Jangan mengganti aset dengan placeholder atau gambar yang tidak sesuai.
- Jangan mengklaim lint/build/test berhasil sebelum menjalankannya.
- Jika ada aset yang belum tersedia, lanjutkan pekerjaan lain yang tidak bergantung pada aset tersebut dan catat blocker secara eksplisit.
- Jika menemukan konflik antara instruksi ini dan kondisi kode terbaru, prioritaskan kondisi kode aktual dan jelaskan penyesuaian sebelum melakukan perubahan yang berisiko.

## Format laporan akhir

Setelah selesai, laporkan:

1. Ringkasan perubahan yang benar-benar diterapkan.
2. Daftar file yang diubah/dibuat.
3. Aset yang digunakan dan aset yang masih belum tersedia.
4. Hasil `npm run lint`.
5. Hasil `npm run build`.
6. Hasil pengujian responsif dan navigasi pemesanan.
7. Sisa pekerjaan atau blocker.

**Mulai dengan audit. Setelah memahami struktur aktual, implementasikan revisi secara bertahap tanpa merusak fitur dan desain yang sudah berjalan.**
