# PUNARVA — Sacred Origins. Renewed Purpose.

Official web presence for **PUNARVA**, an Indian botanical fragrance house based in **Mysuru, Karnataka, India**, crafting botanical incense sticks and sandalwood dhoop from recovered post-ritual temple flowers.

---

## Project Structure

```text
punarva/
├── config/
│   └── site.config.js       # Central configuration: domain, contact, social, GBP fields, products, SEO
├── public/
│   ├── images/
│   │   ├── brand/           # Official transparent PUNARVA logo, favicons, and 1200x630 Open Graph image
│   │   ├── editorial/       # Optimized WebP + JPEG editorial, craft process & lifestyle photography
│   │   └── products/        # Optimized WebP + JPEG packaging photography for all 4 editions
│   ├── robots.txt           # Auto-generated at build time from config/site.config.js
│   └── sitemap.xml          # Auto-generated at build time from config/site.config.js
├── src/
│   ├── partials/            # Shared head-seo, header, footer, product modal, ritual guide & selection drawer
│   ├── scripts/
│   │   ├── app.js           # Storefront interactions, gallery switcher, motion system & enquiry flows
│   │   └── admin.js         # Isolated admin console logic (loaded only on /admin)
│   ├── styles/main.css      # Compiled Tailwind CSS + luxury motion system & reduced-motion support
│   ├── index.html           # Home (/)
│   ├── our-story.html       # Our Story (/our-story)
│   ├── collection.html      # The Collection (/collection)
│   ├── our-process.html     # Our Process (/our-process)
│   ├── sustainability.html  # Sustainability (/sustainability)
│   ├── contact.html         # Contact & Enquiries (/contact)
│   ├── order.html           # Allocation & Pricing Enquiry (/order)
│   └── admin.html           # Protected Studio Administration (/admin, noindex)
├── .env.example             # Optional environment variable documentation
├── .gitignore
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vercel.json              # Clean URLs, security headers, and immutable asset caching
└── vite.config.js           # Multi-page Vite build + partial/SEO/sitemap/robots generator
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

Vite serves all pages locally with clean URLs (`/`, `/our-story`, `/collection`, `/our-process`, `/sustainability`, `/contact`, `/order`, `/admin`).

### Production Build & Preview

```bash
npm run build
npm run preview
```

---

## Centralized Configuration & Protected Administration

- **Configuration File:** All brand details, verified product formulations, pricing (`null` until confirmed), contact email (`punarvaflorals@gmail.com`), social links (`Instagram`, `YouTube`), and Google Business Profile fields are managed centrally in **`config/site.config.js`**.
- **Protected Admin Console (`/admin`):** Internal SKU preview and JSON export controls live exclusively on `/admin` (`noindex, nofollow`, disallowed in `robots.txt`) behind a SHA-256 passphrase gate (`punarva-atelier` by default, configurable via `VITE_ADMIN_PASSPHRASE_HASH`). No admin controls appear in customer-facing pages.

---

## Deploying via GitHub & Vercel

1. Push changes to `main` on GitHub (`punarvaflorals/punarva_wbsite`).
2. Vercel auto-detects **Vite** (`Build Command: npm run build`, `Output Directory: dist`).
3. Set `VITE_SITE_URL` in Vercel Environment Variables when connecting a custom domain and trigger a redeploy so canonical URLs, Open Graph tags, `sitemap.xml`, and `robots.txt` update automatically.
