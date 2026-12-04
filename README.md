# PUNARVA — Sacred Origins. Renewed Purpose.

Official web presence for **PUNARVA**, a botanical fragrance house based in **Mysuru, Karnataka, India**, crafting botanical incense sticks and botanical dhoop from recovered post-ritual temple flowers.

> **Demonstration Notice:** This repository prepares the website as a static multi-page build with a demonstration ordering flow (`Demo Order Request`), client-side validation, and direct `mailto:` enquiry dispatch (`punarvaflorals@gmail.com`). No payment gateway, database, or real order-processing backend is attached.

---

## Project Structure

```text
punarva/
├── config/
│   └── site.config.js       # Central configuration: domain, contact, social, GBP fields, products, SEO
├── public/
│   ├── images/
│   │   ├── brand/           # Official PUNARVA logo, favicons, and 1200x630 Open Graph share image
│   │   ├── editorial/       # Optimized WebP + JPEG editorial & craft process photography
│   │   └── products/        # Optimized WebP + JPEG product photography
│   ├── robots.txt           # Auto-generated at build time from config/site.config.js
│   └── sitemap.xml          # Auto-generated at build time from config/site.config.js
├── src/
│   ├── partials/            # Shared head-seo, header, footer, modals, and drawers
│   ├── scripts/app.js       # Interactive UI, Ritual Bag, Studio Configurator, Demo Order & Enquiry logic
│   ├── styles/main.css      # Compiled Tailwind CSS + custom animations & accessibility rules
│   ├── index.html           # Home (/)
│   ├── our-story.html       # Our Story (/our-story)
│   ├── collection.html      # The Collection (/collection)
│   ├── our-process.html     # Our Process (/our-process)
│   ├── sustainability.html  # Sustainability (/sustainability)
│   ├── contact.html         # Contact & Enquiries (/contact)
│   └── order.html           # Demo Order Request (/order)
├── .env.example             # Optional VITE_SITE_URL override documentation
├── .gitignore
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vercel.json              # Clean URLs, security headers, and long-term asset caching
└── vite.config.js           # Multi-page Vite build + partial/SEO/sitemap/robots generator
```

---

## Local Development

### Prerequisites
- **Node.js** v18+ (tested with Node v24.19.0)
- **npm** v9+

### Installation & Dev Server

```bash
npm install
npm run dev
```

Vite serves all pages locally with clean URLs (`/`, `/our-story`, `/collection`, `/our-process`, `/sustainability`, `/contact`, `/order`).

### Production Build & Preview

```bash
npm run build
npm run preview
```

The production output is written to `dist/`, containing pure static HTML, compiled Tailwind CSS, bundled ES module JS, optimized WebP/JPEG images, `robots.txt`, and `sitemap.xml`.

---

## Centralized Configuration

All configurable brand, contact, product, social, and domain details live in **`config/site.config.js`**:

- **Domain URL:** Set `VITE_SITE_URL` in Vercel Environment Variables (see `.env.example`) or update `getSiteUrl()` in `config/site.config.js`. Rebuilding updates all canonical links, Open Graph URLs, JSON-LD `@id` references, `robots.txt`, and `sitemap.xml` automatically.
- **Contact & Google Business Profile Fields:** `email` (`punarvaflorals@gmail.com`) is active; `streetAddress`, `postalCode`, `phone`, `openingHours`, `mapUrl`, and `googleBusinessProfileUrl` are ready to populate once verified.
- **Social Channels:** `social.instagram.url` and `social.youtube.url` render secure external links across the footer and Contact page as soon as populated.
- **Products:** Names, descriptions, ingredients, weights, availability, and confirmed `price` values are defined in `SITE_CONFIG.products`. When `price` is `null`, the UI displays *"Price to be confirmed"* and structured data omits `Offer` pricing so search engines never index unconfirmed prices.

---

## Deploying via GitHub & Vercel

1. **Initialize & Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Prepare PUNARVA website for Vercel deployment and SEO"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. **Import into Vercel**
   - In Vercel Dashboard, click **Add New → Project** and select your GitHub repository.
   - **Framework Preset:** `Vite` (auto-detected)
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Environment Variables (optional):** Add `VITE_SITE_URL` (for example `https://your-vercel-url.vercel.app` or `https://punarva.in` without a trailing slash).
3. **Deploy**
   - `vercel.json` enables `cleanUrls: true`, security headers, and immutable caching for `/images/*` and `/assets/*`.
   - After connecting a custom domain in Vercel, update `VITE_SITE_URL` (and trigger a redeploy) so canonical URLs, `sitemap.xml`, and `robots.txt` match your final domain.
