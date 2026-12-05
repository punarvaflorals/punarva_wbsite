/**
 * PUNARVA — Build-Time & SSR HTML Fragment Generators
 * -------------------------------------------------------------------
 * Renders core public sections (Homepage Product Showcase, Collection
 * Four-Edition Detail Sections, and Our Process Six-Stage Documentary)
 * directly into HTML from SITE_CONFIG so crawlers and initial page
 * loads receive complete, authentic semantic content before JS runs.
 */

export function escapeHtml(str) {
  return String(str == null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const COMPOSITION_PALETTE = [
  "#173D30",
  "#215241",
  "#8B9B7C",
  "#B89552",
  "#CDB076",
  "#9E7E40",
  "#5A4E43",
  "#302820",
  "#A7B599",
];

function buildPicture(item, imgClass, eager = false) {
  const webp = escapeHtml(item.image || item.src);
  const fallback = escapeHtml(item.imageFallback || item.fallback || item.image || item.src);
  const alt = escapeHtml(item.imageAlt || item.alt || item.name || "PUNARVA Botanical Fragrance");
  const w = item.imageWidth || item.width || 1200;
  const h = item.imageHeight || item.height || 896;
  const loadingAttr = eager ? "" : ' loading="lazy"';
  return `<picture>
              <source srcset="${webp}" type="image/webp" />
              <img src="${fallback}" alt="${alt}" width="${w}" height="${h}" decoding="async"${loadingAttr} class="${imgClass}" />
            </picture>`;
}

export function buildIngredientsDisclosureHtml(prod, openByDefault = false) {
  const hasFormulation = Array.isArray(prod.ingredients) && prod.ingredients.length > 0;
  const openAttr = openByDefault ? " open" : "";

  let bodyHtml = "";
  if (hasFormulation) {
    const stackedSegments = prod.ingredients
      .map((item, idx) => {
        const color = COMPOSITION_PALETTE[idx % COMPOSITION_PALETTE.length];
        return `<div style="width:${Number(item.percentage)}%;background-color:${color};" title="${escapeHtml(item.name)}: ${Number(item.percentage)}%"></div>`;
      })
      .join("");

    const rows = prod.ingredients
      .map((item, idx) => {
        const color = COMPOSITION_PALETTE[idx % COMPOSITION_PALETTE.length];
        const pct = Number(item.percentage);
        return `<li class="py-1.5 border-b border-charcoal/10 last:border-b-0">
          <div class="flex items-center justify-between gap-3 text-xs">
            <span class="flex items-center gap-2 text-charcoal min-w-0">
              <span class="w-2 h-2 shrink-0" style="background-color:${color};" aria-hidden="true"></span>
              <span class="text-charcoal-muted font-mono text-[10px]">${idx + 1}.</span>
              <span class="truncate sm:whitespace-normal">${escapeHtml(item.name)}</span>
            </span>
            <span class="font-medium text-forest shrink-0 tabular-nums">${pct}%</span>
          </div>
          <div class="mt-1 h-1 w-full bg-cream overflow-hidden">
            <div class="h-full" style="width:${pct}%;background-color:${color};"></div>
          </div>
        </li>`;
      })
      .join("");

    const totalPct = prod.ingredients.reduce((sum, item) => sum + Number(item.percentage || 0), 0);
    bodyHtml = `<div class="mt-3 space-y-3">
      <div class="h-2.5 w-full flex overflow-hidden border border-charcoal/15 bg-cream" role="img" aria-label="Botanical composition breakdown totaling ${totalPct}%">${stackedSegments}</div>
      <ol class="space-y-0.5">${rows}</ol>
      <div class="pt-2 border-t border-charcoal/15 flex items-center justify-between text-[11px] uppercase tracking-nav">
        <span class="text-charcoal-muted">Verified Botanical Composition</span>
        <span class="text-forest font-semibold">Total: ${totalPct}%</span>
      </div>
    </div>`;
  } else {
    bodyHtml = `<div class="mt-3 p-3 bg-cream/65 border border-charcoal/10 text-xs text-charcoal/85 leading-relaxed">
      <p>${escapeHtml(prod.ingredientsSummary || "Crafted with sandalwood and recovered post-ritual temple flowers.")}</p>
    </div>`;
  }

  return `<details class="group/ing border border-charcoal/15 bg-ivory/90 px-4 py-3"${openAttr}>
    <summary class="flex items-center justify-between gap-2 cursor-pointer list-none text-[11px] uppercase tracking-nav text-forest font-semibold select-none">
      <span>Ingredients &amp; Composition</span>
      <span class="flex items-center gap-2 text-[10px] font-normal text-charcoal-muted">
        <span>${hasFormulation ? "Verified Breakdown" : "Crafted with Temple Flowers"}</span>
        <svg class="w-3.5 h-3.5 transition-transform duration-200 group-open/ing:rotate-180" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M5 7.5l5 5 5-5"/></svg>
      </span>
    </summary>
    ${bodyHtml}
  </details>`;
}

function computeDiscountPercent(prod) {
  if (
    typeof prod.originalPrice === "number" &&
    typeof prod.price === "number" &&
    prod.originalPrice > prod.price &&
    prod.price > 0
  ) {
    return Math.round(((prod.originalPrice - prod.price) / prod.originalPrice) * 100);
  }
  return 0;
}

export function renderHomeProductsHtml(config) {
  return config.products
    .map((prod, idx) => {
      const delayAttr = idx > 0 ? ` data-reveal-delay="${idx * 90}"` : "";
      const packCount = escapeHtml(prod.weight);
      const discountPct = computeDiscountPercent(prod);
      const origPriceHtml =
        typeof prod.originalPrice === "number" && prod.originalPrice > 0
          ? `<span class="line-through text-charcoal-muted/75 font-normal">₹${escapeHtml(prod.originalPrice.toLocaleString("en-IN"))}</span> `
          : "";
      const discountBadgeHtml =
        discountPct > 0
          ? ` <span class="px-1.5 py-0.5 text-[9px] uppercase tracking-editorial bg-gold/20 text-forest border border-gold/40 font-semibold">${discountPct}% OFF</span>`
          : "";
      const priceHtml =
        typeof prod.price === "number" && prod.price > 0
          ? `<span class="text-forest font-semibold inline-flex items-center gap-1.5">${origPriceHtml}<span>₹${escapeHtml(prod.price.toLocaleString("en-IN"))}</span>${discountBadgeHtml}</span>`
          : "";
      return `<article class="editorial-card bg-cream/45 border border-charcoal/10 flex flex-col justify-between group hover:border-gold/80" data-reveal${delayAttr}>
        <div>
          <a href="/collection#${escapeHtml(prod.slug)}" class="block editorial-img-wrap aspect-[4/5] bg-cream" aria-label="View ${escapeHtml(prod.name)}">
            ${buildPicture(prod, "w-full h-full object-cover")}
            <div class="absolute top-3 left-3 bg-ivory/95 px-2.5 py-1 text-[9px] uppercase tracking-nav text-forest border border-charcoal/10">${escapeHtml(prod.collectionTitle)}</div>
          </a>
          <div class="p-5 sm:p-6">
            <div class="flex flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-editorial text-charcoal-muted mb-1.5">
              <span>${escapeHtml(prod.edition || "")}</span>
              <span class="text-forest font-semibold shrink-0 flex items-center gap-1.5">${packCount}${priceHtml ? ` · ${priceHtml}` : ""}</span>
            </div>
            <h3 class="font-serif text-2xl text-charcoal leading-snug">
              <a href="/collection#${escapeHtml(prod.slug)}" class="hover:text-forest transition-colors">${escapeHtml(prod.name)}</a>
            </h3>
            <p class="mt-2.5 text-xs text-charcoal/80 font-light leading-relaxed line-clamp-3">${escapeHtml(prod.shortDescription || prod.description)}</p>
          </div>
        </div>
        <div class="px-5 sm:px-6 pb-5 pt-3 border-t border-charcoal/10 flex items-center justify-between gap-2">
          <button type="button" data-open-prod="${escapeHtml(prod.id)}" class="luxury-link text-[10px] uppercase tracking-nav text-forest hover:text-gold transition-colors">Inspect Edition</button>
          <a href="/contact?product=${encodeURIComponent(prod.id)}&intent=order#enquiry-form" class="px-3.5 py-2 bg-forest text-ivory text-[10px] uppercase tracking-nav hover:bg-gold hover:text-forest-deep transition-colors">Enquire to Order</a>
        </div>
      </article>`;
    })
    .join("\n          ");
}

export function renderCollectionProductsHtml(config) {
  return config.products
    .map((prod, idx) => {
      const views = Array.isArray(prod.gallery) && prod.gallery.length > 0 ? prod.gallery : [];
      const thumbsHtml = views
        .map((v, vIdx) => {
          const ringClass =
            vIdx === 0
              ? "border-forest ring-1 ring-forest opacity-100"
              : "border-charcoal/20 opacity-75 hover:opacity-100";
          return `<button type="button" data-card-gallery-target="${escapeHtml(prod.id)}" data-gallery-webp="${escapeHtml(v.src)}" data-gallery-src="${escapeHtml(v.fallback || v.src)}" data-gallery-alt="${escapeHtml(v.alt)}" class="card-thumb-btn text-left border ${ringClass} bg-ivory transition-all overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-gold">
            <picture>
              <source srcset="${escapeHtml(v.src)}" type="image/webp" />
              <img src="${escapeHtml(v.fallback || v.src)}" alt="${escapeHtml(v.alt)}" width="${v.width || 900}" height="${v.height || 1125}" loading="lazy" decoding="async" class="w-full aspect-square object-cover" />
            </picture>
            <span class="block px-1.5 py-1 text-[9px] uppercase tracking-editorial text-charcoal truncate">${escapeHtml(v.label)}</span>
          </button>`;
        })
        .join("\n              ");

      const numLabel = String(idx + 1).padStart(2, "0");
      const discountPct = computeDiscountPercent(prod);
      const orderHref = `/contact?product=${encodeURIComponent(prod.id)}&intent=order#enquiry-form`;
      const wholesaleHref = `/contact?product=${encodeURIComponent(prod.id)}&intent=wholesale#enquiry-form`;
      const availabilityHref = `/contact?product=${encodeURIComponent(prod.id)}&intent=availability#enquiry-form`;

      return `<article id="${escapeHtml(prod.slug)}" data-product-category="${escapeHtml(prod.collection)}" class="product-detail-card bg-cream/35 border border-charcoal/12 overflow-hidden shadow-sm">
        <div class="grid grid-cols-1 lg:grid-cols-12">
          <!-- Left: Primary Product Photography + 4-View Genuine Gallery Switcher -->
          <div class="lg:col-span-5 bg-cream/65 p-5 sm:p-8 flex flex-col justify-between gap-4 border-b lg:border-b-0 lg:border-r border-charcoal/10">
            <div class="editorial-img-wrap aspect-[4/5] bg-ivory border border-charcoal/10 cursor-pointer" data-open-prod="${escapeHtml(prod.id)}">
              <picture>
                <source id="card-main-webp-${escapeHtml(prod.id)}" srcset="${escapeHtml(prod.image)}" type="image/webp" />
                <img
                  id="card-main-img-${escapeHtml(prod.id)}"
                  src="${escapeHtml(prod.imageFallback || prod.image)}"
                  alt="${escapeHtml(prod.imageAlt)}"
                  width="${prod.imageWidth || 1200}"
                  height="${prod.imageHeight || 1502}"
                  loading="${idx === 0 ? "eager" : "lazy"}"
                  decoding="async"
                  class="w-full h-full object-cover transition-opacity duration-300"
                />
              </picture>
              <span class="absolute top-3 left-3 bg-ivory/95 px-2.5 py-1 text-[10px] uppercase tracking-nav text-forest border border-charcoal/10">
                ${escapeHtml(numLabel)} · ${escapeHtml(prod.collectionTitle)}
              </span>
            </div>

            <div class="grid grid-cols-4 gap-2" aria-label="${escapeHtml(prod.name)} gallery views">
              ${thumbsHtml}
            </div>
          </div>

          <!-- Right: Verified Edition Specifications, Composition & Enquiry Flows -->
          <div class="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-6 bg-ivory/95">
            <div>
              <div class="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-charcoal/10">
                <span class="text-[11px] uppercase tracking-nav text-gold font-semibold">${escapeHtml(prod.collectionTitle)} · ${escapeHtml(prod.edition || "")}</span>
                <div class="flex flex-wrap items-center gap-2.5">
                  <span class="px-3 py-1 text-[10px] uppercase tracking-editorial bg-botanical/20 text-forest font-medium">${escapeHtml(prod.weight)}</span>
                  ${
                    typeof prod.price === "number" && prod.price > 0
                      ? `<span class="inline-flex items-center gap-2">${
                          typeof prod.originalPrice === "number" && prod.originalPrice > 0
                            ? `<span class="text-sm text-charcoal-muted line-through">₹${escapeHtml(prod.originalPrice.toLocaleString("en-IN"))}</span>`
                            : ""
                        }<span class="font-serif text-2xl text-forest font-medium">₹${escapeHtml(prod.price.toLocaleString("en-IN"))}</span>${
                          discountPct > 0
                            ? `<span class="px-2 py-0.5 text-[10px] uppercase tracking-nav bg-gold/20 text-forest border border-gold/40 font-semibold">${discountPct}% OFF</span>`
                            : ""
                        }</span>`
                      : ""
                  }
                </div>
              </div>

              <h2 class="font-serif text-3xl sm:text-4xl text-charcoal mt-5 leading-tight">${escapeHtml(prod.name)}</h2>
              <p class="mt-3 text-sm sm:text-[15px] text-charcoal/85 font-light leading-relaxed">${escapeHtml(prod.description)}</p>

              <!-- Verified Key Specifications -->
              <div class="mt-6 pt-5 border-t border-charcoal/10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <span class="block text-[10px] uppercase tracking-nav text-charcoal-muted">Pack Count</span>
                  <span class="text-charcoal font-medium mt-0.5 block">${escapeHtml(prod.weight)}</span>
                </div>
                <div>
                  <span class="block text-[10px] uppercase tracking-nav text-charcoal-muted">Packaging</span>
                  <span class="text-charcoal font-light mt-0.5 block">${escapeHtml((prod.specifications && prod.specifications.packaging) || "Printed Paperboard Carton")}</span>
                </div>
                <div>
                  <span class="block text-[10px] uppercase tracking-nav text-charcoal-muted">Origin</span>
                  <span class="text-charcoal font-light mt-0.5 block">${escapeHtml((prod.specifications && prod.specifications.origin) || "Mysuru, Karnataka, India")}</span>
                </div>
              </div>

              <div class="mt-4 pt-4 border-t border-charcoal/10 text-xs">
                <span class="block text-[10px] uppercase tracking-nav text-charcoal-muted">Fragrance Profile</span>
                <span class="text-charcoal font-light mt-1 block">${escapeHtml(prod.notes)}</span>
              </div>

              <!-- Verified Ingredient Composition -->
              <div class="mt-5">
                ${buildIngredientsDisclosureHtml(prod, Array.isArray(prod.ingredients))}
              </div>

              <!-- Ritual Guidance -->
              <div class="mt-4 p-4 bg-cream/45 border border-charcoal/10 text-xs">
                <span class="block text-[10px] uppercase tracking-nav text-forest font-semibold">Ritual Guidance</span>
                <p class="mt-1 text-charcoal/85 font-light leading-relaxed">${escapeHtml(prod.howToUse)}</p>
              </div>
            </div>

            <!-- Enquiry-Based Purchasing Actions -->
            <div class="pt-5 border-t border-charcoal/10 space-y-3">
              <div class="flex flex-wrap items-center gap-2.5">
                <a href="${orderHref}" data-enquire-product="${escapeHtml(prod.id)}" data-enquire-intent="order" class="px-6 py-3.5 bg-forest text-ivory text-[11px] uppercase tracking-nav hover:bg-gold hover:text-forest-deep transition-colors">
                  Enquire to Order
                </a>
                <a href="${wholesaleHref}" data-enquire-product="${escapeHtml(prod.id)}" data-enquire-intent="wholesale" class="px-5 py-3.5 border border-forest text-forest text-[11px] uppercase tracking-nav hover:bg-forest hover:text-ivory transition-colors">
                  Request Wholesale Pricing
                </a>
                <a href="${availabilityHref}" data-enquire-product="${escapeHtml(prod.id)}" data-enquire-intent="availability" class="px-4 py-3.5 border border-charcoal/25 text-charcoal text-[11px] uppercase tracking-nav hover:bg-cream transition-colors">
                  Contact for Availability
                </a>
              </div>
              <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] text-charcoal-muted">
                <span>Direct email correspondence via <a href="mailto:${escapeHtml(config.contact.email)}" class="text-forest underline underline-offset-4">${escapeHtml(config.contact.email)}</a></span>
                <button type="button" data-open-prod="${escapeHtml(prod.id)}" class="text-forest uppercase tracking-nav text-[10px] hover:text-gold underline underline-offset-4">
                  Full-Screen Gallery →
                </button>
              </div>
            </div>
          </div>
        </div>
      </article>`;
    })
    .join("\n\n          ");
}

export function renderProcessStagesHtml(config) {
  return config.processStages
    .map((st, idx) => {
      const isEven = idx % 2 === 1;
      const delayAttr = idx > 0 ? ` data-reveal-delay="${Math.min(idx * 60, 240)}"` : "";
      return `<article data-process-stage="${escapeHtml(st.num)}" class="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-14 border-b border-charcoal/10 last:border-b-0" data-reveal${delayAttr}>
        <span class="hidden lg:flex items-center justify-center absolute -left-[46px] top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-ivory border-2 border-gold text-[10px] font-mono text-forest font-semibold z-10 shadow-sm" aria-hidden="true">${escapeHtml(st.num)}</span>
        <div class="lg:col-span-5 ${isEven ? "lg:order-2" : ""}">
          <div class="editorial-img-wrap border border-charcoal/10 aspect-[4/3] bg-cream shadow-sm" data-reveal-mask>
            ${buildPicture(st, "w-full h-full object-cover", idx === 0)}
          </div>
        </div>
        <div class="lg:col-span-7 ${isEven ? "lg:order-1" : ""}">
          <div class="flex items-center gap-3 mb-3">
            <span class="font-serif text-3xl sm:text-4xl text-gold">${escapeHtml(st.num)}</span>
            <span class="text-[10px] uppercase tracking-nav px-3 py-1 bg-cream text-forest font-medium">${escapeHtml(st.status)}</span>
          </div>
          <h2 class="font-serif text-3xl sm:text-4xl text-charcoal leading-tight">${escapeHtml(st.title)}</h2>
          <p class="text-xs uppercase tracking-editorial text-charcoal-muted mt-1.5">${escapeHtml(st.subtitle)}</p>
          <p class="mt-4 text-sm sm:text-base text-charcoal/85 font-light leading-relaxed max-w-2xl">${escapeHtml(st.desc)}</p>
        </div>
      </article>`;
    })
    .join("\n\n          ");
}
