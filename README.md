# PUNARVA — Sacred Origins. Renewed Purpose.

Official web presence for **PUNARVA**, an Indian botanical fragrance house based in **Mysuru, Karnataka, India**, crafting botanical incense sticks and sandalwood dhoop from recovered post-ritual temple flowers.

---

## Project Structure

```text
punarva/
├── api/
│   └── admin.js               # Vercel Serverless Function protecting /admin with server-side auth
├── config/
│   └── site.config.js         # Single source of truth: domain, contact, social, products, 6 stages, SEO
├── lib/
│   ├── adminServer.js         # Shared server-side passphrase verification & HttpOnly cookie session
│   └── renderTemplates.js     # Build-time SSR HTML renderers for products and process stages
├── public/
│   ├── images/
│   │   ├── brand/             # Official transparent PUNARVA logo, favicons, and 1200x630 Open Graph image
│   │   ├── editorial/         # Optimized WebP + JPEG editorial, craft process & lifestyle photography
│   │   └── products/          # Optimized WebP + JPEG packaging & macro detail views for all 4 editions
│   ├── robots.txt             # Auto-generated at build time from config/site.config.js
│   └── sitemap.xml            # Auto-generated at build time from config/site.config.js
├── src/
│   ├── partials/              # Shared head-seo, header, footer, and product/ritual overlays
│   ├── scripts/
│   │   └── app.js             # Customer storefront interactions, inline galleries, progress bar, enquiry builder
│   ├── styles/main.css        # Compiled Tailwind CSS + GPU-friendly motion & reduced-motion support
│   ├── index.html             # Home (/)
│   ├── our-story.html         # Our Story (/our-story)
│   ├── collection.html        # The Collection (/collection) — 4 individual product detail sections
│   ├── our-process.html       # Our Process (/our-process) — 6 SSR-rendered stages + scroll tracker
│   ├── sustainability.html    # Sustainability (/sustainability)
│   └── contact.html           # Contact & Enquiries (/contact) — product-specific email composer
├── .env.example               # Optional server and canonical URL environment variables
├── .gitignore
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vercel.json                # Clean URLs, /admin -> /api/admin rewrite, security headers, caching
└── vite.config.js             # Multi-page Vite build + SSR fragments + sitemap/robots generator
```

---

## Local Development

### Prerequisites
- **Node.js** v18+
- **npm** v9+

### Installation & Dev Server

```bash
npm install
npm run dev
```

Vite serves all public routes locally with clean URLs (`/`, `/our-story`, `/collection`, `/our-process`, `/sustainability`, `/contact`) plus server-protected `/admin`.

### Production Build & Preview

```bash
npm run build
npm run preview
```

---

## Centralized Configuration & Protected Administration

- **Configuration File:** All brand details, verified 4-edition product specifications, contact email (`punarvaflorals@gmail.com`), and Instagram channel (`@punarva_florals`) are maintained in **`config/site.config.js`** and rendered into semantic HTML at build time so search engine crawlers and direct URL visits work immediately.
- **Server-Protected Admin Route (`/admin`):** Handled server-side via **`api/admin.js`** and **`lib/adminServer.js`** (`Cache-Control: no-store, private`, `X-Robots-Tag: noindex, nofollow`, disallowed in `robots.txt`). Unauthenticated requests return HTTP `401` with zero admin workspace DOM exposed. Configure `ADMIN_PASSPHRASE` (or `ADMIN_PASSPHRASE_HASH`) and `ADMIN_SESSION_SECRET` in Vercel Environment Variables to enable sign-in.

---

## Deploying via GitHub & Vercel

1. Push changes to `main` on GitHub (`punarvaflorals/punarva_wbsite`).
2. Vercel auto-detects **Vite** (`Build Command: npm run build`, `Output Directory: dist`) and compiles `/api/admin.js` alongside static pages.
3. Optional Environment Variables in Vercel:
   - `VITE_SITE_URL` — canonical production domain URL (no trailing slash)
   - `ADMIN_PASSPHRASE` or `ADMIN_PASSPHRASE_HASH` — server passphrase for `/admin`
   - `ADMIN_SESSION_SECRET` — secret key for signing admin session cookies
