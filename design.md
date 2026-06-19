# Design System — Personal Portfolio Website

**Visual & Motion Design Specification**

| Atribut | Keterangan |
|---|---|
| **Konsep Desain** | *"Aurora Synthwave"* — Artistik, Futuristik, Modern |
| **Mood** | Cerah, energetik, premium, high-tech, holografik |
| **Tema Dasar** | Dark base + gradient cerah (neon iridescent) |
| **Versi** | 1.0 |
| **Berpasangan dengan** | `PRD.md` |

---

## 1. Filosofi Desain (Design Philosophy)

Konsep yang dipilih adalah **"Aurora Synthwave"** — perpaduan antara latar gelap kosmik (*deep space*) dengan **gradient cerah ala aurora/holografik** (ungu → cyan → magenta). Pendekatan *dark-base* dipilih secara sengaja: di atas latar gelap, warna-warna gradient cerah menjadi jauh lebih "menyala" dan terasa futuristik, persis seperti cahaya neon di malam hari.

**Tiga prinsip pemandu:**
1. **Glow over flat** — elemen kunci memancarkan cahaya (glow/blur), bukan warna datar.
2. **Motion with purpose** — animasi memperkuat hierarki & menuntun mata, bukan sekadar dekorasi.
3. **Spend boldness in one place** — satu elemen "signature" yang berani (lihat §10), sisanya tenang & disiplin.

---

## 2. Color Palette

### 2.1 Warna Inti (Core Colors)

| Token | Nama | Hex | Penggunaan |
|---|---|---|---|
| `--color-void` | **Void** | `#0A0A14` | Background utama (deep space) |
| `--color-surface` | **Surface** | `#12121F` | Card, panel, navbar bg |
| `--color-surface-2` | **Surface Elevated** | `#1B1B2F` | Card di atas card, hover surface |
| `--color-violet` | **Electron Violet** | `#7C3AED` | Primary brand color |
| `--color-cyan` | **Quantum Cyan** | `#22D3EE` | Secondary / accent interaktif |
| `--color-pink` | **Plasma Pink** | `#F472B6` | Accent / highlight |
| `--color-amber` | **Solar Amber** | `#FBBF24` | Warm pop (pakai sangat hemat) |
| `--color-text` | **Starlight** | `#F8FAFC` | Teks utama |
| `--color-muted` | **Nebula Grey** | `#94A3B8` | Teks sekunder / caption |
| `--color-border` | **Hairline** | `#2A2A3F` | Border halus, divider |

### 2.2 Gradient (Bintang Utama / "Cerah Gradient")

Gradient adalah identitas visual utama. Gunakan untuk: judul, tombol CTA, garis aksen, glow, dan border kartu.

| Token | Nama | Definisi CSS |
|---|---|---|
| `--gradient-aurora` | **Aurora** (signature) | `linear-gradient(120deg, #7C3AED 0%, #22D3EE 50%, #F472B6 100%)` |
| `--gradient-plasma` | **Plasma** (warm) | `linear-gradient(120deg, #F472B6 0%, #FBBF24 100%)` |
| `--gradient-cosmic` | **Cosmic** (cool) | `linear-gradient(135deg, #7C3AED 0%, #22D3EE 100%)` |
| `--gradient-glow` | **Radial Glow** (ambient bg) | `radial-gradient(circle at 30% 20%, rgba(124,58,237,0.35), transparent 60%)` |
| `--gradient-mesh` | **Mesh** (hero bg) | Kombinasi beberapa radial-gradient ungu/cyan/pink yang saling tumpang-tindih (lihat §8.4) |

**Gradient text** (untuk headline):
```css
.text-gradient {
  background: var(--gradient-aurora);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
```

### 2.3 Aturan Pemakaian Warna (60-30-10)

- **60%** — Void & Surface (latar gelap dominan).
- **30%** — Starlight & Nebula Grey (teks & elemen netral).
- **10%** — Gradient Aurora & warna neon (aksen, CTA, highlight) — *jangan berlebihan, ini "perhiasan"*.

### 2.4 Kontras & Aksesibilitas

- Teks utama Starlight (`#F8FAFC`) di atas Void (`#0A0A14`) → rasio ~18:1 (lolos WCAG AAA).
- **Hindari** teks gradient untuk paragraf panjang — gunakan hanya untuk heading/angka besar (kontras gradient bisa tak konsisten).
- Teks di atas tombol gradient: pakai putih/`#0A0A14` yang teruji kontrasnya per gradient.

---

## 3. Tipografi (Typography)

Pasangan font dipilih untuk memberi karakter futuristik-geometris, dengan **monospace** sebagai penanda identitas "developer" (dipakai pada label, eyebrow, angka, dan tech badge).

| Peran | Font | Alternatif | Penggunaan |
|---|---|---|---|
| **Display** | **Space Grotesk** | Clash Display, Sora | Headline, nama, judul section |
| **Body** | **Inter** | Plus Jakarta Sans | Paragraf, deskripsi, UI text |
| **Mono / Utility** | **JetBrains Mono** | Space Mono | Eyebrow, label, kode, tech badge, angka statistik |

**Import (Google Fonts / Fontshare):**
```html
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
```

### 3.1 Type Scale

| Elemen | Ukuran (desktop) | Weight | Font | Catatan |
|---|---|---|---|---|
| Hero Headline (H1) | `clamp(2.5rem, 6vw, 5rem)` | 700 | Space Grotesk | Bisa pakai gradient text |
| Section Title (H2) | `clamp(2rem, 4vw, 3rem)` | 600 | Space Grotesk | |
| Subheading (H3) | `1.5rem` | 600 | Space Grotesk | |
| Body | `1rem – 1.125rem` | 400 | Inter | `line-height: 1.7` |
| Eyebrow / Label | `0.875rem` | 500 | JetBrains Mono | `letter-spacing: 0.1em`, UPPERCASE |
| Caption / Meta | `0.875rem` | 400 | Inter / Mono | Warna Nebula Grey |

> **Eyebrow style** (penanda khas dev): `// 01. ABOUT ME` atau `<about />` dalam JetBrains Mono — ini "structure as information", menegaskan identitas developer.

---

## 4. Sistem Layout & Spacing

| Token | Nilai | Penggunaan |
|---|---|---|
| **Container max-width** | `1200px` (`max-w-6xl`) | Konten utama, centered |
| **Section padding-Y** | `clamp(5rem, 12vh, 9rem)` | Jarak vertikal antar section |
| **Gutter** | `1.5rem` (mobile) → `2rem`+ (desktop) | Padding horizontal |
| **Grid Projects** | 1 kol (mobile) → 2 kol (md) → 3 kol (lg) | `gap-6` / `gap-8` |
| **Radius** | `1rem` (`rounded-2xl`) untuk card; `9999px` (`rounded-full`) untuk pill/badge | |

**Spacing scale** mengikuti skala Tailwind (`4px` base): `2, 4, 6, 8, 12, 16, 20, 24...`.

**Breakpoints (Tailwind default):**
| Prefix | Lebar | Target |
|---|---|---|
| `sm` | 640px | Large phone |
| `md` | 768px | Tablet |
| `lg` | 1024px | Laptop |
| `xl` | 1280px | Desktop |
| `2xl` | 1536px | Large desktop |

Pendekatan **mobile-first**: tulis style untuk mobile dulu, lalu tambahkan modifier `md:`, `lg:`, dst.

---

## 5. Komponen UI (Component Styles)

### 5.1 Buttons

| Tipe | Style | Tailwind hint |
|---|---|---|
| **Primary** | Background gradient Aurora, teks putih, glow halus, sudut rounded-full | `bg-[image:var(--gradient-aurora)] text-white rounded-full px-7 py-3 font-medium shadow-[0_0_30px_-5px_rgba(124,58,237,0.6)]` |
| **Secondary / Ghost** | Border gradient (1px), background transparan, teks Starlight | Border via `padding-box/border-box` trick atau `border border-white/15` |
| **Magnetic effect** | Tombol sedikit "tertarik" ke arah kursor saat hover (JS) | lihat §6.4 |

### 5.2 Project Card

- Background: Surface dengan **gradient border** tipis (glassmorphism opsional: `backdrop-blur` + `bg-white/5`).
- **Hover:** naik sedikit (`-translate-y-2`), glow membesar, gambar zoom halus, overlay link muncul.
- **Tilt 3D** (opsional): kartu miring mengikuti posisi kursor.
- Isi: thumbnail → judul (Space Grotesk) → deskripsi (Inter) → tech badges (Mono pill) → link Demo/GitHub.

```html
<!-- contoh struktur (class disederhanakan) -->
<article class="group rounded-2xl bg-surface border border-white/10 p-5
                transition duration-300 hover:-translate-y-2
                hover:shadow-[0_10px_40px_-10px_rgba(124,58,237,0.5)]">
  <!-- thumbnail, title, desc, badges, links -->
</article>
```

### 5.3 Tech Badge / Pill

Pill kecil, font JetBrains Mono, border halus, hover berubah jadi warna aksen:
`rounded-full border border-white/15 px-3 py-1 text-xs font-mono text-muted hover:text-cyan hover:border-cyan/50`

### 5.4 Navbar

- Sticky, awalnya transparan; saat scroll → `backdrop-blur` + Surface semi-transparan + border bawah hairline.
- Link aktif ditandai underline gradient / dot bercahaya (scroll-spy).
- Mobile: hamburger → slide-in/fade menu fullscreen dengan stagger animasi link.

### 5.5 Form Input (Contact)

- Background transparan/`bg-white/5`, border hairline, focus → border gradient + glow cyan.
- Label menyatu (floating label opsional).
- State: default / focus / error (border pink) / success.

### 5.6 Ikon & Imagery

- Satu set ikon konsisten (Lucide / Tabler) dengan `stroke-width` seragam.
- Gambar proyek: rasio konsisten (16:10 / 16:9), format WebP, dengan overlay gradient halus agar menyatu dengan tema.

---

## 6. Motion Design (Spesifikasi Lengkap)

> Bagian ini adalah jantung dari "futuristik & modern". Tujuannya: pengalaman terasa **hidup, mulus, dan premium**. Semua animasi **wajib menghormati `prefers-reduced-motion`**.

### 6.1 Motion Tokens (Durasi & Easing)

| Token | Nilai | Untuk |
|---|---|---|
| `--ease-out-expo` | `cubic-bezier(0.16, 1, 0.3, 1)` | Reveal, masuk elemen (terasa "smooth & premium") |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Transisi dua arah |
| `--ease-spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Efek "bouncy" pada hover/CTA |
| **Duration cepat** | `150–200ms` | Hover, micro-interaction |
| **Duration sedang** | `300–500ms` | Reveal, transisi section |
| **Duration lambat** | `600–1000ms` | Hero intro, ambient |

**Prinsip:** animasi hanya pada properti murah (`transform` & `opacity`) demi 60fps. Hindari menganimasi `width`, `height`, `top`, `left`.

### 6.2 Page Load Sequence (Hero Intro)

Urutan saat halaman dimuat (staggered, total ±1.2s):
1. **0ms** — background gradient mesh fade-in + mulai beranimasi.
2. **150ms** — eyebrow/label (`// FULL-STACK DEVELOPER`) fade-up.
3. **300ms** — headline reveal (per-kata atau efek *decrypt/typing*).
4. **600ms** — tagline + paragraf fade-up.
5. **800ms** — tombol CTA + social links fade-up (stagger).
6. **1000ms** — indikator "scroll down" muncul + loop bounce.

Opsi efek headline: **text-reveal per kata** (clip-path/translate), **typing effect**, atau **decrypt/scramble effect** (cocok dengan tema tech).

### 6.3 Scroll-Triggered Reveals

- Gunakan **IntersectionObserver** (vanilla JS) untuk memicu reveal saat elemen masuk viewport.
- Pola default: `opacity: 0; translateY(24px)` → `opacity: 1; translateY(0)` dengan `--ease-out-expo`.
- **Stagger** untuk grup (kartu proyek, skill, timeline node): delay bertingkat `60–100ms` per item.
- Trigger sekali saja (`unobserve` setelah muncul) agar tidak berulang.

```js
const io = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      e.target.style.transitionDelay = `${i * 80}ms`;
      e.target.classList.add('is-visible');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('[data-reveal]').forEach(el => io.observe(el));
```

### 6.4 Hover Micro-Interactions

| Elemen | Interaksi |
|---|---|
| **CTA Button** | Glow membesar + sedikit *scale* (`--ease-spring`); efek *magnetic* (tertarik ke kursor) |
| **Project Card** | Lift (`-translate-y-2`) + glow + image zoom + overlay link |
| **Tech Badge** | Border & teks berubah ke warna aksen |
| **Nav Link** | Underline gradient tumbuh dari kiri ke kanan |
| **Social Icon** | Scale + warna gradient + sedikit rotate |

**Magnetic button (vanilla JS):**
```js
btn.addEventListener('mousemove', (e) => {
  const r = btn.getBoundingClientRect();
  const x = e.clientX - r.left - r.width / 2;
  const y = e.clientY - r.top - r.height / 2;
  btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
});
btn.addEventListener('mouseleave', () => btn.style.transform = 'translate(0,0)');
```

### 6.5 Ambient / Background Animation

- **Gradient mesh hero** beranimasi lambat (hue/posisi bergeser, ±15–20s loop) → kesan "aurora hidup".
- **Floating blobs/orbs** ber-blur yang bergerak perlahan (parallax mengikuti scroll/kursor).
- **Grid/dot pattern** halus dengan opacity rendah sebagai tekstur futuristik.
- **Noise/grain overlay** sangat tipis untuk kesan premium (opsional).

### 6.6 Scroll Experience

- **Smooth scroll** antar section (CSS `scroll-behavior: smooth` atau library **Lenis** untuk inersia yang lebih halus).
- **Scroll progress bar** gradient di atas halaman.
- **Parallax** ringan pada elemen background hero.
- **Count-up animation** untuk statistik (angka naik dari 0 saat masuk viewport).

### 6.7 Custom Cursor (Opsional, Signature)

- Cursor lingkaran kecil + "follower" yang membesar/berubah warna gradient saat hover elemen interaktif.
- **Nonaktifkan di perangkat sentuh** (deteksi `pointer: coarse`).

### 6.8 Aksesibilitas Motion (WAJIB)

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```
Saat reduced-motion aktif: matikan parallax, ambient loop, dan efek scramble. Konten tetap tampil penuh (jangan sembunyikan elemen yang reveal-nya dimatikan).

### 6.9 Library Animasi (Opsional, via CDN)

| Library | Fungsi | Catatan |
|---|---|---|
| **GSAP** (+ ScrollTrigger) | Timeline & scroll animation kompleks | Powerful; via CDN |
| **Lenis** | Smooth scroll dengan inersia | Ringan |
| **AOS** | Animate-on-scroll cepat (deklaratif) | Paling sederhana |

> Semua opsional. Versi murni cukup pakai **CSS `@keyframes` + IntersectionObserver**. Pilih maksimal 1–2 library agar tetap ringan.

---

## 7. Tailwind Config (Rekomendasi)

Ekstensi `tailwind.config.js` agar token desain di atas bisa dipakai sebagai utility:

```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./js/**/*.js"],
  theme: {
    extend: {
      colors: {
        void:    "#0A0A14",
        surface: "#12121F",
        "surface-2": "#1B1B2F",
        violet:  "#7C3AED",
        cyan:    "#22D3EE",
        pink:    "#F472B6",
        amber:   "#FBBF24",
        starlight: "#F8FAFC",
        nebula:  "#94A3B8",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body:    ["'Inter'", "sans-serif"],
        mono:    ["'JetBrains Mono'", "monospace"],
      },
      backgroundImage: {
        "gradient-aurora": "linear-gradient(120deg,#7C3AED 0%,#22D3EE 50%,#F472B6 100%)",
        "gradient-cosmic": "linear-gradient(135deg,#7C3AED 0%,#22D3EE 100%)",
        "gradient-plasma": "linear-gradient(120deg,#F472B6 0%,#FBBF24 100%)",
      },
      boxShadow: {
        glow: "0 0 40px -8px rgba(124,58,237,0.55)",
        "glow-cyan": "0 0 40px -8px rgba(34,211,238,0.55)",
      },
      keyframes: {
        "fade-up": {
          "0%":   { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "gradient-shift": {
          "0%,100%": { backgroundPosition: "0% 50%" },
          "50%":     { backgroundPosition: "100% 50%" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%":     { transform: "translateY(-12px)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.16,1,0.3,1) forwards",
        "gradient-shift": "gradient-shift 18s ease infinite",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
```

> Untuk gradient animatif, set `background-size: 200% 200%` lalu pakai `animate-gradient-shift`.

---

## 8. Resep Visual per Section (Ringkas)

### 8.1 Hero
Mesh gradient bg beranimasi + floating orbs → eyebrow Mono → headline gradient (efek reveal) → tagline → CTA magnetic + social → scroll indicator. **Elemen signature ada di sini.**

### 8.2 About + Skills
Layout 2 kolom (teks kiri / visual kanan). Skill = grid badge/icon dengan hover glow. Statistik count-up. Eyebrow `// 01. ABOUT`.

### 8.3 Projects
Grid kartu glass dengan gradient border. Hover lift + glow + tilt. Filter pill di atas. Reveal staggered. Eyebrow `// 02. WORK`.

### 8.4 Mesh Gradient (contoh CSS hero bg)
```css
.hero-mesh {
  background-color: #0A0A14;
  background-image:
    radial-gradient(at 20% 20%, rgba(124,58,237,0.35) 0px, transparent 50%),
    radial-gradient(at 80% 10%, rgba(34,211,238,0.28) 0px, transparent 50%),
    radial-gradient(at 60% 80%, rgba(244,114,182,0.30) 0px, transparent 50%);
}
```

### 8.5 Experience / Timeline
Garis vertikal dengan node bercahaya (glow). Setiap node reveal saat scroll. Periode pakai font Mono. Eyebrow `// 03. JOURNEY`.

### 8.6 Contact
Latar dengan glow gradient besar. Form glass dengan focus glow. Social links besar dengan hover gradient. Footer minimal.

---

## 9. Do's & Don'ts

**Do ✅**
- Pakai gradient cerah sebagai **aksen** di atas latar gelap (kontras = "cerah").
- Animasi dengan `transform`/`opacity` saja untuk performa.
- Jaga konsistensi: satu set ikon, satu sistem spacing, satu pasangan font.
- Beri ruang napas (whitespace) — futuristik bukan berarti penuh sesak.

**Don't ❌**
- Jangan pakai gradient di **mana-mana** sekaligus (mata lelah, terasa norak). Ikuti aturan 10%.
- Jangan animasikan terlalu banyak hal bersamaan — bisa terasa "AI-generated" & berat.
- Jangan teks gradient untuk paragraf panjang (kontras & keterbacaan turun).
- Jangan abaikan `prefers-reduced-motion` dan keyboard focus.

---

## 10. Signature Element (Yang Membuat Website Ini Diingat)

**Hero "Living Aurora" + Identity reveal:**
Latar hero berupa **gradient mesh aurora yang hidup** (bergerak lambat & merespons kursor secara parallax), dipadukan dengan **nama yang muncul lewat efek decrypt/scramble** dalam gradient Aurora. Inilah satu momen berani yang menjadi tanda tangan halaman — sementara seluruh elemen lain dijaga tenang dan disiplin agar momen ini benar-benar menonjol.

---

*Dokumen ini berpasangan dengan `PRD.md`. Semua keputusan warna, tipografi, dan motion di sini menjadi acuan tunggal saat implementasi (HTML + Tailwind CSS + Vanilla JS).*
