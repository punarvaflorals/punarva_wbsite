/**
 * PUNARVA — Frontend Interactive & Motion Controller
 * Clean customer-facing storefront experience (admin tools isolated in /admin).
 */
(function () {
  const DEFAULT_CONFIG = window.__PUNARVA_SITE_CONFIG__ || {
    brand: {
      name: "PUNARVA",
      tagline: "Sacred Origins. Renewed Purpose.",
    },
    contact: {
      email: "punarvaflorals@gmail.com",
      locationDisplay: "Mysuru, Karnataka, India",
      streetAddress: "",
      postalCode: "",
      phone: "",
      openingHours: "",
      mapUrl: "",
      googleBusinessProfileUrl: "",
    },
    social: {
      instagram: { key: "instagram", label: "Instagram", handle: "", url: "" },
      youtube: { key: "youtube", label: "YouTube", handle: "", url: "" },
    },
    products: [],
    closedLoopNodes: [],
    processStages: [],
  };

  const STORAGE_KEYS = {
    config: "punarva_studio_preview_v5",
    bag: "punarva_ritual_bag_v5",
  };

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

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function formatPriceDisplay(price) {
    if (typeof price === "number" && !Number.isNaN(price) && price > 0) {
      return "₹" + price.toLocaleString("en-IN");
    }
    return "Enquire for Pricing";
  }

  function loadPreviewConfig() {
    const cfg = clone(DEFAULT_CONFIG);
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.config);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.brand && Array.isArray(parsed.products) && parsed.products.length) {
          return parsed;
        }
      }
    } catch (_err) {}
    return cfg;
  }

  function loadBag() {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.bag);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === "object") return parsed;
      }
    } catch (_err) {}
    return {};
  }

  function saveBag(bag) {
    try {
      localStorage.setItem(STORAGE_KEYS.bag, JSON.stringify(bag));
    } catch (_err) {}
  }

  const SITE_CONFIG = loadPreviewConfig();
  const ritualBag = loadBag();
  let activeCategoryFilter = "All";
  let activeProductModalId = null;
  let toastTimeout = null;

  function showToast(msg) {
    const toast = document.getElementById("toast-notification");
    const text = document.getElementById("toast-message");
    if (!toast || !text) return;
    text.textContent = msg;
    toast.classList.remove("hidden");
    toast.classList.add("flex");
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.add("hidden");
      toast.classList.remove("flex");
    }, 3200);
  }

  function getSocialIconSvg(key) {
    if (key === "instagram") {
      return '<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>';
    }
    return '<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="4" /><polygon points="10,9 16,12 10,15" fill="currentColor" stroke="none" /></svg>';
  }

  function buildPictureHtml(item, imgClass, eager) {
    const webp = escapeHtml(item.image || item.src);
    const fallback = escapeHtml(item.imageFallback || item.fallback || item.image || item.src);
    const alt = escapeHtml(item.imageAlt || item.alt || item.name || "PUNARVA Botanical Fragrance");
    const w = item.imageWidth || 1200;
    const h = item.imageHeight || 896;
    const loadingAttr = eager ? "" : ' loading="lazy"';
    return (
      "<picture>" +
      `<source srcset="${webp}" type="image/webp" />` +
      `<img src="${fallback}" alt="${alt}" width="${w}" height="${h}" decoding="async"${loadingAttr} class="${imgClass}" />` +
      "</picture>"
    );
  }

  function buildIngredientsAccordionHtml(prod, isOpenByDefault) {
    const hasFormulation = Array.isArray(prod.ingredients) && prod.ingredients.length > 0;
    const openAttr = isOpenByDefault ? " open" : "";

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
          return (
            '<li class="py-1.5 border-b border-charcoal/10 last:border-b-0">' +
            '<div class="flex items-center justify-between gap-3 text-xs">' +
            `<span class="flex items-center gap-2 text-charcoal min-w-0"><span class="w-2 h-2 shrink-0" style="background-color:${color};" aria-hidden="true"></span><span class="text-charcoal-muted font-mono text-[10px]">${idx + 1}.</span> <span class="truncate sm:whitespace-normal">${escapeHtml(item.name)}</span></span>` +
            `<span class="font-medium text-forest shrink-0 tabular-nums">${pct}%</span>` +
            "</div>" +
            '<div class="mt-1 h-1 w-full bg-cream overflow-hidden">' +
            `<div class="h-full" style="width:${pct}%;background-color:${color};"></div>` +
            "</div>" +
            "</li>"
          );
        })
        .join("");

      const totalPct = prod.ingredients.reduce((sum, item) => sum + Number(item.percentage || 0), 0);

      bodyHtml =
        `<div class="mt-3 space-y-3">` +
        `<div class="h-2.5 w-full flex overflow-hidden border border-charcoal/15 bg-cream" role="img" aria-label="Horizontal botanical composition breakdown totaling ${totalPct}%">${stackedSegments}</div>` +
        `<ol class="space-y-0.5">${rows}</ol>` +
        `<div class="pt-2 border-t border-charcoal/15 flex items-center justify-between text-[11px] uppercase tracking-nav">` +
        `<span class="text-charcoal-muted">Verified Botanical Composition</span>` +
        `<span class="text-forest font-semibold">Total: ${totalPct}%</span>` +
        `</div>` +
        `</div>`;
    } else {
      bodyHtml =
        '<div class="mt-3 p-3 bg-cream/65 border border-charcoal/10 text-xs text-charcoal/80 leading-relaxed">' +
        `<p>${escapeHtml(prod.ingredientsSummary || "Formulation details awaiting verified confirmation.")}</p>` +
        "</div>";
    }

    return (
      `<details class="group/ing border border-charcoal/15 bg-ivory/80 px-4 py-3"${openAttr}>` +
      `<summary class="flex items-center justify-between gap-2 cursor-pointer list-none text-[11px] uppercase tracking-nav text-forest font-semibold select-none">` +
      `<span>Ingredients &amp; Composition</span>` +
      `<span class="flex items-center gap-2 text-[10px] font-normal text-charcoal-muted">` +
      `<span>${hasFormulation ? "Verified" : "Pending"}</span>` +
      `<svg class="w-3.5 h-3.5 transition-transform duration-200 group-open/ing:rotate-180" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M5 7.5l5 5 5-5"/></svg>` +
      `</span>` +
      `</summary>` +
      bodyHtml +
      `</details>`
    );
  }

  function renderProducts() {
    const homeGrid = document.getElementById("home-products-grid");
    const catGrid = document.getElementById("catalogue-products-grid");
    const countLabel = document.getElementById("collection-count-label");

    if (homeGrid) {
      homeGrid.innerHTML = "";
      SITE_CONFIG.products.forEach((prod, idx) => {
        const card = document.createElement("article");
        card.className =
          "editorial-card bg-cream/40 border border-charcoal/10 flex flex-col justify-between group hover:border-gold/80";
        card.setAttribute("data-reveal", "");
        if (idx > 0) card.setAttribute("data-reveal-delay", String(idx * 90));

        const ctaLabel =
          typeof prod.price === "number" && prod.price > 0
            ? `₹${prod.price.toLocaleString("en-IN")}`
            : "Enquire for Pricing";

        card.innerHTML =
          "<div>" +
          `<div class="editorial-img-wrap aspect-[4/5] bg-cream cursor-pointer" data-open-prod="${escapeHtml(prod.id)}">` +
          buildPictureHtml(prod, "w-full h-full object-cover", false) +
          `<div class="absolute top-3 left-3 bg-ivory/95 px-2.5 py-1 text-[9px] uppercase tracking-nav text-forest border border-charcoal/10">${escapeHtml(prod.collectionTitle)}</div>` +
          "</div>" +
          '<div class="p-5">' +
          '<div class="flex items-center justify-between gap-2 text-[10px] uppercase tracking-editorial text-charcoal-muted mb-1.5">' +
          `<span>${escapeHtml(prod.edition || "")}</span>` +
          `<span class="text-forest font-semibold shrink-0">${escapeHtml(prod.weight)}</span>` +
          "</div>" +
          `<h3 class="font-serif text-2xl text-charcoal leading-snug cursor-pointer hover:text-forest transition-colors" data-open-prod="${escapeHtml(prod.id)}">${escapeHtml(prod.name)}</h3>` +
          `<p class="mt-2.5 text-xs text-charcoal/80 font-light leading-relaxed line-clamp-3">${escapeHtml(prod.shortDescription || prod.description)}</p>` +
          "</div>" +
          "</div>" +
          '<div class="px-5 pb-5 pt-3 border-t border-charcoal/10 flex items-center justify-between gap-2">' +
          `<button type="button" data-open-prod="${escapeHtml(prod.id)}" class="luxury-link text-[10px] uppercase tracking-nav text-forest hover:text-gold transition-colors">Explore Product</button>` +
          `<button type="button" data-order-now="${escapeHtml(prod.id)}" class="px-3.5 py-2 bg-forest text-ivory text-[10px] uppercase tracking-nav hover:bg-gold hover:text-forest-deep transition-colors">${escapeHtml(ctaLabel)}</button>` +
          "</div>";
        homeGrid.appendChild(card);
      });
    }

    if (catGrid) {
      catGrid.innerHTML = "";
      const filtered = SITE_CONFIG.products.filter(
        (p) => activeCategoryFilter === "All" || p.collection === activeCategoryFilter
      );
      if (countLabel) {
        countLabel.textContent = `Showing ${filtered.length} Edition${
          filtered.length === 1 ? "" : "s"
        }`;
      }
      filtered.forEach((prod) => {
        const card = document.createElement("article");
        card.id = prod.slug || prod.id;
        card.className =
          "editorial-card bg-cream/40 border border-charcoal/10 grid grid-cols-1 sm:grid-cols-12 overflow-hidden group hover:border-gold/70";
        const hasConfirmedPrice = typeof prod.price === "number" && prod.price > 0;
        const priceDisplay = hasConfirmedPrice
          ? `₹${prod.price.toLocaleString("en-IN")}`
          : "Enquire for Pricing";

        card.innerHTML =
          `<div class="sm:col-span-5 editorial-img-wrap aspect-[4/5] sm:aspect-auto bg-cream cursor-pointer" data-open-prod="${escapeHtml(prod.id)}">` +
          buildPictureHtml(prod, "w-full h-full object-cover", false) +
          "</div>" +
          '<div class="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between">' +
          "<div>" +
          '<div class="flex items-center justify-between gap-2 flex-wrap">' +
          `<span class="text-[10px] uppercase tracking-nav text-gold font-semibold">${escapeHtml(prod.collectionTitle)} · ${escapeHtml(prod.edition || "")}</span>` +
          `<span class="font-serif text-base text-forest">${escapeHtml(priceDisplay)}</span>` +
          "</div>" +
          `<h2 class="font-serif text-2xl sm:text-3xl text-charcoal mt-2 cursor-pointer hover:text-forest transition-colors" data-open-prod="${escapeHtml(prod.id)}">${escapeHtml(prod.name)}</h2>` +
          `<p class="mt-2.5 text-xs sm:text-sm text-charcoal/85 font-light leading-relaxed">${escapeHtml(prod.description)}</p>` +
          '<div class="mt-4 pt-4 border-t border-charcoal/10 grid grid-cols-2 gap-3 text-xs">' +
          `<div><span class="text-charcoal-muted uppercase text-[10px] tracking-nav block">Pack Count</span><span class="text-charcoal font-medium">${escapeHtml(prod.weight)}</span></div>` +
          `<div><span class="text-charcoal-muted uppercase text-[10px] tracking-nav block">Origin</span><span class="text-charcoal">${escapeHtml((prod.specifications && prod.specifications.origin) || "Mysuru, India")}</span></div>` +
          "</div>" +
          `<div class="mt-4">${buildIngredientsAccordionHtml(prod, false)}</div>` +
          "</div>" +
          '<div class="mt-6 pt-4 border-t border-charcoal/10 flex flex-wrap items-center gap-2.5">' +
          `<button type="button" data-order-now="${escapeHtml(prod.id)}" class="px-5 py-3 bg-forest text-ivory text-[10px] uppercase tracking-nav hover:bg-gold hover:text-forest-deep transition-colors">${hasConfirmedPrice ? "Request Allocation" : "Enquire for Pricing"}</button>` +
          `<button type="button" data-add-bag="${escapeHtml(prod.id)}" class="px-4 py-3 border border-forest text-forest text-[10px] uppercase tracking-nav hover:bg-forest hover:text-ivory transition-colors">+ Selection</button>` +
          `<button type="button" data-open-prod="${escapeHtml(prod.id)}" class="px-4 py-3 border border-charcoal/20 text-[10px] uppercase tracking-nav text-charcoal hover:bg-cream transition-colors">Full Details</button>` +
          "</div>" +
          "</div>";
        catGrid.appendChild(card);
      });
    }
  }

  function renderProcessStages() {
    const container = document.getElementById("process-steps-container");
    if (!container) return;
    container.innerHTML = "";
    SITE_CONFIG.processStages.forEach((st, idx) => {
      const isEven = idx % 2 === 1;
      const row = document.createElement("article");
      row.className =
        "relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-14 border-b border-charcoal/10";
      row.setAttribute("data-reveal", "");
      row.innerHTML =
        `<span class="hidden lg:flex items-center justify-center absolute -left-[46px] top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-ivory border-2 border-gold text-[9px] font-mono text-forest font-semibold z-10" aria-hidden="true">${escapeHtml(st.num)}</span>` +
        `<div class="lg:col-span-5 ${isEven ? "lg:order-2" : ""}">` +
        '<div class="editorial-img-wrap border border-charcoal/10 aspect-[4/3] bg-cream" data-reveal-mask>' +
        buildPictureHtml(st, "w-full h-full object-cover", false) +
        "</div>" +
        "</div>" +
        `<div class="lg:col-span-7 ${isEven ? "lg:order-1" : ""}">` +
        '<div class="flex items-center gap-3 mb-3">' +
        `<span class="font-serif text-3xl text-gold">${escapeHtml(st.num)}</span>` +
        `<span class="text-[10px] uppercase tracking-nav px-3 py-1 bg-cream text-forest font-medium">${escapeHtml(st.status)}</span>` +
        "</div>" +
        `<h2 class="font-serif text-3xl sm:text-4xl text-charcoal">${escapeHtml(st.title)}</h2>` +
        `<p class="text-xs uppercase tracking-editorial text-charcoal-muted mt-1">${escapeHtml(st.subtitle)}</p>` +
        `<p class="mt-4 text-sm sm:text-base text-charcoal/85 font-light leading-relaxed max-w-2xl">${escapeHtml(st.desc)}</p>` +
        "</div>";
      container.appendChild(row);
    });
  }

  function renderContactDetails() {
    const email = SITE_CONFIG.contact.email || "punarvaflorals@gmail.com";
    const origin = SITE_CONFIG.contact.locationDisplay || "Mysuru, Karnataka, India";

    const originBadge = document.getElementById("hero-origin-badge");
    if (originBadge) originBadge.textContent = `${origin} · Botanical Fragrance House`;

    const footerOrigin = document.getElementById("footer-origin-text");
    if (footerOrigin) footerOrigin.textContent = origin;

    const footerEmail = document.getElementById("footer-email-link");
    if (footerEmail) {
      footerEmail.textContent = email;
      footerEmail.href = `mailto:${email}`;
    }

    const contactEmail = document.getElementById("contact-email-link");
    if (contactEmail) {
      contactEmail.textContent = email;
      contactEmail.href = `mailto:${email}`;
    }

    const addrDisplay = document.getElementById("contact-address-display");
    if (addrDisplay) {
      const parts = [
        SITE_CONFIG.contact.streetAddress,
        origin,
        SITE_CONFIG.contact.postalCode,
      ].filter(Boolean);
      addrDisplay.textContent = parts.join(", ");
    }

    const phoneBlock = document.getElementById("contact-phone-block");
    const phoneDisplay = document.getElementById("contact-phone-display");
    if (phoneBlock && phoneDisplay && SITE_CONFIG.contact.phone && SITE_CONFIG.contact.phone.trim()) {
      const cleanTel = SITE_CONFIG.contact.phone.replace(/[^+\d]/g, "");
      phoneDisplay.innerHTML = `<a href="tel:${escapeHtml(cleanTel)}" class="font-serif text-xl text-forest hover:text-gold">${escapeHtml(SITE_CONFIG.contact.phone)}</a>`;
      phoneBlock.classList.remove("hidden");
    }

    const hoursBlock = document.getElementById("contact-hours-block");
    const hoursDisplay = document.getElementById("contact-hours-display");
    if (hoursBlock && hoursDisplay) {
      const items = [];
      if (SITE_CONFIG.contact.openingHours) items.push(escapeHtml(SITE_CONFIG.contact.openingHours));
      if (SITE_CONFIG.contact.mapUrl) {
        items.push(
          `<a href="${escapeHtml(SITE_CONFIG.contact.mapUrl)}" target="_blank" rel="noopener noreferrer" class="text-forest underline underline-offset-4">View on Google Maps</a>`
        );
      }
      if (SITE_CONFIG.contact.googleBusinessProfileUrl) {
        items.push(
          `<a href="${escapeHtml(SITE_CONFIG.contact.googleBusinessProfileUrl)}" target="_blank" rel="noopener noreferrer" class="text-forest underline underline-offset-4">Google Business Profile</a>`
        );
      }
      if (items.length > 0) {
        hoursDisplay.innerHTML = items.join(" · ");
        hoursBlock.classList.remove("hidden");
      }
    }

    const contactSocial = document.getElementById("contact-social-links");
    if (contactSocial) {
      const channels = [SITE_CONFIG.social.instagram, SITE_CONFIG.social.youtube];
      contactSocial.innerHTML = channels
        .map((ch) => {
          const icon = getSocialIconSvg(ch.key);
          if (ch.url && ch.url.trim()) {
            return `<a href="${escapeHtml(ch.url.trim())}" target="_blank" rel="noopener noreferrer" aria-label="PUNARVA on ${escapeHtml(ch.label)}" class="inline-flex items-center gap-2 px-4 py-2.5 border border-forest text-forest uppercase tracking-nav text-[11px] hover:bg-forest hover:text-ivory transition-colors">${icon}<span>${escapeHtml(ch.label)}</span></a>`;
          }
          return `<button type="button" data-social-pending="${escapeHtml(ch.key)}" aria-label="PUNARVA ${escapeHtml(ch.label)} (Launching soon)" class="inline-flex items-center gap-2 px-4 py-2.5 border border-charcoal/25 text-charcoal hover:border-forest hover:text-forest uppercase tracking-nav text-[10px] transition-colors">${icon}<span>${escapeHtml(ch.label)}</span></button>`;
        })
        .join("");
    }
  }

  function setCategoryFilter(cat) {
    activeCategoryFilter = cat;
    document.querySelectorAll(".cat-filter-btn").forEach((b) => {
      if (b.getAttribute("data-cat-btn") === cat) {
        b.className =
          "cat-filter-btn px-5 py-2.5 text-xs uppercase tracking-nav bg-forest text-ivory transition-colors";
      } else {
        b.className =
          "cat-filter-btn px-5 py-2.5 text-xs uppercase tracking-nav bg-cream text-charcoal hover:bg-forest/10 transition-colors";
      }
    });
    renderProducts();
  }

  function setActiveLoopNode(idx) {
    const nodeData = SITE_CONFIG.closedLoopNodes[idx];
    if (!nodeData) return;
    const badge = document.getElementById("loop-stage-badge");
    const title = document.getElementById("loop-stage-title");
    const desc = document.getElementById("loop-stage-desc");
    if (badge) badge.textContent = nodeData.step;
    if (title) title.textContent = nodeData.title;
    if (desc) desc.textContent = nodeData.desc;

    document.querySelectorAll(".loop-pill").forEach((p) => {
      const pIdx = parseInt(p.getAttribute("data-loop-btn"), 10);
      p.className =
        pIdx === idx
          ? "loop-pill px-3 py-1.5 text-[10px] uppercase tracking-nav bg-forest text-ivory"
          : "loop-pill px-3 py-1.5 text-[10px] uppercase tracking-nav bg-cream text-charcoal hover:bg-forest/10";
    });

    document.querySelectorAll(".loop-node").forEach((g) => {
      const gIdx = parseInt(g.getAttribute("data-loop-index"), 10);
      const circle = g.querySelector("circle");
      const text = g.querySelector("text");
      if (circle && text) {
        if (gIdx === idx) {
          circle.setAttribute("fill", "#173D30");
          circle.setAttribute("stroke", "#B89552");
          text.setAttribute("fill", "#F7F1E5");
        } else {
          circle.setAttribute("fill", "#F7F1E5");
          circle.setAttribute("stroke", "#173D30");
          text.setAttribute("fill", "#173D30");
        }
      }
    });
  }

  function openProductModal(prodId) {
    const prod = SITE_CONFIG.products.find((p) => p.id === prodId);
    if (!prod) return;
    activeProductModalId = prod.id;

    document.getElementById("modal-product-collection").textContent = prod.collectionTitle;
    const editionEl = document.getElementById("modal-product-edition");
    if (editionEl) editionEl.textContent = prod.edition || "";

    const imgEl = document.getElementById("modal-product-img");
    imgEl.src = prod.imageFallback || prod.image;
    imgEl.alt = prod.imageAlt || prod.name;

    // Multi-view genuine product photography gallery switcher
    const galleryEl = document.getElementById("modal-product-gallery");
    if (galleryEl) {
      const views =
        Array.isArray(prod.gallery) && prod.gallery.length > 0
          ? prod.gallery
          : [{ label: "Packaging", src: prod.image, fallback: prod.imageFallback, alt: prod.imageAlt }];
      galleryEl.innerHTML = views
        .map((v, i) => {
          const activeRing = i === 0 ? "border-forest ring-1 ring-forest" : "border-charcoal/20 opacity-75 hover:opacity-100";
          return (
            `<button type="button" data-gallery-idx="${i}" class="gallery-thumb-btn text-left border ${activeRing} bg-ivory transition-all overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-gold">` +
            `<img src="${escapeHtml(v.fallback || v.src)}" alt="${escapeHtml(v.alt)}" class="w-full aspect-square object-cover" />` +
            `<span class="block px-1.5 py-1 text-[9px] uppercase tracking-editorial text-charcoal truncate">${escapeHtml(v.label)}</span>` +
            `</button>`
          );
        })
        .join("");

      galleryEl.querySelectorAll(".gallery-thumb-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = parseInt(btn.getAttribute("data-gallery-idx"), 10);
          const chosen = views[idx];
          if (!chosen) return;
          imgEl.style.opacity = "0.25";
          setTimeout(() => {
            imgEl.src = chosen.fallback || chosen.src;
            imgEl.alt = chosen.alt || prod.name;
            imgEl.style.opacity = "1";
          }, 120);
          galleryEl.querySelectorAll(".gallery-thumb-btn").forEach((b) => {
            b.className =
              "gallery-thumb-btn text-left border border-charcoal/20 opacity-75 hover:opacity-100 bg-ivory transition-all overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-gold";
          });
          btn.className =
            "gallery-thumb-btn text-left border border-forest ring-1 ring-forest bg-ivory transition-all overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-gold";
        });
      });
    }

    document.getElementById("modal-product-status").textContent = prod.collectionTitle;
    document.getElementById("modal-product-price").textContent = formatPriceDisplay(prod.price);
    document.getElementById("modal-product-name").textContent = prod.name;
    document.getElementById("modal-product-desc").textContent = prod.description;
    document.getElementById("modal-product-notes").textContent = prod.notes;
    document.getElementById("modal-product-weight").textContent = prod.weight;

    const netEl = document.getElementById("modal-product-netweight");
    if (netEl) {
      netEl.textContent =
        (prod.specifications && prod.specifications.netWeight) || "Confirmed upon enquiry";
    }
    const origEl = document.getElementById("modal-product-origin");
    if (origEl) {
      origEl.textContent =
        (prod.specifications && prod.specifications.origin) || "Mysuru, Karnataka, India";
    }
    const howEl = document.getElementById("modal-product-howtouse");
    if (howEl) {
      howEl.textContent = prod.howToUse || "";
    }

    const ingPanel = document.getElementById("modal-product-ingredients-panel");
    if (ingPanel) {
      ingPanel.innerHTML = buildIngredientsAccordionHtml(prod, true);
    }

    const modal = document.getElementById("product-detail-modal");
    modal.classList.remove("hidden");
    modal.classList.add("flex");
  }

  function closeProductModal() {
    const modal = document.getElementById("product-detail-modal");
    if (!modal) return;
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }

  function addToBag(prodId, silent) {
    ritualBag[prodId] = (ritualBag[prodId] || 0) + 1;
    saveBag(ritualBag);
    renderBag();
    renderOrderPageItems();
    if (!silent) {
      const prod = SITE_CONFIG.products.find((p) => p.id === prodId);
      showToast((prod ? prod.name : "Edition") + " added to selection");
    }
  }

  function updateBagQty(prodId, delta) {
    if (!ritualBag[prodId]) return;
    ritualBag[prodId] += delta;
    if (ritualBag[prodId] <= 0) {
      delete ritualBag[prodId];
    }
    saveBag(ritualBag);
    renderBag();
    renderOrderPageItems();
  }

  function computeBagSummary() {
    let totalItems = 0;
    let totalConfirmedPrice = 0;
    let hasUnpricedItems = false;

    Object.keys(ritualBag).forEach((id) => {
      const qty = ritualBag[id];
      const prod = SITE_CONFIG.products.find((p) => p.id === id);
      if (prod && qty > 0) {
        totalItems += qty;
        if (typeof prod.price === "number" && prod.price > 0) {
          totalConfirmedPrice += prod.price * qty;
        } else {
          hasUnpricedItems = true;
        }
      }
    });

    let totalDisplay = "Enquire for Pricing";
    if (totalItems > 0) {
      if (totalConfirmedPrice > 0 && !hasUnpricedItems) {
        totalDisplay = "₹" + totalConfirmedPrice.toLocaleString("en-IN");
      } else if (totalConfirmedPrice > 0 && hasUnpricedItems) {
        totalDisplay = `₹${totalConfirmedPrice.toLocaleString("en-IN")} + quote items`;
      } else {
        totalDisplay = `${totalItems} item${totalItems === 1 ? "" : "s"} · Enquire for Pricing`;
      }
    }

    return { totalItems, totalConfirmedPrice, hasUnpricedItems, totalDisplay };
  }

  function renderBag() {
    const badge = document.getElementById("bag-count-badge");
    const container = document.getElementById("bag-items-container");
    const totalEl = document.getElementById("bag-total-display");

    const summary = computeBagSummary();
    if (badge) badge.textContent = String(summary.totalItems);
    if (totalEl) totalEl.textContent = summary.totalDisplay;

    if (!container) return;
    container.innerHTML = "";
    if (summary.totalItems === 0) {
      container.innerHTML =
        '<div class="py-12 text-center border border-dashed border-charcoal/20 p-6">' +
        '<p class="font-serif text-2xl text-charcoal/75">Your selection is empty.</p>' +
        '<p class="text-xs text-charcoal-muted mt-1">Explore PUNARVA Incense Sticks and Botanical Dhoop to assemble a private allocation enquiry.</p>' +
        "</div>";
      return;
    }

    Object.keys(ritualBag).forEach((id) => {
      const qty = ritualBag[id];
      const prod = SITE_CONFIG.products.find((p) => p.id === id);
      if (!prod || qty <= 0) return;
      const item = document.createElement("div");
      item.className =
        "p-4 bg-cream/55 border border-charcoal/10 flex items-center justify-between gap-4";
      item.innerHTML =
        "<div>" +
        `<span class="text-[9px] uppercase tracking-nav text-gold font-semibold">${escapeHtml(prod.collectionTitle)} · ${escapeHtml(prod.edition || "")}</span>` +
        `<h3 class="font-serif text-lg text-charcoal">${escapeHtml(prod.name)}</h3>` +
        `<span class="text-xs text-charcoal/75">${escapeHtml(prod.weight)} · ${escapeHtml(formatPriceDisplay(prod.price))}</span>` +
        "</div>" +
        '<div class="flex items-center gap-2 shrink-0">' +
        `<button type="button" data-bag-dec="${escapeHtml(prod.id)}" aria-label="Decrease quantity" class="w-7 h-7 border border-charcoal/25 text-xs hover:bg-ivory">−</button>` +
        `<span class="text-xs font-medium w-5 text-center">${qty}</span>` +
        `<button type="button" data-bag-inc="${escapeHtml(prod.id)}" aria-label="Increase quantity" class="w-7 h-7 border border-charcoal/25 text-xs hover:bg-ivory">+</button>` +
        "</div>";
      container.appendChild(item);
    });
  }

  function renderOrderPageItems() {
    const container = document.getElementById("order-items-container");
    const totalEl = document.getElementById("order-total-display");
    if (!container) return;

    const summary = computeBagSummary();
    if (totalEl) totalEl.textContent = summary.totalDisplay;

    container.innerHTML = "";
    if (summary.totalItems === 0) {
      container.innerHTML =
        '<div class="py-10 text-center border border-dashed border-charcoal/20 p-6 bg-ivory">' +
        '<p class="font-serif text-2xl text-charcoal/80">No editions selected yet.</p>' +
        '<p class="text-xs text-charcoal-muted mt-1">Select an edition below or browse <a href="/collection" class="text-forest underline">The Collection</a>.</p>' +
        "</div>";
      return;
    }

    Object.keys(ritualBag).forEach((id) => {
      const qty = ritualBag[id];
      const prod = SITE_CONFIG.products.find((p) => p.id === id);
      if (!prod || qty <= 0) return;
      const row = document.createElement("div");
      row.className =
        "p-4 bg-ivory border border-charcoal/10 flex items-center justify-between gap-4";
      row.innerHTML =
        '<div class="flex items-center gap-3 min-w-0">' +
        `<img src="${escapeHtml(prod.imageFallback || prod.image)}" alt="${escapeHtml(prod.name)}" width="56" height="56" class="w-14 h-14 object-cover shrink-0 bg-cream" />` +
        '<div class="min-w-0">' +
        `<span class="block text-[9px] uppercase tracking-nav text-gold font-semibold">${escapeHtml(prod.collectionTitle)}</span>` +
        `<h3 class="font-serif text-lg text-charcoal truncate">${escapeHtml(prod.name)}</h3>` +
        `<span class="text-xs text-charcoal-muted">${escapeHtml(prod.weight)} · ${escapeHtml(formatPriceDisplay(prod.price))}</span>` +
        "</div>" +
        "</div>" +
        '<div class="flex items-center gap-2 shrink-0">' +
        `<button type="button" data-bag-dec="${escapeHtml(prod.id)}" aria-label="Decrease quantity" class="w-7 h-7 border border-charcoal/25 text-xs hover:bg-cream">−</button>` +
        `<span class="text-xs font-medium w-5 text-center">${qty}</span>` +
        `<button type="button" data-bag-inc="${escapeHtml(prod.id)}" aria-label="Increase quantity" class="w-7 h-7 border border-charcoal/25 text-xs hover:bg-cream">+</button>` +
        "</div>";
      container.appendChild(row);
    });
  }

  function initOrderPage() {
    const quickSelect = document.getElementById("order-quick-add-select");
    const quickBtn = document.getElementById("order-quick-add-btn");
    const orderForm = document.getElementById("demo-order-form");
    if (!orderForm) return;

    const params = new URLSearchParams(window.location.search);
    const paramProduct = params.get("product");
    if (paramProduct) {
      const exists = SITE_CONFIG.products.find((p) => p.id === paramProduct);
      if (exists && !ritualBag[paramProduct]) {
        addToBag(paramProduct, true);
      }
      if (window.history && window.history.replaceState) {
        window.history.replaceState({}, "", "/order");
      }
    }

    if (quickSelect) {
      quickSelect.innerHTML = "";
      SITE_CONFIG.products.forEach((p) => {
        const opt = document.createElement("option");
        opt.value = p.id;
        opt.textContent = `${p.name} (${p.weight})`;
        quickSelect.appendChild(opt);
      });
      if (paramProduct && SITE_CONFIG.products.some((p) => p.id === paramProduct)) {
        quickSelect.value = paramProduct;
      }
    }

    if (quickBtn && quickSelect) {
      quickBtn.addEventListener("click", () => {
        if (quickSelect.value) {
          addToBag(quickSelect.value, false);
        }
      });
    }

    renderOrderPageItems();

    orderForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const errBox = document.getElementById("order-form-error");
      const name = document.getElementById("ord-name").value.trim();
      const email = document.getElementById("ord-email").value.trim();
      const phone = document.getElementById("ord-phone").value.trim();
      const orderType = document.getElementById("ord-type").value;
      const city = document.getElementById("ord-city").value.trim();
      const postal = document.getElementById("ord-postal").value.trim();
      const address = document.getElementById("ord-address").value.trim();
      const notes = document.getElementById("ord-notes").value.trim();
      const ack = document.getElementById("ord-demo-ack").checked;

      const summary = computeBagSummary();
      const errors = [];
      if (summary.totalItems === 0) {
        errors.push("Please select at least one PUNARVA edition.");
      }
      if (!name) errors.push("Full Name is required.");
      if (!email || !isValidEmail(email)) errors.push("Please enter a valid Email Address.");
      if (!city) errors.push("City & State are required.");
      if (!address) errors.push("Delivery Address is required.");
      if (!ack) {
        errors.push("Please confirm the enquiry-based allocation notice.");
      }

      if (errors.length > 0) {
        errBox.innerHTML = errors.map((msg) => `<p>• ${escapeHtml(msg)}</p>`).join("");
        errBox.classList.remove("hidden");
        return;
      }

      errBox.classList.add("hidden");

      const refId = "PUN-REQ-" + Math.floor(1000 + Math.random() * 9000);
      const itemLines = [];
      const itemHtmlList = [];
      Object.keys(ritualBag).forEach((id) => {
        const qty = ritualBag[id];
        const prod = SITE_CONFIG.products.find((p) => p.id === id);
        if (prod && qty > 0) {
          itemLines.push(`- ${prod.name} × ${qty} (${prod.weight})`);
          itemHtmlList.push(
            `<li class="flex justify-between gap-4 py-1.5 border-b border-charcoal/10"><span>${escapeHtml(prod.name)} × <strong>${qty}</strong></span><span class="text-charcoal-muted">${escapeHtml(formatPriceDisplay(prod.price))}</span></li>`
          );
        }
      });

      document.getElementById("conf-ref-id").textContent = refId;
      document.getElementById("conf-summary-details").innerHTML =
        `<div><span class="text-[10px] uppercase tracking-nav text-charcoal-muted block mb-1">Requested Editions</span><ul class="text-xs">${itemHtmlList.join("")}</ul></div>` +
        `<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs">` +
        `<div><span class="text-[10px] uppercase tracking-nav text-charcoal-muted block">Client</span><strong>${escapeHtml(name)}</strong><br/>${escapeHtml(email)}${phone ? `<br/>${escapeHtml(phone)}` : ""}</div>` +
        `<div><span class="text-[10px] uppercase tracking-nav text-charcoal-muted block">Destination (${escapeHtml(orderType)})</span>${escapeHtml(address)}<br/>${escapeHtml(city)}${postal ? ` — ${escapeHtml(postal)}` : ""}</div>` +
        `</div>` +
        (notes ? `<div class="text-xs"><span class="text-[10px] uppercase tracking-nav text-charcoal-muted block">Notes</span>${escapeHtml(notes)}</div>` : "");

      const targetEmail = SITE_CONFIG.contact.email || "punarvaflorals@gmail.com";
      const mailSubject = encodeURIComponent(`PUNARVA Allocation Enquiry — ${refId}`);
      const mailBody = encodeURIComponent(
        `Reference: ${refId}\nRequest Type: ${orderType}\n\nSelected Editions:\n${itemLines.join("\n")}\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone || "Not provided"}\nAddress: ${address}, ${city} ${postal}\nNotes: ${notes || "None"}`
      );
      const mailtoBtn = document.getElementById("conf-mailto-btn");
      mailtoBtn.href = `mailto:${targetEmail}?subject=${mailSubject}&body=${mailBody}`;
      mailtoBtn.textContent = `Send via Email (${targetEmail}) →`;

      document.getElementById("demo-order-form-card").classList.add("hidden");
      document.getElementById("demo-order-confirmation").classList.remove("hidden");
      showToast("Allocation summary prepared");
    });

    const newOrderBtn = document.getElementById("conf-new-order-btn");
    if (newOrderBtn) {
      newOrderBtn.addEventListener("click", () => {
        orderForm.reset();
        document.getElementById("demo-order-confirmation").classList.add("hidden");
        document.getElementById("demo-order-form-card").classList.remove("hidden");
      });
    }
  }

  function initScrollReveals() {
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = document.querySelectorAll("[data-reveal], [data-reveal-mask]");
    if (prefersReduced || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const delay = parseInt(el.getAttribute("data-reveal-delay") || "0", 10);
          if (delay > 0) {
            el.style.transitionDelay = `${delay}ms`;
          }
          el.classList.add("is-visible");
          obs.unobserve(el);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -36px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
  }

  function initScrollHeader() {
    const header = document.getElementById("main-header");
    if (!header) return;
    const isHeroMode = header.getAttribute("data-header-mode") === "hero";

    function updateHeader() {
      const scrolled = window.scrollY > 40;
      if (isHeroMode) {
        if (scrolled) {
          header.classList.remove(
            "bg-gradient-to-b",
            "from-[#12100E]/75",
            "to-transparent",
            "border-transparent"
          );
          header.classList.add(
            "bg-forest-deep/95",
            "backdrop-blur-md",
            "border-gold/20",
            "shadow-lg"
          );
        } else {
          header.classList.add(
            "bg-gradient-to-b",
            "from-[#12100E]/75",
            "to-transparent",
            "border-transparent"
          );
          header.classList.remove(
            "bg-forest-deep/95",
            "backdrop-blur-md",
            "border-gold/20",
            "shadow-lg"
          );
        }
      } else {
        if (scrolled) {
          header.classList.add("shadow-lg", "bg-forest-deep/95");
        } else {
          header.classList.remove("shadow-lg", "bg-forest-deep/95");
        }
      }
    }

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  function initParallaxAndProcessTimeline() {
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const parallaxEls = document.querySelectorAll("[data-parallax]");
    const timelineWrap = document.getElementById("process-timeline-wrapper");
    const timelineFill = document.getElementById("process-timeline-fill");
    if (!parallaxEls.length && (!timelineWrap || !timelineFill)) return;

    let ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        if (window.innerWidth >= 1024 && parallaxEls.length) {
          const vh = window.innerHeight;
          parallaxEls.forEach((el) => {
            const rect = el.getBoundingClientRect();
            const factor = parseFloat(el.getAttribute("data-parallax") || "0.05");
            const offset = (rect.top + rect.height / 2 - vh / 2) * factor;
            el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
          });
        }
        if (timelineWrap && timelineFill) {
          const rect = timelineWrap.getBoundingClientRect();
          const vh = window.innerHeight;
          const total = rect.height;
          const progressed = Math.min(Math.max(vh * 0.65 - rect.top, 0), total);
          const pct = total > 0 ? Math.round((progressed / total) * 100) : 0;
          timelineFill.style.height = `${pct}%`;
        }
        ticking = false;
      });
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  window.addEventListener("DOMContentLoaded", () => {
    renderContactDetails();
    renderProducts();
    renderProcessStages();
    renderBag();

    if (document.getElementById("catalogue-products-grid")) {
      const catParam = new URLSearchParams(window.location.search).get("category");
      if (catParam === "Incense" || catParam === "Dhoop") {
        setCategoryFilter(catParam);
      }
    }

    initOrderPage();
    initScrollHeader();
    initScrollReveals();
    initParallaxAndProcessTimeline();

    // Mobile menu
    const mobileMenu = document.getElementById("mobile-menu-overlay");
    const mobileOpenBtn = document.getElementById("mobile-menu-open-btn");
    const mobileCloseBtn = document.getElementById("mobile-menu-close-btn");
    if (mobileOpenBtn && mobileMenu) {
      mobileOpenBtn.addEventListener("click", () => {
        mobileMenu.classList.remove("hidden");
        mobileMenu.classList.add("flex");
        mobileOpenBtn.setAttribute("aria-expanded", "true");
      });
    }
    if (mobileCloseBtn && mobileMenu) {
      mobileCloseBtn.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
        mobileMenu.classList.remove("flex");
        if (mobileOpenBtn) mobileOpenBtn.setAttribute("aria-expanded", "false");
      });
    }

    // Category filter buttons
    document.querySelectorAll(".cat-filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        setCategoryFilter(btn.getAttribute("data-cat-btn"));
      });
    });

    // Closed Loop SVG Nodes & Pills (click + keyboard)
    document.querySelectorAll(".loop-node").forEach((node) => {
      const idx = parseInt(node.getAttribute("data-loop-index"), 10);
      node.addEventListener("click", () => setActiveLoopNode(idx));
      node.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setActiveLoopNode(idx);
        }
      });
    });
    document.querySelectorAll(".loop-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        setActiveLoopNode(parseInt(pill.getAttribute("data-loop-btn"), 10));
      });
    });

    // Sustainability Slider Estimator
    const slider = document.getElementById("flower-slider");
    if (slider) {
      slider.addEventListener("input", () => {
        const weeklyKg = parseInt(slider.value, 10) || 50;
        const annualKg = weeklyKg * 52;
        const dryKg = Math.round(annualKg * 0.31);
        const packs = Math.round((dryKg * 1000) / 50);
        document.getElementById("slider-kg-val").textContent = `${weeklyKg} kg / week`;
        document.getElementById("est-annual-kg").textContent =
          annualKg.toLocaleString("en-IN") + " kg";
        document.getElementById("est-dry-kg").textContent = dryKg.toLocaleString("en-IN") + " kg";
        document.getElementById("est-packs").textContent = "~" + packs.toLocaleString("en-IN");
      });
    }

    // Delegated Product, Bag & Social clicks
    document.body.addEventListener("click", (e) => {
      const openProdEl = e.target.closest("[data-open-prod]");
      if (openProdEl) {
        openProductModal(openProdEl.getAttribute("data-open-prod"));
        return;
      }
      const addBagEl = e.target.closest("[data-add-bag]");
      if (addBagEl) {
        addToBag(addBagEl.getAttribute("data-add-bag"), false);
        return;
      }
      const orderNowEl = e.target.closest("[data-order-now]");
      if (orderNowEl) {
        const prodId = orderNowEl.getAttribute("data-order-now");
        addToBag(prodId, true);
        window.location.href = `/order?product=${encodeURIComponent(prodId)}`;
        return;
      }
      const decEl = e.target.closest("[data-bag-dec]");
      if (decEl) {
        updateBagQty(decEl.getAttribute("data-bag-dec"), -1);
        return;
      }
      const incEl = e.target.closest("[data-bag-inc]");
      if (incEl) {
        updateBagQty(incEl.getAttribute("data-bag-inc"), 1);
        return;
      }
      const socialPending = e.target.closest("[data-social-pending]");
      if (socialPending) {
        const chKey = socialPending.getAttribute("data-social-pending");
        const chLabel = chKey === "instagram" ? "Instagram" : "YouTube";
        showToast(`Official PUNARVA ${chLabel} channel launching soon`);
      }
    });

    // Product Modal Controls
    const closeProdBtn = document.getElementById("close-product-modal-btn");
    if (closeProdBtn) closeProdBtn.addEventListener("click", closeProductModal);

    const modalOrderBtn = document.getElementById("modal-order-now-btn");
    if (modalOrderBtn) {
      modalOrderBtn.addEventListener("click", () => {
        if (activeProductModalId) {
          addToBag(activeProductModalId, true);
          window.location.href = `/order?product=${encodeURIComponent(activeProductModalId)}`;
        }
      });
    }

    const modalAddBtn = document.getElementById("modal-add-bag-btn");
    if (modalAddBtn) {
      modalAddBtn.addEventListener("click", () => {
        if (activeProductModalId) addToBag(activeProductModalId, false);
        closeProductModal();
      });
    }

    // Ritual Finder Modal
    const ritualModal = document.getElementById("ritual-finder-modal");
    function openRitualFinder() {
      if (!ritualModal) return;
      ritualModal.classList.remove("hidden");
      ritualModal.classList.add("flex");
    }
    function closeRitualFinder() {
      if (!ritualModal) return;
      ritualModal.classList.add("hidden");
      ritualModal.classList.remove("flex");
    }
    const openRitualBtn = document.getElementById("open-ritual-finder-btn");
    const sectionRitualBtn = document.getElementById("section-find-ritual-btn");
    const mobileRitualBtn = document.getElementById("mobile-open-ritual-btn");
    const closeRitualBtn = document.getElementById("close-ritual-modal-btn");

    if (openRitualBtn) openRitualBtn.addEventListener("click", openRitualFinder);
    if (sectionRitualBtn) sectionRitualBtn.addEventListener("click", openRitualFinder);
    if (mobileRitualBtn && mobileMenu) {
      mobileRitualBtn.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
        mobileMenu.classList.remove("flex");
        openRitualFinder();
      });
    }
    if (closeRitualBtn) closeRitualBtn.addEventListener("click", closeRitualFinder);

    const ritualMoods = {
      dawn: {
        tag: "Recommended Ritual · Incense Sticks",
        title: "Floral Incense Sticks — Ivory Edition",
        desc: "Ideal for early-morning stillness beside an open window. Crafted with 50% recycled dried temple flower powder, jigat, tulsi, and clove.",
        id: "floral-incense-ivory-box",
      },
      dusk: {
        tag: "Recommended Ritual · Botanical Dhoop",
        title: "Sandalwood Botanical Dhoop — Earth Edition",
        desc: "Suited for evening grounding—12 sandalwood dhoop cones crafted from recycled temple flowers in our earth-toned carton.",
        id: "sandalwood-dhoop-earth-box",
      },
      sanctuary: {
        tag: "Recommended Ritual · Incense Sticks",
        title: "Floral Incense Sticks — Earth Edition",
        desc: "Rich sandalwood, dried rose petal, agarwood, and frankincense undertones suited for reading and calm indoor spaces.",
        id: "floral-incense-earth-box",
      },
    };

    document.querySelectorAll(".ritual-mood-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mood = btn.getAttribute("data-ritual-mood");
        const data = ritualMoods[mood];
        if (!data) return;
        document.querySelectorAll(".ritual-mood-btn").forEach((b) => {
          b.className =
            "ritual-mood-btn p-4 text-left border border-charcoal/15 bg-cream/50 text-charcoal hover:border-forest transition-colors";
        });
        btn.className =
          "ritual-mood-btn p-4 text-left border border-forest bg-forest text-ivory transition-colors";
        document.getElementById("ritual-rec-tag").textContent = data.tag;
        document.getElementById("ritual-rec-title").textContent = data.title;
        document.getElementById("ritual-rec-desc").textContent = data.desc;
        document.getElementById("ritual-rec-select-btn").setAttribute("data-rec-id", data.id);
      });
    });

    const recSelectBtn = document.getElementById("ritual-rec-select-btn");
    if (recSelectBtn) {
      recSelectBtn.addEventListener("click", (e) => {
        const recId = e.currentTarget.getAttribute("data-rec-id");
        closeRitualFinder();
        openProductModal(recId);
      });
    }

    // Ritual Bag Drawer
    const bagDrawer = document.getElementById("ritual-bag-drawer");
    const openBagBtn = document.getElementById("open-bag-btn");
    const closeBagBtn = document.getElementById("close-bag-drawer-btn");
    const bagEnquiryBtn = document.getElementById("bag-proceed-enquiry-btn");

    if (openBagBtn && bagDrawer) {
      openBagBtn.addEventListener("click", () => {
        bagDrawer.classList.remove("hidden");
        bagDrawer.classList.add("flex");
      });
    }
    if (closeBagBtn && bagDrawer) {
      closeBagBtn.addEventListener("click", () => {
        bagDrawer.classList.add("hidden");
        bagDrawer.classList.remove("flex");
      });
    }
    if (bagEnquiryBtn) {
      bagEnquiryBtn.addEventListener("click", () => {
        window.location.href = "/contact?from=bag";
      });
    }

    // Legal Modal
    const legalModal = document.getElementById("legal-modal");
    const openLegalBtn = document.getElementById("footer-open-legal-btn");
    const closeLegalBtn = document.getElementById("close-legal-modal-btn");
    if (openLegalBtn && legalModal) {
      openLegalBtn.addEventListener("click", () => {
        legalModal.classList.remove("hidden");
        legalModal.classList.add("flex");
      });
    }
    if (closeLegalBtn && legalModal) {
      closeLegalBtn.addEventListener("click", () => {
        legalModal.classList.add("hidden");
        legalModal.classList.remove("flex");
      });
    }

    // Global Escape Key closes active modals / drawers
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      closeProductModal();
      closeRitualFinder();
      [mobileMenu, bagDrawer, legalModal].forEach((panel) => {
        if (panel && !panel.classList.contains("hidden")) {
          panel.classList.add("hidden");
          panel.classList.remove("flex");
        }
      });
    });

    // Contact Enquiry Form
    const contactForm = document.getElementById("contact-enquiry-form");
    if (contactForm) {
      if (new URLSearchParams(window.location.search).get("from") === "bag") {
        const summaryLines = [];
        Object.keys(ritualBag).forEach((id) => {
          const prod = SITE_CONFIG.products.find((p) => p.id === id);
          if (prod && ritualBag[id] > 0) {
            summaryLines.push(`- ${prod.name} × ${ritualBag[id]}`);
          }
        });
        if (summaryLines.length > 0) {
          document.getElementById("enq-message").value =
            "Hello PUNARVA,\n\nI would like to enquire about pricing and availability for:\n" +
            summaryLines.join("\n") +
            "\n\nThank you.";
        }
      }

      contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("enq-name").value.trim();
        const email = document.getElementById("enq-email").value.trim();
        const subjectEl = document.getElementById("enq-subject");
        const subject = subjectEl ? subjectEl.value.trim() : "";
        const type = document.getElementById("enq-type").value;
        const loc = document.getElementById("enq-location").value.trim();
        const msg = document.getElementById("enq-message").value.trim();
        const feedback = document.getElementById("enq-feedback");

        const errs = [];
        if (!name) errs.push("Full Name is required.");
        if (!email || !isValidEmail(email)) errs.push("Please enter a valid Email Address.");
        if (subjectEl && !subject) errs.push("Subject is required.");
        if (!msg) errs.push("Please include an enquiry message.");

        if (errs.length > 0) {
          feedback.className = "p-4 text-xs border border-red-700 bg-red-50 text-red-900 block";
          feedback.innerHTML = errs.map((m) => `<p>• ${escapeHtml(m)}</p>`).join("");
          return;
        }

        const targetEmail = SITE_CONFIG.contact.email || "punarvaflorals@gmail.com";
        const mailSubject = encodeURIComponent(
          subject ? `PUNARVA — ${subject} (${name})` : `PUNARVA Enquiry — ${type} (${name})`
        );
        const mailBody = encodeURIComponent(
          `Name: ${name}\nEmail: ${email}\nCategory: ${type}\nOrganisation/City: ${loc || "Not specified"}\nSubject: ${subject || type}\n\nMessage:\n${msg}`
        );

        feedback.className =
          "p-5 text-xs border border-forest bg-forest/10 text-charcoal block space-y-2";
        feedback.innerHTML =
          '<div class="font-semibold text-forest uppercase tracking-nav text-[10px]">Enquiry Prepared</div>' +
          `<p>Thank you, <strong>${escapeHtml(name)}</strong>. Your message regarding <em>${escapeHtml(subject || type)}</em> is formatted. Please click below to send it via your email client to PUNARVA.</p>` +
          '<div class="pt-2">' +
          `<a href="mailto:${escapeHtml(targetEmail)}?subject=${mailSubject}&body=${mailBody}" class="inline-block px-5 py-2.5 bg-forest text-ivory text-[10px] uppercase tracking-nav hover:bg-gold hover:text-forest-deep transition-colors">` +
          `Send via Email (${escapeHtml(targetEmail)}) →` +
          "</a>" +
          "</div>";
        showToast("Enquiry formatted for email");
      });
    }
  });
})();
