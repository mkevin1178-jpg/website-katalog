# Materi Presentasi — Proyek Multimedia
## Website Katalog Digital UMKM Pempek Kevin
### Metode: Multimedia Development Life Cycle (MDLC)

---

## SLIDE 1 — Judul

> **Pengembangan Website Katalog Digital**
> **UMKM Pempek Kevin — Bogor**
>
> Mata Kuliah: Proyek Multimedia
> Metode: Multimedia Development Life Cycle (MDLC)

---

## SLIDE 2 — Latar Belakang

### Profil UMKM
- **Nama usaha:** Pempek Kevin
- **Pemilik:** Bu Tata
- **Berdiri:** 12 Februari 2009
- **Lokasi:** Taman Yasmin Sektor 7, Jl. Bambu Apus Raya No. 40, Bogor
- **Produk:** Pempek homemade berbahan ikan tenggiri pilihan
- **Jangkauan:** Jabodetabek hingga Australia, Oman, Qatar
- **Media sosial aktif:** Instagram `@kedaipempekevin_` · TikTok `@kedaipempekkevin_`

### Permasalahan
- Belum memiliki katalog digital yang terstruktur
- Pemesanan sepenuhnya manual via chat WhatsApp
- Sulit menjangkau pelanggan baru secara organik di internet
- Tidak ada halaman yang bisa dibagikan saat promosi di sosial media

---

## SLIDE 3 — Tujuan Project

1. Membuat website katalog produk yang dapat diakses kapan saja
2. Mempermudah pemesanan melalui integrasi WhatsApp langsung dari website
3. Meningkatkan visibilitas usaha di mesin pencari Google (SEO)
4. Memperkuat identitas digital UMKM sebagai pendukung digital marketing
5. Mendokumentasikan cerita dan perjalanan usaha secara profesional

---

## SLIDE 4 — Metode Pengembangan: MDLC

### Mengapa MDLC?

Website ini bukan sekadar aplikasi — melainkan sebuah **produk multimedia** yang menggabungkan:
- 📸 Gambar (foto produk, logo, dekorasi visual)
- 🎬 Video (video profil di halaman Tentang)
- 🔤 Teks (narasi brand, deskripsi produk, copywriting)
- 🎨 Animasi (transisi halaman, Framer Motion)
- 🖱️ Interaksi (filter produk, search, klik WA)

**MDLC (Multimedia Development Life Cycle)** adalah metodologi yang dirancang khusus untuk proyek multimedia, berbeda dari Waterfall yang digunakan untuk software umum.

### 6 Tahap MDLC

```
┌─────────────┐     ┌─────────────┐     ┌───────────────────┐
│  1. CONCEPT │ ──► │  2. DESIGN  │ ──► │ 3. MATERIAL       │
│             │     │             │     │    COLLECTING     │
└─────────────┘     └─────────────┘     └───────────────────┘
                                                  │
┌──────────────┐    ┌─────────────┐     ┌─────────▼──────────┐
│6. DISTRIBUT- │ ◄── │  5. TESTING │ ◄── │   4. ASSEMBLY      │
│   ION        │     │             │     │                    │
└──────────────┘     └─────────────┘     └────────────────────┘

                  ↑ Siklus bersifat ITERATIF ↑
```

---

## SLIDE 5 — Tahap 1: Concept

Menentukan tujuan, target pengguna, dan jenis konten multimedia yang dibutuhkan.

| Elemen | Keputusan |
|--------|-----------|
| **Tujuan** | Katalog digital + pemesanan WhatsApp |
| **Target pengguna** | Masyarakat umum, pecinta kuliner Palembang, pelanggan Bogor & sekitarnya |
| **Jenis produk** | Website informasi + katalog interaktif |
| **Platform** | Web (mobile-first, responsive) |
| **Tone komunikasi** | Hangat, autentik, khas UMKM keluarga |
| **Tagline** | *"Lemak nian oy"* |

**Bukti di kodebase:**
- Seluruh konsep konten terpusat di `data/site.ts` — satu file yang menjadi sumber tunggal untuk semua teks, tagline, narasi brand, dan konfigurasi
- Narasi Bu Tata, tagline, deskripsi hero semuanya sudah dikonsep dan ditulis sebelum implementasi

---

## SLIDE 6 — Tahap 2: Design

Merancang arsitektur informasi, struktur halaman, dan sistem visual.

### Arsitektur Informasi — 6 Halaman

```
Beranda (/)
├── Hero + CTA WhatsApp
├── Produk Unggulan (Bento Grid)
├── Showcase 4 Kategori
├── Banner CTA Pesan Sekarang
├── Preview Tentang Kami
└── Preview Galeri

Katalog Produk (/produk)         → Filter + Search
Detail Produk (/produk/[slug])   → 14 halaman
Tentang Kami (/tentang)          → Timeline + Video
Galeri (/galeri)                 → Grid 8 foto
Lokasi (/lokasi)                 → Peta + Jam Buka
```

### Sistem Desain Visual
- **Tipografi:** 3 Google Fonts
  - `Nunito` → body text (ramah, mudah dibaca)
  - `Quicksand` → display/heading (modern, bersih)
  - `Caveat` → aksen tulisan tangan (kesan homemade)
- **Warna:** `brand-red` (merah), `brand-cream` (krem), `brand-ink` (hitam)
- **Komponen UI reusable:** Badge, Button, Container, PageHeader, SectionTitle, FadeIn, SearchInput, dan lainnya (di `components/ui/`)

---

## SLIDE 7 — Tahap 3: Material Collecting

Mengumpulkan dan mengolah seluruh aset multimedia yang dibutuhkan.

### Status Pengumpulan Aset

| Aset | Keterangan | Status |
|------|-----------|--------|
| Foto 14 produk | WebP teroptimasi, folder `/public/images/assets/PEMPEK/` | ✅ Selesai |
| Logo horizontal | `Logo_Horizontal.webp` | ✅ Selesai |
| Logo SVG | `logo.svg` untuk favicon | ✅ Selesai |
| Foto hero | Aneka pempek dengan cuko & timun | ✅ Selesai |
| Foto story/profil | `20250903_111800.webp` | ✅ Selesai |
| Dekorasi visual | Cuko, cabe, timun (WebP) | ✅ Selesai |
| Ilustrasi SVG CTA | `cta-kiri.svg`, `cta-kanan.svg` | ✅ Selesai |
| OG Image | PNG 1200×630 untuk preview link sosmed | ✅ Selesai |
| Video profil | YouTube ID `sks_N6RW2zM` sudah terpasang dan dikonfirmasi | ✅ Selesai |
| **8 foto galeri** | Slot sudah disiapkan, foto masih dalam tahap pengembangan | ⏳ Pengembangan |

### Pengolahan Aset
- Semua foto diolah ke format **WebP** menggunakan script otomatis: `npm run convert:images`
- Next.js Image Optimization otomatis menyajikan format **AVIF atau WebP** sesuai kemampuan browser pengguna
- Cache gambar di-set **30 hari** untuk performa optimal

---

## SLIDE 8 — Tahap 4: Assembly

Merakit semua aset dan elemen desain menjadi produk jadi.

### Stack Teknologi

| Komponen | Teknologi | Alasan |
|----------|-----------|--------|
| Framework | **Next.js 14** (App Router) | SSG, SSR, routing otomatis |
| Library UI | **React 18** + TypeScript | Komponen reusable, type-safe |
| Styling | **Tailwind CSS** | Cepat, konsisten, responsive |
| Animasi | **Framer Motion** | Animasi halus dan interaktif |
| Font | **Google Fonts** (Nunito, Quicksand, Caveat) | Branding visual konsisten |
| Optimasi gambar | **next/image** + sharp | Auto-compress, WebP/AVIF |
| Deployment | **Vercel** | CI/CD otomatis, free tier |

### Metode Rendering Halaman

| Halaman | Metode | Alasan |
|---------|--------|--------|
| Beranda, Galeri, Tentang, Lokasi | **SSG** (Static) | Data tidak berubah → load sangat cepat |
| Halaman Produk `/produk` | **SSR** (Server-side) | Filter `?kategori=` harus ter-render di HTML → SEO |
| Detail Produk `/produk/[slug]` | **SSG + generateStaticParams** | 14 halaman di-pre-build → cepat & terindeks Google |
| Navbar | **CSR** (Client-side) | Butuh interaktivitas: search toggle, mobile menu |

### Fitur yang Sudah Dirakit

**Katalog Produk**
- 14 produk dalam 4 kategori: Pempek Signature, Paket Pempek, Kuliner Khas Palembang, Frozen Food
- Filter kategori via tab + search teks real-time
- Setiap produk punya halaman detail sendiri dengan foto, harga, deskripsi, dan produk serupa

**Integrasi WhatsApp**
- Tombol pesan di **5 titik**: Navbar, Footer, Float Button, detail produk, halaman Tentang
- Pesan **pre-fill otomatis**: *"Halo Pempek Kevin, saya mau pesan [nama produk]"*
- Konfigurasi nomor fleksibel via environment variable

**Konten Halaman**
- Halaman Tentang: timeline 4 milestone (2009, 2013, 2018, Sekarang), nilai bisnis, pencapaian internasional, video profil
- Halaman Lokasi: Google Maps embed, jam operasional, tombol navigasi
- Galeri: 8 slot siap diisi foto, saat ini masih dalam tahap pengembangan

---

## SLIDE 9 — Tahap 4: Assembly — Digital Marketing

Strategi digital marketing sudah diimplementasikan langsung di dalam kode.

### A. WhatsApp Marketing
- Pesan order langsung dari website tanpa perlu copy-paste nama produk
- Tombol WhatsApp konsisten di seluruh halaman

### B. Search Engine Optimization (SEO)
- **Meta title & description** unik untuk setiap halaman
- **Open Graph tags** → pratinjau cantik saat link dibagikan di WhatsApp, Instagram, TikTok
- **Twitter Card** → support share di berbagai platform
- **11 kata kunci** strategis: "pempek bogor", "pempek ikan tenggiri", "pempek palembang", "kapal selam pempek", dll.
- **Canonical URL** per halaman → menghindari duplicate content di Google
- **Sitemap.xml otomatis** → semua URL terindeks Google secara sistematis
- **robots.txt** → instruksi crawler yang benar

### C. Schema.org JSON-LD (Structured Data)
Google membaca website ini sebagai **bisnis nyata**, bukan sekadar halaman web:

```
Restaurant (Root Layout)
├── Nama, deskripsi, URL
├── Alamat lengkap (Taman Yasmin, Bogor)
├── Jam operasional (Selasa–Minggu 13.30–19.30)
├── Nomor telepon WhatsApp
├── Area served: Bogor, Jabodetabek, Australia, Oman, Qatar
└── Link Instagram & TikTok resmi

Product (Setiap halaman detail produk)
├── Nama + harga + mata uang IDR
├── Ketersediaan: InStock
└── Brand: Pempek Kevin
```

### D. Social Media Integration
- Link Instagram & TikTok di footer
- OG Image 1200×630 untuk pratinjau link yang menarik
- URL website bisa langsung dibagikan ke story Instagram/TikTok

---

## SLIDE 10 — Tahap 5: Testing

Memastikan semua fungsi berjalan benar di berbagai kondisi.

### Yang Sudah Diuji
- ✅ Responsive design di mobile, tablet, desktop
- ✅ Touch target minimal 44px untuk aksesibilitas mobile
- ✅ Keyboard navigation (aria-label, aria-current, aria-expanded)
- ✅ ESLint — tidak ada error sintaks
- ✅ Build produksi berhasil (`next build`)
- ✅ Halaman 404 kustom (`not-found.tsx`)
- ✅ Fallback nomor WhatsApp jika env tidak tersedia
- ✅ Deploy live di Vercel tanpa error

### Yang Perlu Dilakukan
- ⏳ Google PageSpeed Insights — cek skor performa
- ⏳ Test di berbagai browser (Chrome, Safari, Firefox)
- ⏳ Verifikasi semua link WhatsApp mengarah ke nomor yang benar
- ⏳ Cek tampilan Open Graph (paste URL ke WhatsApp/Telegram)

---

## SLIDE 11 — Tahap 6: Distribution

Mendistribusikan produk multimedia ke pengguna akhir mencakup dua hal: **channel hosting** (di mana website tinggal) dan **channel penyebaran** (bagaimana orang menemukannya).

### Status Hosting Saat Ini
- 🌐 **URL sementara:** `https://website-katalog-2.vercel.app`
- ⚡ **Platform:** Vercel free tier (auto-deploy dari Git, CDN global, SSL otomatis)
- 🗺️ **Sitemap:** `/sitemap.xml` sudah tersedia
- 🤖 **Robots.txt:** sudah dikonfigurasi untuk crawler

> Domain `vercel.app` bersifat sementara dan kurang profesional untuk UMKM. Langkah selanjutnya adalah mencari dan mengoptimasi channel hosting dengan domain kustom.

### Perbandingan Opsi Hosting

| Platform | Biaya | Kelebihan | Kekurangan |
|----------|-------|-----------|------------|
| **Vercel** (sudah dipakai) | Gratis | Auto-deploy, CDN global, SSL otomatis, optimal untuk Next.js | Domain masih `vercel.app` tanpa domain kustom |
| **Shared Hosting** (Niagahoster, Rumahweb) | Rp 20–50rb/bln | Domain `.id`/`.com` sering sudah termasuk | Konfigurasi manual, performa lebih rendah |
| **VPS** | Rp 50–200rb/bln | Kontrol penuh atas server | Terlalu kompleks untuk kebutuhan UMKM ini |

**Rekomendasi:** Tetap gunakan **Vercel** (gratis, performa terbaik untuk Next.js) ditambah **domain kustom** (Rp 150–300rb/tahun). Domain dihubungkan ke Vercel melalui pengaturan DNS — prosesnya hanya beberapa menit.

### Langkah Optimasi Channel Hosting

| Langkah | Keterangan |
|---------|------------|
| **1. Pilih & daftarkan domain** | `pempekkevin.com` atau `kedaipempekkevin.id` — mudah diingat dan terlihat profesional |
| **2. Hubungkan domain ke Vercel** | Tambahkan domain di dashboard Vercel, lalu arahkan DNS ke Vercel nameserver |
| **3. SSL/HTTPS otomatis** | Vercel menerbitkan sertifikat SSL otomatis setelah domain terhubung |
| **4. Update `metadataBase`** | Ganti URL di `data/site.ts` dari `vercel.app` ke domain resmi agar SEO & Open Graph akurat |
| **5. Submit ke Google Search Console** | Daftarkan domain final agar seluruh halaman terindeks Google |

### Channel Penyebaran ke Pengguna
Setelah domain kustom aktif:
- Taruh link di **bio Instagram** (`@kedaipempekevin_`) dan **TikTok** (`@kedaipempekkevin_`)
- Bagikan ke **WhatsApp group** pelanggan Pempek Kevin
- Gunakan **OG Image** (sudah disiapkan 1200×630) sebagai thumbnail saat promosi di sosmed

---

## SLIDE 12 — Progress Keseluruhan

| Fitur | Status |
|-------|--------|
| Desain arsitektur & komponen UI | ✅ Selesai |
| Halaman Beranda | ✅ Selesai |
| Katalog Produk (14 item, 4 kategori) | ✅ Selesai |
| Filter kategori + search | ✅ Selesai |
| Halaman detail produk (14 halaman) | ✅ Selesai |
| Halaman Tentang Kami | ✅ Selesai |
| Halaman Lokasi + Google Maps | ✅ Selesai |
| Integrasi WhatsApp (5 titik) | ✅ Selesai |
| SEO lengkap (meta, OG, Twitter Card) | ✅ Selesai |
| Schema.org JSON-LD | ✅ Selesai |
| Sitemap & robots.txt | ✅ Selesai |
| Responsive & aksesibilitas | ✅ Selesai |
| Deployment ke Vercel (live) | ✅ Selesai |
| Video profil | ✅ Selesai (YouTube ID terkonfirmasi) |
| **Foto galeri (8 item)** | ⏳ Masih dalam tahap pengembangan |
| **Domain kustom & optimasi hosting** | ⏳ Dalam evaluasi |
| **Google Search Console** | ⏳ Menunggu domain final |

---

## SLIDE 13 — Rencana Ke Depan (Iterasi MDLC)

Karena MDLC bersifat iteratif, beberapa tahap masih berjalan paralel menuju peluncuran resmi.

**Kembali ke Tahap 3 (Material Collecting):**
- Pengembangan dan pengambilan 8 foto untuk halaman Galeri
- Konfirmasi kode pos alamat dengan klien

**Lanjut ke Tahap 5 (Testing):**
- Uji tampilan di berbagai perangkat dan browser (Chrome, Safari, Firefox)
- Pantau skor performa via Google PageSpeed Insights
- Verifikasi semua link WhatsApp dan tombol navigasi berfungsi dengan benar

**Fokus Utama — Tahap 6 (Distribution): Optimasi Channel Hosting**

Website belum bisa disebut "diluncurkan" selama masih menggunakan domain `vercel.app` yang bersifat sementara. Rencana langkah-langkahnya:

```
[Sekarang]              [Berikutnya]             [Tujuan Akhir]
vercel.app      →    Daftar domain kustom   →   pempekkevin.com
(sementara)          Hubungkan ke Vercel         atau .id
                     Update metadataBase          SSL aktif
                     Submit Search Console        Siap diluncurkan
```

1. **Evaluasi & pilih domain** — `pempekkevin.com` atau `kedaipempekkevin.id`
2. **Daftarkan domain** di registrar (Niagahoster, Rumahweb, Domainesia)
3. **Hubungkan domain ke Vercel** melalui pengaturan DNS
4. **Update konfigurasi** — ganti URL di `data/site.ts` ke domain resmi
5. **Aktifkan Google Search Console** — submit sitemap domain final
6. **Distribusi ke audiens** — bio Instagram, TikTok, WhatsApp group pelanggan

---

## SLIDE 14 — Kesimpulan

**Metode MDLC dipilih karena:**
1. Website ini adalah **produk multimedia** — bukan hanya software
2. Ada fase **Material Collecting** yang eksplisit untuk pengumpulan foto, video, dan aset visual
3. MDLC mengakui bahwa aset multimedia sering belum lengkap saat development dimulai → solusi dengan **siklus iteratif**
4. Setiap fitur dibangun untuk mendukung dua tujuan utama: **pengalaman pengguna** dan **digital marketing**

**Capaian utama:**
> Website katalog Pempek Kevin sudah live dengan 14 produk terindeks, integrasi WhatsApp di seluruh halaman, SEO lengkap, dan Schema.org agar Google mengenali usaha ini sebagai bisnis lokal yang nyata.

---

## CATATAN TEKNIS (Referensi Jika Ditanya)

### Q: Kenapa pakai Next.js, bukan WordPress atau Wix?
> Next.js menghasilkan halaman statis yang lebih cepat, SEO lebih kuat karena HTML ter-render di server sebelum sampai ke browser, dan integrasi WhatsApp bisa dikustomisasi penuh. WordPress/Wix cocok jika klien butuh dashboard admin untuk update mandiri.

### Q: Bagaimana cara update produk atau harga?
> Edit file `data/products.ts`, lalu push ke Git. Vercel otomatis rebuild dan deploy dalam hitungan menit. Ke depan bisa ditambahkan CMS headless jika klien ingin update mandiri tanpa sentuh kode.

### Q: Apakah website sudah bisa ditemukan di Google?
> Sitemap sudah tersedia dan robots.txt sudah mengizinkan crawler. Indexing Google butuh 1–4 minggu sejak pertama kali di-submit ke Google Search Console. Schema.org JSON-LD membantu Google memahami konteks bisnis ini lebih cepat.

### Q: Apa bedanya SSG dan SSR di halaman produk?
> Halaman `/produk` pakai SSR agar filter kategori (`?kategori=frozen`) sudah ada di HTML yang dikirim server — Google bisa membaca semua produk filtered tanpa harus jalankan JavaScript. Halaman detail produk pakai SSG karena datanya statis — 14 halaman di-pre-build saat deploy.

---

*Dibuat untuk Mata Kuliah Proyek Multimedia*
*Stack: Next.js 14 · React 18 · TypeScript · Tailwind CSS · Framer Motion · Vercel*
