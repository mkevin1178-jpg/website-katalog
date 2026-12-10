# Requirements Document

## Introduction

### Purpose
Melakukan penyempurnaan tampilan dan pengalaman pengguna pada website Pempek Kevin berdasarkan daftar revisi terbaru. Fokus perubahan adalah ketepatan aset produk, konsistensi ornamen visual, responsivitas mobile, kelengkapan jalur pemesanan WhatsApp dan GoFood, galeri, serta kerapian footer.

### Scope
Revisi ini mencakup 8 area perbaikan pada website Next.js App Router yang sudah berjalan di https://website-katalog-2.vercel.app. Perubahan harus mengikuti struktur, TypeScript, Tailwind CSS, Framer Motion, komponen, token warna, dan pola desain yang sudah digunakan. Ini bukan redesign total.

**In Scope:**
- Koreksi path gambar produk Paket Serbu dan Paket Mini
- Penyesuaian skala visual produk unggulan
- Relokasi ornamen dekoratif dari Hero ke section lain
- Perluasan galeri beranda dari 6 menjadi 8 foto
- Perbaikan crop foto Hero pada mobile
- Penambahan CTA pemesanan di halaman Tentang Kami
- Integrasi link GoFood di navbar, footer, dan CTA
- Perubahan caption halaman Galeri
- Penyempurnaan layout Footer

**Out of Scope:**
- Perubahan harga, nama produk, kategori, atau slug
- Perubahan route, SEO metadata, atau copywriting di luar yang disebutkan
- Redesign total atau penggantian stack teknologi
- Perubahan backend, API, atau logika bisnis
- Penambahan fitur baru di luar revisi visual

### Context
Website Pempek Kevin saat ini menggunakan:
- Next.js 14+ dengan App Router
- TypeScript untuk type safety
- Tailwind CSS untuk styling
- Framer Motion untuk animasi
- next/image untuk optimasi gambar
- Data produk dan konfigurasi disimpan dalam file TypeScript lokal

**Temuan Audit (10 Desember 2026):**
- Repository: https://github.com/mkevin1178-jpg/website-katalog
- Project aktif: `pempek-kevin/`
- Branch: `main`
- Aset tersedia: `paket-serbu.webp`, `paket-mini.webp`, `cuko.webp`, `cabe.webp`, `timun.webp`, `logo-gofood-baru.webp`
- Data produk: `data/products.ts`
- Konfigurasi website: `data/site.ts`
- 8 foto galeri sudah ada di `data/gallery.ts`

### Assumptions
- Semua aset visual yang diperlukan (foto produk, logo, ornamen) sudah tersedia di repository
- URL GoFood resmi: `https://gofood.link/a/Tpgw85y`
- WhatsApp number dan konfigurasi existing tetap digunakan
- Desain sistem, palet warna, tipografi, dan radius yang ada tidak berubah
- Build tools dan development environment sudah ter-setup dengan baik

## Glossary

**Website**: Website Pempek Kevin yang dibangun dengan Next.js App Router

**Hero Section**: Bagian pertama yang terlihat pada halaman beranda, berisi foto utama pempek, judul besar "PEMPEK KEVIN", tagline, dan CTA

**Produk Unggulan**: Section FeaturedBento yang menampilkan 2 produk featured dalam layout bento box dengan background merah dan kuning

**Ornamen Dekoratif**: Gambar cuko, cabe, dan timun yang saat ini ditampilkan di Hero dengan animasi floating

**Galeri Preview**: Section di beranda yang menampilkan preview foto galeri dalam grid responsif

**CTA (Call-to-Action)**: Card atau tombol ajakan pemesanan dengan copy "Pesan Sekarang, Lebih Mudah!"

**Navbar**: Komponen navigasi utama di bagian atas website (desktop dan mobile)

**Footer**: Bagian bawah website yang berisi informasi kontak, navigasi, dan link sosial media

**Paket Serbu**: Produk dengan slug `paket-serbu-10-pcs`, berisi 10 pcs pempek campur

**Paket Mini**: Produk dengan slug `paket-mini-5-pcs`, berisi 5 pcs pempek campur

**GoFood**: Platform food delivery online dengan URL `https://gofood.link/a/Tpgw85y`

**Mobile Viewport**: Layar dengan lebar 360px hingga 767px

**Tablet Viewport**: Layar dengan lebar 768px hingga 1023px

**Desktop Viewport**: Layar dengan lebar 1024px ke atas

**Reduced Motion**: Preferensi aksesibilitas user yang mengurangi atau menonaktifkan animasi

**Lightbox**: Modal full-screen untuk menampilkan foto galeri dalam ukuran besar dengan navigasi

**Grid Responsif**: Layout grid yang menyesuaikan jumlah kolom berdasarkan ukuran layar

## Requirements

### Requirement 1: Product Image Asset Correction

**User Story:**  
Sebagai pengelola website, saya ingin foto produk Paket Serbu dan Paket Mini menggunakan aset yang benar agar pelanggan melihat representasi visual yang akurat dari produk yang akan mereka pesan.

#### Acceptance Criteria

1.1 WHEN the system renders Paket Serbu product data THEN THE Website SHALL use image path `/images/assets/PEMPEK/paket-serbu.webp`

1.2 WHEN the system renders Paket Mini product data THEN THE Website SHALL use image path `/images/assets/PEMPEK/paket-mini.webp`

1.3 THE Website SHALL update the image property in `data/products.ts` for product with slug `paket-serbu-10-pcs` to use `paket-serbu.webp`

1.4 THE Website SHALL update the image property in `data/products.ts` for product with slug `paket-mini-5-pcs` to use `paket-mini.webp`

1.5 WHEN the corrected images are displayed in FeaturedBento THEN THE Website SHALL maintain consistent image quality without distortion or unintended cropping

1.6 WHEN the corrected images are displayed in product catalog THEN THE Website SHALL maintain consistent image quality without distortion or unintended cropping

1.7 WHEN the corrected images are displayed in product detail pages THEN THE Website SHALL maintain consistent image quality without distortion or unintended cropping

### Requirement 2: Featured Product Visual Scale Adjustment

**User Story:**  
Sebagai pengunjung website, saya ingin foto Paket Serbu dalam section Produk Unggulan memiliki skala visual yang sebanding dengan Kapal Selam Jumbo agar komposisi visual terlihat seimbang dan konsisten.

#### Acceptance Criteria

2.1 WHEN both Paket Serbu and Kapal Selam Jumbo are displayed in FeaturedBento THEN THE Website SHALL render both product images with comparable visual scale

2.2 THE Website SHALL adjust image wrapper size, object-fit, or object-position properties without changing card dimensions

2.3 WHEN adjusting image scale THEN THE Website SHALL NOT introduce unintended image cropping

2.4 WHEN adjusting image scale THEN THE Website SHALL maintain image quality and aspect ratio

2.5 WHEN displayed on mobile viewport THEN THE Website SHALL maintain balanced visual scale for both products

2.6 WHEN displayed on desktop viewport THEN THE Website SHALL maintain balanced visual scale for both products

### Requirement 3: Hero Decorative Ornament Relocation

**User Story:**  
Sebagai pengelola website, saya ingin ornamen dekoratif (cuko, cabe, timun) dipindahkan dari Hero ke section lain agar area hero lebih bersih dan fokus pada foto utama, sementara ornamen tetap memberikan aksen visual di area yang sesuai.

#### Acceptance Criteria

3.1 WHEN the Hero Section is rendered THEN THE Website SHALL NOT display cuko, cabe, or timun decorative images

3.2 WHEN the Hero Section is rendered THEN THE Website SHALL continue to display the main hero product photo

3.3 THE Website SHALL remove ornament rendering logic from `components/home/Hero.tsx`

3.4 THE Website SHALL create a reusable decorative component for ornaments with configurable positioning

3.5 WHEN ornaments are displayed in Featured Products section THEN THE Website SHALL render them with floating animation

3.6 WHEN ornaments are displayed in any section THEN THE Website SHALL position them without covering text, product photos, prices, buttons, or interactive elements

3.7 WHEN ornaments are displayed on mobile viewport THEN THE Website SHALL reduce size or quantity to prevent layout congestion

3.8 WHEN ornaments are displayed THEN THE Website SHALL use consistent animation duration, easing, and amplitude across all locations

3.9 WHEN user has prefers-reduced-motion enabled THEN THE Website SHALL disable or reduce ornament animations

3.10 THE Website SHALL remove `heroDecorations` configuration from `data/site.ts` only after all references are migrated

### Requirement 4: Gallery Preview Expansion

**User Story:**  
Sebagai pengunjung website, saya ingin melihat 8 foto galeri di beranda (bukan 6) agar saya bisa mendapat preview yang lebih lengkap tentang produk dan suasana kedai sebelum mengunjungi halaman galeri penuh.

#### Acceptance Criteria

4.1 WHEN the homepage gallery preview is rendered THEN THE Website SHALL display exactly 8 gallery photos

4.2 THE Website SHALL update `GalleryPreview.tsx` to remove the slice limit from 6 to display all 8 items

4.3 WHEN gallery preview is displayed THEN THE Website SHALL use all items from `galleryItems` array in `data/gallery.ts`

4.4 WHEN gallery preview is displayed on mobile viewport THEN THE Website SHALL render 2 columns

4.5 WHEN gallery preview is displayed on tablet viewport THEN THE Website SHALL render 3 columns

4.6 WHEN gallery preview is displayed on desktop viewport THEN THE Website SHALL render 4 columns

4.7 WHEN user clicks a gallery photo THEN THE Website SHALL open lightbox with correct photo and navigation

4.8 WHEN gallery grid is rendered with 8 photos THEN THE Website SHALL maintain balanced composition without layout overflow

### Requirement 5: Mobile Hero Image Crop Fix

**User Story:**  
Sebagai pengguna mobile, saya ingin bagian atas foto hero terlihat utuh tanpa terpotong agar saya dapat melihat seluruh presentasi visual produk dengan jelas.

#### Acceptance Criteria

5.1 WHEN the Hero Section is viewed on 360px viewport THEN THE Website SHALL display the hero image without cropping the top portion

5.2 WHEN the Hero Section is viewed on 390px viewport THEN THE Website SHALL display the hero image without cropping the top portion

5.3 WHEN the Hero Section is viewed on 430px viewport THEN THE Website SHALL display the hero image without cropping the top portion

5.4 WHEN adjusting mobile hero image THEN THE Website SHALL maintain desktop display behavior

5.5 WHEN adjusting mobile hero image THEN THE Website SHALL prevent horizontal scroll

5.6 WHEN adjusting mobile hero image THEN THE Website SHALL ensure CTA buttons and text remain readable and not overlapping with the image

5.7 THE Website SHALL adjust object-position, container aspect ratio, or section height to fix mobile crop without making hero section excessively tall

### Requirement 6: About Page Closing CTA Addition

**User Story:**  
Sebagai pengunjung halaman Tentang Kami, saya ingin melihat CTA pemesanan setelah membaca narasi penutup agar saya bisa langsung memesan setelah mengetahui cerita Pempek Kevin.

#### Acceptance Criteria

6.1 WHEN the About page closing section is rendered THEN THE Website SHALL display the existing closing narrative with title "Terima Kasih Telah Menjadi Bagian dari Cerita Kami"

6.2 WHEN the About page closing section is rendered THEN THE Website SHALL preserve the existing narrative text without modification

6.3 WHEN the About page closing section is rendered THEN THE Website SHALL display a CTA card after the closing narrative

6.4 WHEN the closing CTA card is rendered THEN THE Website SHALL display title "Pesan Sekarang, Lebih Mudah!"

6.5 WHEN the closing CTA card is rendered THEN THE Website SHALL display description "Tanya menu, harga, atau langsung pesan lewat WhatsApp — untuk pengiriman luar daerah, silakan hubungi kami terlebih dahulu."

6.6 WHEN the closing CTA card is rendered THEN THE Website SHALL provide WhatsApp order button

6.7 WHEN the closing CTA card is rendered THEN THE Website SHALL provide GoFood order button

6.8 THE Website SHALL use consistent visual styling between homepage CTA and About page closing CTA

6.9 THE Website SHALL place the CTA card after the narrative paragraph, not within it

### Requirement 7: GoFood Integration Across Ordering Touchpoints

**User Story:**  
Sebagai pelanggan, saya ingin bisa mengakses link GoFood dari berbagai lokasi di website (navbar, footer, CTA) agar saya memiliki opsi pemesanan yang fleksibel sesuai preferensi saya.

#### Acceptance Criteria

7.1 THE Website SHALL store GoFood URL `https://gofood.link/a/Tpgw85y` in centralized configuration at `data/site.ts`

7.2 WHEN the Desktop Navbar is rendered THEN THE Website SHALL display GoFood ordering option alongside WhatsApp CTA

7.3 WHEN the Mobile Navbar is rendered THEN THE Website SHALL display GoFood ordering option that is easily discoverable

7.4 WHEN the Footer is rendered THEN THE Website SHALL display GoFood link in ordering channels section

7.5 WHEN the Homepage CTA card is rendered THEN THE Website SHALL provide both WhatsApp and GoFood order buttons

7.6 WHEN the About page closing CTA card is rendered THEN THE Website SHALL provide both WhatsApp and GoFood order buttons

7.7 WHEN GoFood link is clicked from any location THEN THE Website SHALL open `https://gofood.link/a/Tpgw85y` in new tab

7.8 WHEN GoFood link opens in new tab THEN THE Website SHALL include `rel="noopener noreferrer"` attribute

7.9 WHERE GoFood logo asset exists at `public/images/assets/Vector-CTA/logo-gofood-baru.webp` THEN THE Website SHALL use official GoFood logo for visual identity

7.10 WHERE GoFood logo is used THEN THE Website SHALL provide accessible alt text or aria-label

7.11 WHEN GoFood and WhatsApp options are displayed together THEN THE Website SHALL maintain balanced visual hierarchy

7.12 WHEN GoFood option is displayed on mobile THEN THE Website SHALL provide adequate tap target size

### Requirement 8: Gallery Page Caption Update

**User Story:**  
Sebagai pengunjung halaman Galeri, saya ingin melihat caption yang lebih akurat "Foto Produk & Suasana Kedai" yang menggambarkan konten galeri dengan lebih tepat.

#### Acceptance Criteria

8.1 WHEN the Gallery page is rendered THEN THE Website SHALL display page title "Foto Produk & Suasana Kedai"

8.2 THE Website SHALL update the page title in `app/galeri/page.tsx` from "Foto produk & proses produksi"

8.3 WHEN the Gallery page title is updated THEN THE Website SHALL preserve other page content and description

### Requirement 9: Footer Layout Enhancement

**User Story:**  
Sebagai pengunjung website, saya ingin footer yang lebih rapi dan terstruktur dengan panel navigasi yang jelas agar saya bisa dengan mudah menemukan informasi kontak, navigasi, dan kanal pemesanan.

#### Acceptance Criteria

9.1 THE Website SHALL restructure Footer layout into organized card/panel sections

9.2 WHEN the Footer is rendered THEN THE Website SHALL display Brand identity section with logo, description, and tagline

9.3 WHEN the Footer is rendered THEN THE Website SHALL display Navigation section with organized page links in card/panel format

9.4 WHEN the Footer is rendered THEN THE Website SHALL display Contact & Operating Hours section with address, opening hours, and WhatsApp number

9.5 WHEN the Footer is rendered THEN THE Website SHALL display Order Online section with WhatsApp and GoFood buttons

9.6 WHEN the Footer is rendered THEN THE Website SHALL display Social Media section with Instagram and TikTok links

9.7 WHEN the Footer is rendered THEN THE Website SHALL display copyright notice

9.8 THE Website SHALL maintain Pempek Kevin brand colors and text contrast in Footer

9.9 WHEN the Footer is rendered on mobile THEN THE Website SHALL arrange content in logical reading order

9.10 WHEN the Footer is rendered on mobile THEN THE Website SHALL provide adequate tap target size for all links

9.11 WHEN the Footer is rendered on tablet THEN THE Website SHALL adapt grid layout for medium screen size

9.12 WHEN the Footer is rendered on desktop THEN THE Website SHALL display balanced multi-column grid layout

9.13 THE Website SHALL preserve all existing navigation links without removal

9.14 THE Website SHALL preserve address and operating hours information

### Requirement 10: Cross-Viewport Responsive Quality Assurance

**User Story:**  
Sebagai pengguna dari berbagai device, saya ingin website berfungsi dengan baik dan terlihat rapi pada semua ukuran layar yang umum digunakan.

#### Acceptance Criteria

10.1 WHEN the Website is viewed on 360px viewport THEN THE Website SHALL display all content without horizontal overflow

10.2 WHEN the Website is viewed on 390px viewport THEN THE Website SHALL display all content without horizontal overflow

10.3 WHEN the Website is viewed on 430px viewport THEN THE Website SHALL display all content without horizontal overflow

10.4 WHEN the Website is viewed on 768px viewport THEN THE Website SHALL display all content without horizontal overflow

10.5 WHEN the Website is viewed on 1024px viewport THEN THE Website SHALL display all content without horizontal overflow

10.6 WHEN the Website is viewed on 1280px viewport THEN THE Website SHALL display all content without horizontal overflow

10.7 WHEN any image is rendered THEN THE Website SHALL use valid image path that returns 200 status

10.8 WHEN GoFood link is clicked from Navbar THEN THE Website SHALL successfully open GoFood URL

10.9 WHEN GoFood link is clicked from Footer THEN THE Website SHALL successfully open GoFood URL

10.10 WHEN GoFood link is clicked from Homepage CTA THEN THE Website SHALL successfully open GoFood URL

10.11 WHEN GoFood link is clicked from About page CTA THEN THE Website SHALL successfully open GoFood URL

10.12 WHEN WhatsApp link is clicked from any location THEN THE Website SHALL successfully open WhatsApp conversation

10.13 WHEN gallery photo is clicked THEN THE Website SHALL open lightbox with correct photo

10.14 WHEN lightbox navigation is used THEN THE Website SHALL navigate between all 8 gallery photos correctly

10.15 WHEN ornament animations are displayed THEN THE Website SHALL use consistent animation across all pages

10.16 WHEN user has prefers-reduced-motion enabled THEN THE Website SHALL respect the preference across all animated elements

### Requirement 11: Code Quality and Build Integrity

**User Story:**  
Sebagai developer, saya ingin kode tetap memenuhi standar linting dan berhasil di-build tanpa error agar deployment berjalan lancar dan maintainability terjaga.

#### Acceptance Criteria

11.1 WHEN `npm run lint` is executed THEN THE Website SHALL complete without errors

11.2 WHEN `npm run build` is executed THEN THE Website SHALL complete successfully

11.3 THE Website SHALL NOT modify product prices outside revision scope

11.4 THE Website SHALL NOT modify product names outside revision scope

11.5 THE Website SHALL NOT modify product slugs outside revision scope

11.6 THE Website SHALL NOT modify product categories outside revision scope

11.7 THE Website SHALL NOT modify route configuration outside revision scope

11.8 THE Website SHALL NOT modify SEO metadata outside revision scope

11.9 THE Website SHALL NOT remove existing components before verifying all imports and usage

11.10 THE Website SHALL maintain existing design patterns and color palette
