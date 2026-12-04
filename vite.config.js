import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";
import { SITE_CONFIG } from "./config/site.config.js";

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, "src");
const PARTIALS_DIR = path.join(SRC_DIR, "partials");
const PUBLIC_DIR = path.join(ROOT, "public");

function escapeHtmlAttr(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function getSocialSvgIcon(key) {
  if (key === "instagram") {
    return `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>`;
  }
  return `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="4" /><polygon points="10,9 16,12 10,15" fill="currentColor" stroke="none" /></svg>`;
}

function buildFooterSocialHtml() {
  const channels = [SITE_CONFIG.social.instagram, SITE_CONFIG.social.youtube];
  return channels
    .map((ch) => {
      const icon = getSocialSvgIcon(ch.key);
      if (ch.url && ch.url.trim()) {
        return `<a href="${escapeHtmlAttr(ch.url.trim())}" target="_blank" rel="noopener noreferrer" aria-label="PUNARVA on ${escapeHtmlAttr(ch.label)}" class="inline-flex items-center gap-2 px-3 py-1.5 border border-gold/40 text-ivory hover:bg-gold hover:text-forest-deep transition-colors">${icon}<span>${escapeHtmlAttr(ch.label)}</span></a>`;
      }
      return `<button type="button" data-social-pending="${escapeHtmlAttr(ch.key)}" aria-label="PUNARVA ${escapeHtmlAttr(ch.label)} (Launching soon)" class="inline-flex items-center gap-2 px-3 py-1.5 border border-ivory/20 text-ivory/80 hover:border-gold hover:text-gold transition-colors">${icon}<span>${escapeHtmlAttr(ch.label)}</span></button>`;
    })
    .join("\n            ");
}

function buildJsonLd(pageKey, pageMeta, canonicalUrl) {
  const siteUrl = SITE_CONFIG.siteUrl;
  const orgId = `${siteUrl}/#organization`;
  const brandId = `${siteUrl}/#brand`;
  const websiteId = `${siteUrl}/#website`;

  const sameAs = [];
  if (SITE_CONFIG.social.instagram.url) sameAs.push(SITE_CONFIG.social.instagram.url);
  if (SITE_CONFIG.social.youtube.url) sameAs.push(SITE_CONFIG.social.youtube.url);
  if (SITE_CONFIG.contact.googleBusinessProfileUrl) {
    sameAs.push(SITE_CONFIG.contact.googleBusinessProfileUrl);
  }

  const postalAddress = {
    "@type": "PostalAddress",
    addressLocality: SITE_CONFIG.contact.city,
    addressRegion: SITE_CONFIG.contact.state,
    addressCountry: SITE_CONFIG.contact.countryCode,
  };
  if (SITE_CONFIG.contact.streetAddress) {
    postalAddress.streetAddress = SITE_CONFIG.contact.streetAddress;
  }
  if (SITE_CONFIG.contact.postalCode) {
    postalAddress.postalCode = SITE_CONFIG.contact.postalCode;
  }

  const organizationNode = {
    "@type": "Organization",
    "@id": orgId,
    name: SITE_CONFIG.brand.name,
    url: siteUrl,
    logo: {
      "@type": "ImageObject",
      url: `${siteUrl}${SITE_CONFIG.brand.logoPath}`,
    },
    email: `mailto:${SITE_CONFIG.contact.email}`,
    slogan: SITE_CONFIG.brand.tagline,
    description: SITE_CONFIG.brand.category,
    address: postalAddress,
  };
  if (SITE_CONFIG.contact.phone) {
    organizationNode.telephone = SITE_CONFIG.contact.phone;
  }
  if (sameAs.length > 0) {
    organizationNode.sameAs = sameAs;
  }

  const brandNode = {
    "@type": "Brand",
    "@id": brandId,
    name: SITE_CONFIG.brand.name,
    slogan: SITE_CONFIG.brand.tagline,
    url: siteUrl,
    logo: `${siteUrl}${SITE_CONFIG.brand.logoPath}`,
  };

  const websiteNode = {
    "@type": "WebSite",
    "@id": websiteId,
    url: siteUrl,
    name: `${SITE_CONFIG.brand.name} — ${SITE_CONFIG.brand.tagline}`,
    description: SITE_CONFIG.brand.category,
    publisher: { "@id": orgId },
  };

  const webPageNode = {
    "@type": "WebPage",
    "@id": `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: pageMeta.title,
    description: pageMeta.description,
    isPartOf: { "@id": websiteId },
    about: { "@id": brandId },
    inLanguage: "en-IN",
  };

  const graph = [organizationNode, brandNode, websiteNode, webPageNode];

  if (pageKey !== "home") {
    const labelMap = {
      story: "Our Story",
      collection: "The Collection",
      process: "Our Process",
      sustainability: "Sustainability",
      contact: "Contact & Enquiries",
      order: "Allocation Enquiry",
    };
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${siteUrl}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: labelMap[pageKey] || pageMeta.title,
          item: canonicalUrl,
        },
      ],
    });
  }

  if (pageKey === "collection" || pageKey === "home") {
    const productItems = SITE_CONFIG.products.map((prod, idx) => {
      const productEntity = {
        "@type": "Product",
        name: prod.name,
        description: prod.description,
        category:
          prod.collection === "Dhoop"
            ? "Botanical Dhoop Cones"
            : "Botanical Incense Sticks",
        image: `${siteUrl}${prod.imageFallback || prod.image}`,
        url: `${siteUrl}/collection#${prod.slug}`,
        brand: {
          "@type": "Brand",
          name: SITE_CONFIG.brand.name,
        },
        manufacturer: {
          "@type": "Organization",
          name: SITE_CONFIG.brand.name,
        },
        material: "Recovered post-ritual temple flowers and natural botanical binders",
      };

      if (typeof prod.price === "number" && prod.price > 0) {
        productEntity.offers = {
          "@type": "Offer",
          priceCurrency: prod.priceCurrency || "INR",
          price: String(prod.price),
          url: `${siteUrl}/collection#${prod.slug}`,
        };
      }

      return {
        "@type": "ListItem",
        position: idx + 1,
        item: productEntity,
      };
    });

    graph.push({
      "@type": "ItemList",
      name: "PUNARVA Botanical Incense & Dhoop Collection",
      itemListElement: productItems,
    });
  }

  const payload = {
    "@context": "https://schema.org",
    "@graph": graph,
  };

  return `<script type="application/ld+json">\n${JSON.stringify(payload, null, 2)}\n  </script>`;
}

function generateSeoFiles() {
  fs.mkdirSync(PUBLIC_DIR, { recursive: true });
  const siteUrl = SITE_CONFIG.siteUrl;
  const today = new Date().toISOString().slice(0, 10);

  const robotsTxt = `User-agent: *
Allow: /
Disallow: /order
Disallow: /admin

Sitemap: ${siteUrl}/sitemap.xml
`;
  fs.writeFileSync(path.join(PUBLIC_DIR, "robots.txt"), robotsTxt, "utf8");

  const urlEntries = Object.values(SITE_CONFIG.pages)
    .filter((p) => p.includeInSitemap)
    .map((p) => {
      const loc = p.path === "/" ? `${siteUrl}/` : `${siteUrl}${p.path}`;
      return `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`;
    })
    .join("\n");

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>
`;
  fs.writeFileSync(path.join(PUBLIC_DIR, "sitemap.xml"), sitemapXml, "utf8");
}

function punarvaTemplatePlugin() {
  const fileToPageKey = {};
  for (const [key, meta] of Object.entries(SITE_CONFIG.pages)) {
    fileToPageKey[meta.file] = key;
  }

  return {
    name: "punarva-template-plugin",
    buildStart() {
      generateSeoFiles();
    },
    configureServer(server) {
      generateSeoFiles();
      server.middlewares.use((req, _res, next) => {
        const cleanPath = (req.url || "/").split("?")[0];
        if (cleanPath === "/admin") {
          req.url = "/admin.html" + (req.url.includes("?") ? `?${req.url.split("?")[1]}` : "");
          return next();
        }
        const routeMatch = Object.values(SITE_CONFIG.pages).find(
          (p) => p.path !== "/" && cleanPath === p.path
        );
        if (routeMatch) {
          req.url = `/${routeMatch.file}` + (req.url.includes("?") ? `?${req.url.split("?")[1]}` : "");
        }
        next();
      });
    },
    transformIndexHtml: {
      order: "pre",
      handler(html, ctx) {
        const fileName = path.basename(ctx.filename || "index.html");
        if (fileName === "admin.html") {
          // Admin page is completely isolated from public customer partials
          return html.replace(
            "{{CONFIG_BOOTSTRAP}}",
            `<script>window.__PUNARVA_SITE_CONFIG__ = ${JSON.stringify(SITE_CONFIG)};</script>`
          );
        }

        const pageKey = fileToPageKey[fileName] || "home";
        const pageMeta = SITE_CONFIG.pages[pageKey];
        const canonicalUrl =
          pageMeta.path === "/"
            ? `${SITE_CONFIG.siteUrl}/`
            : `${SITE_CONFIG.siteUrl}${pageMeta.path}`;

        const headPartial = fs.readFileSync(path.join(PARTIALS_DIR, "head-seo.html"), "utf8");
        const headerPartial = fs.readFileSync(path.join(PARTIALS_DIR, "header.html"), "utf8");
        const footerPartial = fs.readFileSync(path.join(PARTIALS_DIR, "footer.html"), "utf8");
        const overlaysPartial = fs.readFileSync(path.join(PARTIALS_DIR, "overlays.html"), "utf8");

        const jsonLd = buildJsonLd(pageKey, pageMeta, canonicalUrl);
        const configBootstrap = `<script>window.__PUNARVA_SITE_CONFIG__ = ${JSON.stringify(SITE_CONFIG)};</script>`;

        const renderedHead = headPartial
          .replace(/\{\{PAGE_TITLE\}\}/g, escapeHtmlAttr(pageMeta.title))
          .replace(/\{\{PAGE_DESCRIPTION\}\}/g, escapeHtmlAttr(pageMeta.description))
          .replace(/\{\{PAGE_ROBOTS\}\}/g, escapeHtmlAttr(pageMeta.robots))
          .replace(/\{\{CANONICAL_URL\}\}/g, escapeHtmlAttr(canonicalUrl))
          .replace(/\{\{SITE_NAME\}\}/g, escapeHtmlAttr(SITE_CONFIG.brand.name))
          .replace(
            /\{\{OG_IMAGE\}\}/g,
            escapeHtmlAttr(`${SITE_CONFIG.siteUrl}${SITE_CONFIG.brand.ogImagePath}`)
          )
          .replace("{{JSON_LD}}", jsonLd)
          .replace("{{CONFIG_BOOTSTRAP}}", configBootstrap);

        const isHome = pageKey === "home";
        let renderedHeader = headerPartial
          .replace("{{HEADER_MODE}}", isHome ? "hero" : "solid")
          .replace(
            "{{HEADER_CLASS}}",
            isHome
              ? "fixed top-0 left-0 right-0 bg-gradient-to-b from-[#12100E]/75 to-transparent border-transparent"
              : "sticky top-0 left-0 right-0 bg-forest/95 backdrop-blur-md border-ivory/10"
          );

        for (const k of ["home", "story", "collection", "process", "sustainability", "contact"]) {
          const activeClasses =
            k === pageKey ? "text-gold border-b border-gold" : "hover:text-gold";
          renderedHeader = renderedHeader.replace(`{{NAV_ACTIVE_${k}}}`, activeClasses);
        }

        const renderedFooter = footerPartial.replace(
          "{{FOOTER_SOCIAL_HTML}}",
          buildFooterSocialHtml()
        );

        return html
          .replace("{{HEAD_SEO}}", renderedHead)
          .replace("{{HEADER}}", renderedHeader)
          .replace("{{FOOTER}}", renderedFooter)
          .replace("{{OVERLAYS}}", overlaysPartial);
      },
    },
  };
}

export default defineConfig({
  root: "src",
  publicDir: "../public",
  plugins: [punarvaTemplatePlugin()],
  build: {
    outDir: "../dist",
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: path.resolve(SRC_DIR, "index.html"),
        story: path.resolve(SRC_DIR, "our-story.html"),
        collection: path.resolve(SRC_DIR, "collection.html"),
        process: path.resolve(SRC_DIR, "our-process.html"),
        sustainability: path.resolve(SRC_DIR, "sustainability.html"),
        contact: path.resolve(SRC_DIR, "contact.html"),
        order: path.resolve(SRC_DIR, "order.html"),
        admin: path.resolve(SRC_DIR, "admin.html"),
      },
    },
  },
});
