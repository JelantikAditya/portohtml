# Aditya Baskara — Portfolio Website

A single-page portfolio for **I Gusti Agung Jelantik Aditya Baskara** (Front-End & Back-End Developer).
Built with **HTML5 + Tailwind CSS + Vanilla JavaScript**, following the *"Aurora Synthwave"* design system.

## Run locally

No build step needed (Tailwind runs via Play CDN). Just serve the folder:

```bash
# Option 1 — Python
python -m http.server 5500

# Option 2 — Node
npx serve

# Option 3 — VS Code "Live Server" extension → Open index.html → "Go Live"
```

Then open `http://localhost:5500`.

## Project structure

```
portohtml/
├── index.html          # all sections (Hero, About, Projects, Experience, Contact)
├── css/style.css       # design tokens, components, motion, custom cursor
├── js/
│   ├── main.js         # navbar, scroll-spy, mobile menu, progress bar, filter
│   ├── animations.js   # reveal, decrypt headline, count-up, magnetic, tilt, cursor
│   └── contact.js      # form validation + submission
├── assets/cv/          # downloadable CV (PDF)
├── robots.txt
└── sitemap.xml
```

## Things to customize before deploying

1. **Contact form** — open `js/contact.js` and replace `YOUR_ACCESS_KEY_HERE`
   with a free key from [web3forms.com](https://web3forms.com). Until then, the
   form gracefully falls back to opening the visitor's email app.
2. **Social links** — LinkedIn & Instagram in `index.html` point to placeholder
   homepages (`linkedin.com` / `instagram.com`). Update to your real profile URLs.
3. **Project links** — "Live Demo" links use `#` placeholders; "Source" links go
   to your GitHub profile. Point them at real repos/demos when available.
4. **SEO domain** — replace `https://example.com` in `robots.txt`, `sitemap.xml`,
   and the Open Graph `og:image` path with your real deployed URL.

## Deploy (static, free)

Push to GitHub and enable **GitHub Pages**, or drag-and-drop the folder into
**Netlify** / **Vercel** / **Cloudflare Pages**.

> For production, consider switching from the Tailwind Play CDN to the Tailwind
> CLI build (smaller CSS) as described in `PRD.md` §10.2.
