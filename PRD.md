# PRD — Personal Portfolio Website

**Product Requirements Document**

| Atribut | Keterangan |
|---|---|
| **Nama Produk** | Personal Portfolio Website (Web Developer / Full-stack) |
| **Versi Dokumen** | 1.0 |
| **Tanggal** | 19 Juni 2026 |
| **Author** | [Nama Anda] |
| **Status** | Draft — Ready for Development |
| **Tech Stack** | HTML5 + CSS3 + Vanilla JavaScript + Tailwind CSS |

---

## 1. Ringkasan (Overview)

Dokumen ini mendefinisikan kebutuhan untuk membangun sebuah **website portofolio pribadi** yang merepresentasikan profil seorang **Web Developer / Full-stack Developer**. Website bersifat *single-page* (one-page scroll) dengan navigasi antar-section yang mulus, dibangun menggunakan teknologi web standar (HTML, CSS, JavaScript) dengan Tailwind CSS sebagai utility-first framework.

Website ini berfungsi sebagai "etalase digital" yang menampilkan kemampuan teknis, proyek, dan pengalaman, sekaligus menjadi *channel* utama untuk dihubungi oleh rekruter maupun calon klien. Detail visual dan motion design dijelaskan terpisah pada dokumen `design.md`.

---

## 2. Tujuan & Sasaran (Goals & Objectives)

**Tujuan utama:**
1. Membangun *personal branding* yang kuat dan profesional sebagai web developer.
2. Menampilkan proyek dan keahlian secara terstruktur dan menarik secara visual.
3. Menyediakan jalur kontak yang jelas untuk peluang kerja/kolaborasi.

**Sasaran terukur (success metrics):**
- Lighthouse Performance Score ≥ 90 (mobile & desktop).
- Lighthouse Accessibility Score ≥ 90.
- Waktu muat (LCP) < 2.5 detik pada koneksi 4G.
- Fully responsive di rentang layar 320px – 1920px.
- Bounce rate rendah berkat motion & interaksi yang engaging (kualitatif).

---

## 3. Target Pengguna (Audience)

| Persona | Kebutuhan | Implikasi Desain |
|---|---|---|
| **Rekruter / HRD** | Cepat menilai skill, pengalaman, & cara menghubungi | Section Skills, Experience, dan Contact harus mudah dijangkau; tersedia tombol unduh CV |
| **Tech Lead / Sesama Developer** | Menilai kualitas kode & proyek nyata | Section Projects menonjolkan tech stack per proyek + link GitHub/live demo |
| **Calon Klien** | Menilai portofolio & kredibilitas | Visual profesional, showcase proyek, jalur kontak cepat |

---

## 4. Lingkup (Scope)

**Termasuk dalam lingkup (In Scope):**
- Website *one-page* statis dengan section: Hero, About + Skills, Projects, Experience/Timeline, Contact.
- Navigasi sticky, smooth scroll, dan animasi/motion design.
- Desain responsif (mobile-first).
- Form kontak terhubung ke layanan pihak ketiga (tanpa backend sendiri).
- Optimasi SEO dasar dan performa.

**Di luar lingkup (Out of Scope) — untuk versi ini:**
- Backend / database / autentikasi.
- Sistem blog dinamis berbasis CMS (bisa jadi roadmap berikutnya).
- Dashboard admin.
- Multi-bahasa (i18n) — konten default Bahasa Inggris.

---

## 5. Struktur Halaman & Sitemap

Website adalah *single-page application* sederhana (tanpa framework SPA), dengan anchor navigation:

```
/index.html
 ├── #home        → Hero Section
 ├── #about       → About + Skills
 ├── #projects    → Projects / Portfolio Gallery
 ├── #experience  → Experience / Timeline
 └── #contact     → Contact + Social Links
```

Komponen global yang hadir di semua section: **Navbar** (sticky), **Footer**, **Back-to-top button**, **Custom cursor / scroll progress indicator** (lihat `design.md`).

---

## 6. Kebutuhan Fungsional (Functional Requirements)

### 6.1 Global / Komponen Bersama

| ID | Kebutuhan | Prioritas |
|---|---|---|
| FR-G01 | Navbar sticky dengan link ke setiap section + indikator section aktif (scroll spy) | Must |
| FR-G02 | Smooth scrolling saat klik link navigasi | Must |
| FR-G03 | Menu hamburger responsif untuk layar mobile | Must |
| FR-G04 | Tombol "Back to Top" muncul setelah scroll melewati hero | Should |
| FR-G05 | Scroll progress bar di bagian atas halaman | Should |
| FR-G06 | Toggle dark/light mode (default: dark, sesuai tema futuristik) | Could |
| FR-G07 | Semua animasi menghormati `prefers-reduced-motion` | Must |

### 6.2 Hero Section (`#home`)

| ID | Kebutuhan | Prioritas |
|---|---|---|
| FR-H01 | Menampilkan nama, role (cth: *"Full-stack Web Developer"*), dan tagline singkat | Must |
| FR-H02 | Background gradient animatif / efek ambient (lihat `design.md`) | Must |
| FR-H03 | Animasi teks (typing / text reveal / decrypt effect) pada headline | Should |
| FR-H04 | CTA utama: tombol "View Projects" & "Download CV" | Must |
| FR-H05 | Link sosial cepat (GitHub, LinkedIn, Email) | Should |
| FR-H06 | Indikator "scroll down" yang beranimasi | Could |

> Contoh copy (English): *"Hi, I'm [Name] — I build fast, accessible web experiences from front to back."*

### 6.3 About + Skills (`#about`)

| ID | Kebutuhan | Prioritas |
|---|---|---|
| FR-A01 | Paragraf perkenalan singkat (siapa, fokus, value proposition) | Must |
| FR-A02 | Foto profil / ilustrasi avatar (opsional) | Could |
| FR-A03 | Grid/daftar skill yang dikelompokkan: *Frontend*, *Backend*, *Tools* | Must |
| FR-A04 | Visualisasi skill (icon + label, atau progress/animated bar) | Should |
| FR-A05 | Statistik singkat (years of experience, projects done, dll) dengan animasi count-up | Could |
| FR-A06 | Tombol unduh CV (PDF) | Should |

### 6.4 Projects / Portfolio Gallery (`#projects`)

| ID | Kebutuhan | Prioritas |
|---|---|---|
| FR-P01 | Grid kartu proyek (gambar/thumbnail, judul, deskripsi singkat) | Must |
| FR-P02 | Setiap kartu menampilkan *tech stack badges* yang digunakan | Must |
| FR-P03 | Link ke **Live Demo** dan **Source Code (GitHub)** per proyek | Must |
| FR-P04 | Filter kategori proyek (cth: *All / Frontend / Full-stack*) | Should |
| FR-P05 | Hover effect pada kartu (tilt 3D / glow / overlay) | Should |
| FR-P06 | Scroll-reveal animation per kartu (staggered) | Should |
| FR-P07 | Featured project (proyek unggulan ditampilkan lebih besar) | Could |

### 6.5 Experience / Timeline (`#experience`)

| ID | Kebutuhan | Prioritas |
|---|---|---|
| FR-E01 | Timeline vertikal kronologis (pekerjaan/pendidikan/organisasi) | Must |
| FR-E02 | Setiap entri: periode, role/posisi, institusi, deskripsi singkat | Must |
| FR-E03 | Scroll-reveal pada tiap node timeline | Should |
| FR-E04 | Pembeda visual antar kategori (kerja vs pendidikan) | Could |

### 6.6 Contact + Social Links (`#contact`)

| ID | Kebutuhan | Prioritas |
|---|---|---|
| FR-C01 | Form kontak (Name, Email, Message) dengan validasi sisi-klien | Must |
| FR-C02 | Form terhubung ke layanan pihak ketiga (EmailJS / Formspree / Web3Forms) — tanpa backend sendiri | Must |
| FR-C03 | Feedback state: loading, success, error | Must |
| FR-C04 | Tautan sosial: GitHub, LinkedIn, Instagram, Email | Must |
| FR-C05 | Proteksi anti-spam (honeypot field / hCaptcha bila perlu) | Should |
| FR-C06 | Footer dengan copyright & quick links | Must |

---

## 7. Kebutuhan Non-Fungsional (Non-Functional Requirements)

| ID | Kategori | Kebutuhan |
|---|---|---|
| NFR-01 | **Performa** | LCP < 2.5s; total page weight < 1.5 MB; lazy-load gambar; gunakan format gambar modern (WebP/AVIF) |
| NFR-02 | **Responsif** | Mobile-first; mulus di 320px–1920px; breakpoint Tailwind (`sm`, `md`, `lg`, `xl`, `2xl`) |
| NFR-03 | **Aksesibilitas** | Kontras teks min. WCAG AA; navigasi keyboard; `alt` text; `aria-label`; focus state terlihat |
| NFR-04 | **SEO** | Meta tags lengkap; Open Graph & Twitter Card; semantic HTML; `sitemap.xml`; `robots.txt`; favicon |
| NFR-05 | **Kompatibilitas Browser** | 2 versi terakhir Chrome, Firefox, Edge, Safari |
| NFR-06 | **Maintainability** | Struktur folder rapi; CSS via Tailwind utility; JS modular; penamaan konsisten |
| NFR-07 | **Keamanan** | HTTPS; sanitasi input form; tidak ada API key sensitif di sisi klien |
| NFR-08 | **Motion/UX** | Animasi smooth (60fps); hormati `prefers-reduced-motion`; tidak mengganggu keterbacaan |

---

## 8. Tech Stack

| Layer | Teknologi | Catatan |
|---|---|---|
| **Markup** | HTML5 | Semantic tags (`<header>`, `<section>`, `<nav>`, `<article>`, `<footer>`) |
| **Styling** | Tailwind CSS v3+ | Utility-first; konfigurasi custom di `tailwind.config.js` (lihat `design.md`) |
| **CSS tambahan** | CSS3 murni | Untuk `@keyframes`, custom properties, dan efek yang tak tercakup utility Tailwind |
| **Scripting** | Vanilla JavaScript (ES6+) | Tanpa framework JS. DOM manipulation, IntersectionObserver, event handling |
| **Animasi (opsional, via CDN)** | GSAP / Lenis / AOS | Opsional untuk memperkaya motion; semua punya fallback CSS/JS murni |
| **Form handler** | EmailJS / Formspree / Web3Forms | Layanan pihak ketiga (situs statis tanpa backend) |
| **Ikon** | Lucide / Tabler / Font Awesome (CDN) | Pilih satu set agar konsisten |
| **Fonts** | Google Fonts / Fontshare | Lihat `design.md` |
| **Version Control** | Git + GitHub | |
| **Hosting** | GitHub Pages / Netlify / Vercel / Cloudflare Pages | Static hosting, gratis |

> **Catatan penting:** Tidak menggunakan framework JS (React/Vue/dll) maupun backend. Library animasi bersifat *opsional* dan dimuat via CDN — tetap dalam koridor "HTML + CSS + JS saja".

---

## 9. Struktur Folder Proyek (Disarankan)

```
portfolio/
├── index.html
├── tailwind.config.js          # konfigurasi tema (warna, font, animasi)
├── package.json                # hanya untuk Tailwind CLI (build CSS)
├── src/
│   └── input.css               # @tailwind base/components/utilities + custom CSS
├── dist/
│   └── output.css              # hasil build Tailwind (di-link ke index.html)
├── assets/
│   ├── images/                 # foto, thumbnail proyek (WebP/AVIF)
│   ├── icons/
│   └── cv/                     # CV.pdf
├── js/
│   ├── main.js                 # init umum, navbar, smooth scroll
│   ├── animations.js           # scroll reveal, hero text, count-up
│   └── contact.js              # validasi & submit form
├── favicon.ico
├── robots.txt
└── sitemap.xml
```

---

## 10. Kebutuhan Sistem (System Requirements)

### 10.1 Lingkungan Pengembangan (Development)

| Komponen | Kebutuhan | Wajib? |
|---|---|---|
| **Code Editor** | VS Code (rekomendasi) + ekstensi *Tailwind CSS IntelliSense*, *Live Server*, *Prettier* | Wajib |
| **Node.js & npm** | Node.js LTS (v18+). Dipakai **hanya** untuk menjalankan Tailwind CLI saat build CSS | Wajib (jika pakai build) / Opsional (jika pakai Play CDN) |
| **Tailwind CSS** | Via npm (`npm install -D tailwindcss`) untuk produksi, atau Play CDN untuk prototipe cepat | Wajib |
| **Local Web Server** | Live Server (VS Code) / `npx serve` / Python `http.server` | Wajib |
| **Browser Modern** | Chrome/Firefox/Edge terbaru + DevTools | Wajib |
| **Git** | Untuk version control & deploy | Wajib |

### 10.2 Dua Opsi Setup Tailwind

**Opsi A — Play CDN (cepat, untuk prototipe):**
- Cukup tambahkan `<script src="https://cdn.tailwindcss.com"></script>` di `<head>`.
- Tanpa Node.js. Tidak direkomendasikan untuk produksi (ukuran besar, tak ter-*purge*).

**Opsi B — Tailwind CLI (produksi, direkomendasikan):**
```bash
npm install -D tailwindcss
npx tailwindcss init
# build (watch mode saat development)
npx tailwindcss -i ./src/input.css -o ./dist/output.css --watch
# build minified untuk produksi
npx tailwindcss -i ./src/input.css -o ./dist/output.css --minify
```
- Menghasilkan CSS teroptimasi (hanya class yang dipakai → file kecil).

### 10.3 Spesifikasi Hardware Minimum (Development)

| Komponen | Minimum |
|---|---|
| Prosesor | Dual-core 2.0 GHz |
| RAM | 4 GB (disarankan 8 GB) |
| Penyimpanan | 1 GB ruang kosong |
| Koneksi Internet | Diperlukan untuk CDN, npm, & fonts |

### 10.4 Deployment / Hosting

| Komponen | Kebutuhan |
|---|---|
| **Tipe Hosting** | Static hosting (situs statis, tanpa server-side) |
| **Platform Rekomendasi** | GitHub Pages, Netlify, Vercel, atau Cloudflare Pages (semua punya tier gratis) |
| **Domain** | Subdomain gratis (cth: `username.github.io`) atau custom domain |
| **HTTPS** | Otomatis disediakan platform hosting |
| **Form Backend** | Akun di EmailJS / Formspree / Web3Forms (free tier) |

---

## 11. Kriteria Penerimaan (Definition of Done)

Sebuah fitur dianggap selesai apabila:
1. Berfungsi sesuai kebutuhan fungsional (FR) terkait.
2. Responsif & teruji di mobile, tablet, dan desktop.
3. Lolos uji aksesibilitas dasar (keyboard nav, kontras, alt text).
4. Animasi berjalan mulus dan menghormati `prefers-reduced-motion`.
5. Tidak ada error di console browser.
6. Lighthouse: Performance ≥ 90, Accessibility ≥ 90.
7. Kode rapi dan ter-*commit* ke Git.

---

## 12. Roadmap (Opsional / Pengembangan Lanjutan)

| Fase | Cakupan |
|---|---|
| **v1.0** | Semua section inti (Hero, About+Skills, Projects, Experience, Contact) + motion design |
| **v1.1** | Toggle dark/light mode, filter proyek, animasi tambahan |
| **v2.0** | Section Blog/Articles, halaman detail proyek, multi-bahasa (i18n) |

---

## 13. Asumsi & Risiko

**Asumsi:**
- Konten (teks, gambar proyek, CV) disiapkan oleh pemilik portofolio.
- Tidak ada kebutuhan backend/database pada versi ini.

**Risiko & Mitigasi:**
| Risiko | Mitigasi |
|---|---|
| Animasi berat → performa turun di perangkat low-end | Pakai `transform`/`opacity` (GPU-friendly), lazy-load, `prefers-reduced-motion` |
| Form spam (situs statis) | Honeypot field + rate limit dari layanan form |
| Ketergantungan CDN | Sediakan fallback / self-host aset kritis bila perlu |

---

*Dokumen ini berpasangan dengan `design.md` yang memuat color palette, sistem tipografi, komponen visual, dan spesifikasi motion design secara detail.*
