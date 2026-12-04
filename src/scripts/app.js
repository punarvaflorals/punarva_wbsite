/**
 * PUNARVA — Frontend Interactive Controller
 * Preserves all interactive flows across static multi-page routes.
 */
(function () {
  const DEFAULT_CONFIG = window.__PUNARVA_SITE_CONFIG__ || {
    brand: {
      name: "PUNARVA",
      tagline: "Sacred Origins. Renewed Purpose.",
      announcement:
        "Sacred Temple Botanicals · Small-Batch Botanical Incense & Dhoop Crafted in Mysuru",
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
      instagram: { label: "Instagram", handle: "", url: "" },
      youtube: { label: "YouTube", handle: "", url: "" },
    },
    products: [],
    closedLoopNodes: [],
    processStages: [],
  };

  const STORAGE_KEYS = {
    config: "punarva_studio_preview_v4",
    bag: "punarva_ritual_bag_v4",
    announcementDismissed: "punarva_announcement_dismissed_v1",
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

  function getSocialIconSvg(key) {
    if (key === "instagram") {
      return '<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>';
    }
    return '<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="4" /><polygon points="10,9 16,12 10,15" fill="currentColor" stroke="none" /></svg>';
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
        `<span class="text-charcoal-muted">Verified Formulation</span>` +
        `<span class="text-forest font-semibold">Total: ${totalPct}%</span>` +
        `</div>` +
        `</div>`;
    } else {
      bodyHtml =
        '<div class="mt-3 p-3 bg-cream/65 border border-charcoal/10 text-xs text-charcoal/80 leading-relaxed">' +
        `<p>${escapeHtml(prod.ingredientsSummary || "Awaiting verified ingredient formulation details.")}</p>` +
        "</div>";
    }

    return (
      `<details class="group/ing border border-charcoal/15 bg-ivory/80 px-4 py-3"${openAttr}>` +
      `<summary class="flex items-center justify-between gap-2 cursor-pointer list-none text-[11px] uppercase tracking-nav text-forest font-semibold select-none">` +
      `<span>Ingredients &amp; Composition</span>` +
      `<span class="flex items-center gap-2 text-[10px] font-normal text-charcoal-muted">` +
      `<span>${hasFormulation ? "100% Verified" : "Pending"}</span>` +
      `<svg class="w-3.5 h-3.5 transition-transform duration-200 group-open/ing:rotate-180" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M5 7.5l5 5 5-5"/></svg>` +
      `</span>` +
      `</summary>` +
      bodyHtml +
      `</details>`
    );
  }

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
    return "Price to be confirmed";
  }

  function loadStudioConfig() {
    const cfg = clone(DEFAULT_CONFIG);
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.config);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.brand && Array.isArray(parsed.products) && parsed.products.length) {
          return parsed;
        }
      }
    } catch (_err) {
      // Fallback to default config
    }
    return cfg;
  }

  function loadBag() {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.bag);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === "object") return parsed;
      }
    } catch (_err) {
      // Ignore storage errors
    }
    return {};
  }

  function saveBag(bag) {
    try {
      localStorage.setItem(STORAGE_KEYS.bag, JSON.stringify(bag));
    } catch (_err) {
      // Ignore storage errors
    }
  }

  let SITE_CONFIG = loadStudioConfig();
  let ritualBag = loadBag();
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

  function buildPictureHtml(prod, imgClass, eager) {
    const webp = escapeHtml(prod.image);
    const fallback = escapeHtml(prod.imageFallback || prod.image);
    const alt = escapeHtml(prod.imageAlt || prod.name);
    const w = prod.imageWidth || 1200;
    const h = prod.imageHeight || 896;
    const loadingAttr = eager ? "" : ' loading="lazy"';
    return (
      "<picture>" +
      `<source srcset="${webp}" type="image/webp" />` +
      `<img src="${fallback}" alt="${alt}" width="${w}" height="${h}" decoding="async"${loadingAttr} class="${imgClass}" />` +
      "</picture>"
    );
  }

  function renderProducts() {
    const homeGrid = document.getElementById("home-products-grid");
    const catGrid = document.getElementById("catalogue-products-grid");
    const countLabel = document.getElementById("collection-count-label");

    if (homeGrid) {
      homeGrid.innerHTML = "";
      SITE_CONFIG.products.forEach((prod) => {
        const card = document.createElement("article");
        card.className =
          "bg-cream/35 border border-charcoal/10 flex flex-col justify-between group hover:border-gold/80 transition-all duration-300";
        const priceLabel = formatPriceDisplay(prod.price);
        card.innerHTML =
          "<div>" +
          `<div class="editorial-img-wrap aspect-[4/5] bg-cream cursor-pointer" data-open-prod="${escapeHtml(prod.id)}">` +
          buildPictureHtml(prod, "w-full h-full object-cover", false) +
          `<div class="absolute top-3 left-3 bg-ivory/95 px-2.5 py-1 text-[9px] uppercase tracking-nav text-forest">${escapeHtml(prod.collectionTitle)}</div>` +
          "</div>" +
          '<div class="p-5">' +
          '<div class="flex items-center justify-between gap-2 text-[10px] uppercase tracking-editorial text-charcoal-muted mb-1">' +
          `<span>${escapeHtml(prod.weight)}</span>` +
          `<span class="text-forest font-semibold shrink-0">${escapeHtml(priceLabel)}</span>` +
          "</div>" +
          `<h4 class="font-serif text-2xl text-charcoal leading-snug cursor-pointer hover:text-forest" data-open-prod="${escapeHtml(prod.id)}">${escapeHtml(prod.name)}</h4>` +
          `<p class="mt-2 text-xs text-charcoal/80 font-light line-clamp-2">${escapeHtml(prod.notes)}</p>` +
          `<span class="inline-block mt-3 text-[9px] uppercase tracking-editorial px-2 py-0.5 bg-gold/15 text-charcoal/80">${escapeHtml(prod.edition || prod.availability)}</span>` +
          "</div>" +
          "</div>" +
          '<div class="px-5 pb-5 pt-3 border-t border-charcoal/5 flex flex-wrap items-center justify-between gap-2">' +
          `<button type="button" data-open-prod="${escapeHtml(prod.id)}" class="text-[10px] uppercase tracking-nav text-forest hover:text-gold underline underline-offset-4">Details</button>` +
          '<div class="flex items-center gap-2">' +
          `<button type="button" data-add-bag="${escapeHtml(prod.id)}" class="px-3 py-2 border border-forest text-forest text-[10px] uppercase tracking-nav hover:bg-forest hover:text-ivory transition-colors">+ Bag</button>` +
          `<button type="button" data-order-now="${escapeHtml(prod.id)}" class="px-3.5 py-2 bg-forest text-ivory text-[10px] uppercase tracking-nav hover:bg-gold hover:text-forest-deep transition-colors">Order (Demo)</button>` +
          "</div>" +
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
        countLabel.textContent = `Showing ${filtered.length} Product Edition${
          filtered.length === 1 ? "" : "s"
        }`;
      }
      filtered.forEach((prod) => {
        const card = document.createElement("article");
        card.id = prod.slug || prod.id;
        card.className =
          "bg-cream/40 border border-charcoal/10 grid grid-cols-1 sm:grid-cols-12 overflow-hidden group hover:border-gold/70 transition-all";
        const priceLabel = formatPriceDisplay(prod.price);
        card.innerHTML =
          `<div class="sm:col-span-5 editorial-img-wrap aspect-[4/5] sm:aspect-auto bg-cream cursor-pointer" data-open-prod="${escapeHtml(prod.id)}">` +
          buildPictureHtml(prod, "w-full h-full object-cover", false) +
          "</div>" +
          '<div class="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between">' +
          "<div>" +
          '<div class="flex items-center justify-between gap-2 flex-wrap">' +
          `<span class="text-[10px] uppercase tracking-nav text-gold font-semibold">${escapeHtml(prod.collectionTitle)} · ${escapeHtml(prod.edition || "")}</span>` +
          `<span class="font-serif text-lg text-forest">${escapeHtml(priceLabel)}</span>` +
          "</div>" +
          `<h2 class="font-serif text-2xl sm:text-3xl text-charcoal mt-2 cursor-pointer hover:text-forest" data-open-prod="${escapeHtml(prod.id)}">${escapeHtml(prod.name)}</h2>` +
          `<p class="mt-2.5 text-xs sm:text-sm text-charcoal/85 font-light leading-relaxed">${escapeHtml(prod.shortDescription || prod.description)}</p>` +
          '<div class="mt-4 pt-4 border-t border-charcoal/10 space-y-1.5 text-xs">' +
          `<div><span class="text-charcoal-muted uppercase text-[10px] tracking-nav">Pack Count: </span><span class="text-charcoal font-medium">${escapeHtml(prod.weight)}</span></div>` +
          `<div><span class="text-charcoal-muted uppercase text-[10px] tracking-nav">Status: </span><span class="text-forest font-medium">${escapeHtml(prod.availability)}</span></div>` +
          "</div>" +
          `<div class="mt-4">${buildIngredientsAccordionHtml(prod, false)}</div>` +
          "</div>" +
          '<div class="mt-6 pt-4 border-t border-charcoal/10 flex flex-wrap items-center gap-2.5">' +
          `<button type="button" data-order-now="${escapeHtml(prod.id)}" class="px-5 py-3 bg-forest text-ivory text-[10px] uppercase tracking-nav hover:bg-gold hover:text-forest-deep transition-colors">Order (Demo)</button>` +
          `<button type="button" data-add-bag="${escapeHtml(prod.id)}" class="px-4 py-3 border border-forest text-forest text-[10px] uppercase tracking-nav hover:bg-forest hover:text-ivory transition-colors">+ Ritual Bag</button>` +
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
        "grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-12 border-b border-charcoal/10";
      row.innerHTML =
        `<div class="lg:col-span-5 ${isEven ? "lg:order-2" : ""}">` +
        '<div class="editorial-img-wrap border border-charcoal/10 aspect-[4/3] bg-cream">' +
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
    if (footerOrigin) footerOrigin.textContent = `Origin: ${origin}`;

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

    const phoneDisplay = document.getElementById("contact-phone-display");
    if (phoneDisplay) {
      if (SITE_CONFIG.contact.phone && SITE_CONFIG.contact.phone.trim()) {
        const cleanTel = SITE_CONFIG.contact.phone.replace(/[^+\d]/g, "");
        phoneDisplay.innerHTML = `<a href="tel:${escapeHtml(cleanTel)}" class="font-serif text-xl text-forest hover:text-gold">${escapeHtml(SITE_CONFIG.contact.phone)}</a>`;
      } else {
        phoneDisplay.innerHTML = `To be confirmed — please write to <a href="mailto:${escapeHtml(email)}" class="text-forest underline underline-offset-4">${escapeHtml(email)}</a>.`;
      }
    }

    const hoursDisplay = document.getElementById("contact-hours-display");
    if (hoursDisplay) {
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
      if (items.length) {
        hoursDisplay.innerHTML = items.join(" · ");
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
          return `<button type="button" data-social-pending="${escapeHtml(ch.key)}" aria-label="${escapeHtml(ch.label)} (Configurable)" class="inline-flex items-center gap-2 px-4 py-2.5 border border-charcoal/25 text-charcoal hover:border-forest hover:text-forest uppercase tracking-nav text-[10px] transition-colors">${icon}<span>${escapeHtml(ch.label)} · Link Pending</span></button>`;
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
    document.getElementById("modal-product-status").textContent = prod.availability;
    document.getElementById("modal-product-price").textContent = formatPriceDisplay(prod.price);
    document.getElementById("modal-product-name").textContent = prod.name;
    document.getElementById("modal-product-desc").textContent = prod.description;
    document.getElementById("modal-product-notes").textContent = prod.notes;
    document.getElementById("modal-product-weight").textContent = prod.weight;
    const netEl = document.getElementById("modal-product-netweight");
    if (netEl) {
      netEl.textContent =
        (prod.specifications && prod.specifications.netWeight) || "Awaiting confirmation";
    }
    const origEl = document.getElementById("modal-product-origin");
    if (origEl) {
      origEl.textContent =
        (prod.specifications && prod.specifications.origin) || "Mysuru, Karnataka, India";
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
      showToast((prod ? prod.name : "Edition") + " added to Ritual Bag");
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

    let totalDisplay = "Price to be confirmed";
    if (totalItems > 0) {
      if (totalConfirmedPrice > 0 && !hasUnpricedItems) {
        totalDisplay = "₹" + totalConfirmedPrice.toLocaleString("en-IN");
      } else if (totalConfirmedPrice > 0 && hasUnpricedItems) {
        totalDisplay = `₹${totalConfirmedPrice.toLocaleString("en-IN")} + unpriced items`;
      } else {
        totalDisplay = `${totalItems} item${totalItems === 1 ? "" : "s"} · Price to be confirmed`;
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
        '<p class="font-serif text-2xl text-charcoal/75">Your Ritual Bag is empty.</p>' +
        '<p class="text-xs text-charcoal-muted mt-1">Explore PUNARVA Incense and Dhoop editions to assemble a demonstration order or enquiry.</p>' +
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
        `<span class="text-[9px] uppercase tracking-nav text-gold font-semibold">${escapeHtml(prod.collectionTitle)}</span>` +
        `<h3 class="font-serif text-lg text-charcoal">${escapeHtml(prod.name)}</h3>` +
        `<span class="text-xs text-charcoal/75">${escapeHtml(formatPriceDisplay(prod.price))} · ${escapeHtml(prod.weight)}</span>` +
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
        '<p class="font-serif text-2xl text-charcoal/80">No items selected yet.</p>' +
        '<p class="text-xs text-charcoal-muted mt-1">Use the Quick Add menu below or browse <a href="/collection" class="text-forest underline">The Collection</a> to select an offering.</p>' +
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
        `<span class="text-xs text-charcoal-muted">${escapeHtml(formatPriceDisplay(prod.price))} · ${escapeHtml(prod.weight)}</span>` +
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

  function openConfigDrawer(optionalProductId) {
    document.getElementById("cfg-tagline").value = SITE_CONFIG.brand.tagline;
    document.getElementById("cfg-origin").value = SITE_CONFIG.contact.locationDisplay;
    document.getElementById("cfg-email").value = SITE_CONFIG.contact.email;
    document.getElementById("cfg-phone").value = SITE_CONFIG.contact.phone || "";

    const sel = document.getElementById("cfg-product-selector");
    sel.innerHTML = "";
    SITE_CONFIG.products.forEach((p) => {
      const opt = document.createElement("option");
      opt.value = p.id;
      opt.textContent = p.name;
      sel.appendChild(opt);
    });

    const targetId = optionalProductId || SITE_CONFIG.products[0].id;
    sel.value = targetId;
    populateProductConfigFields(targetId);

    const drawer = document.getElementById("config-drawer");
    drawer.classList.remove("hidden");
    drawer.classList.add("flex");
  }

  function populateProductConfigFields(prodId) {
    const prod = SITE_CONFIG.products.find((p) => p.id === prodId);
    if (!prod) return;
    document.getElementById("cfg-prod-name").value = prod.name;
    document.getElementById("cfg-prod-price").value =
      typeof prod.price === "number" && prod.price > 0 ? prod.price : "";
    document.getElementById("cfg-prod-weight").value = prod.weight;
    document.getElementById("cfg-prod-notes").value = prod.notes;
    document.getElementById("cfg-prod-availability").value = prod.availability;
    document.getElementById("cfg-prod-ingredients").value =
      prod.ingredientsSummary || (typeof prod.ingredients === "string" ? prod.ingredients : "");
  }

  function saveConfigChanges() {
    SITE_CONFIG.brand.tagline =
      document.getElementById("cfg-tagline").value.trim() || SITE_CONFIG.brand.tagline;
    SITE_CONFIG.contact.locationDisplay =
      document.getElementById("cfg-origin").value.trim() || SITE_CONFIG.contact.locationDisplay;
    SITE_CONFIG.contact.email =
      document.getElementById("cfg-email").value.trim() || SITE_CONFIG.contact.email;
    SITE_CONFIG.contact.phone = document.getElementById("cfg-phone").value.trim();

    const selectedId = document.getElementById("cfg-product-selector").value;
    const prod = SITE_CONFIG.products.find((p) => p.id === selectedId);
    if (prod) {
      prod.name = document.getElementById("cfg-prod-name").value.trim() || prod.name;
      const rawPrice = document.getElementById("cfg-prod-price").value.trim();
      prod.price = rawPrice && Number(rawPrice) > 0 ? Number(rawPrice) : null;
      prod.weight = document.getElementById("cfg-prod-weight").value.trim() || prod.weight;
      prod.notes = document.getElementById("cfg-prod-notes").value.trim() || prod.notes;
      prod.availability = document.getElementById("cfg-prod-availability").value;
      const ingVal = document.getElementById("cfg-prod-ingredients").value.trim();
      if (ingVal) prod.ingredientsSummary = ingVal;
    }

    try {
      localStorage.setItem(STORAGE_KEYS.config, JSON.stringify(SITE_CONFIG));
    } catch (_err) {
      // Ignore storage errors
    }

    renderContactDetails();
    renderProducts();
    renderBag();
    renderOrderPageItems();
    showToast("Studio preview updated");
  }

  function initOrderPage() {
    const quickSelect = document.getElementById("order-quick-add-select");
    const quickBtn = document.getElementById("order-quick-add-btn");
    const orderForm = document.getElementById("demo-order-form");
    if (!orderForm) return;

    // Handle ?product= query parameter when arriving from an "Order (Demo)" button
    const params = new URLSearchParams(window.location.search);
    const paramProduct = params.get("product");
    if (paramProduct) {
      const exists = SITE_CONFIG.products.find((p) => p.id === paramProduct);
      if (exists && !ritualBag[paramProduct]) {
        addToBag(paramProduct, true);
      }
      // Clean URL query cleanly without reload
      if (window.history && window.history.replaceState) {
        window.history.replaceState({}, "", "/order");
      }
    }

    if (quickSelect) {
      quickSelect.innerHTML = "";
      SITE_CONFIG.products.forEach((p) => {
        const opt = document.createElement("option");
        opt.value = p.id;
        opt.textContent = `${p.name} (${p.collectionTitle})`;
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
      const demoAck = document.getElementById("ord-demo-ack").checked;

      const summary = computeBagSummary();
      const errors = [];
      if (summary.totalItems === 0) {
        errors.push("Please add at least one PUNARVA product to your Ritual Selection.");
      }
      if (!name) errors.push("Full Name is required.");
      if (!email || !isValidEmail(email)) errors.push("Please enter a valid Email Address.");
      if (!city) errors.push("City & State are required.");
      if (!address) errors.push("Delivery Address is required for the demonstration preview.");
      if (!demoAck) {
        errors.push("Please acknowledge that this is a demonstration order flow.");
      }

      if (errors.length > 0) {
        errBox.innerHTML = errors.map((msg) => `<p>• ${escapeHtml(msg)}</p>`).join("");
        errBox.classList.remove("hidden");
        return;
      }

      errBox.classList.add("hidden");

      const refId =
        "PUN-DEMO-" + Math.floor(1000 + Math.random() * 9000);

      const itemLines = [];
      const itemHtmlList = [];
      Object.keys(ritualBag).forEach((id) => {
        const qty = ritualBag[id];
        const prod = SITE_CONFIG.products.find((p) => p.id === id);
        if (prod && qty > 0) {
          itemLines.push(`- ${prod.name} × ${qty} (${formatPriceDisplay(prod.price)})`);
          itemHtmlList.push(
            `<li class="flex justify-between gap-4 py-1.5 border-b border-charcoal/10"><span>${escapeHtml(prod.name)} × <strong>${qty}</strong></span><span class="text-charcoal-muted">${escapeHtml(formatPriceDisplay(prod.price))}</span></li>`
          );
        }
      });

      document.getElementById("conf-ref-id").textContent = refId;
      document.getElementById("conf-summary-details").innerHTML =
        `<div><span class="text-[10px] uppercase tracking-nav text-charcoal-muted block mb-1">Requested Offerings</span><ul class="text-xs">${itemHtmlList.join("")}</ul></div>` +
        `<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs">` +
        `<div><span class="text-[10px] uppercase tracking-nav text-charcoal-muted block">Client</span><strong>${escapeHtml(name)}</strong><br/>${escapeHtml(email)}${phone ? `<br/>${escapeHtml(phone)}` : ""}</div>` +
        `<div><span class="text-[10px] uppercase tracking-nav text-charcoal-muted block">Delivery Preview (${escapeHtml(orderType)})</span>${escapeHtml(address)}<br/>${escapeHtml(city)}${postal ? ` — ${escapeHtml(postal)}` : ""}</div>` +
        `</div>` +
        (notes ? `<div class="text-xs"><span class="text-[10px] uppercase tracking-nav text-charcoal-muted block">Notes</span>${escapeHtml(notes)}</div>` : "");

      const targetEmail = SITE_CONFIG.contact.email || "punarvaflorals@gmail.com";
      const mailSubject = encodeURIComponent(`PUNARVA Demo Order Request — ${refId}`);
      const mailBody = encodeURIComponent(
        `Demo Reference: ${refId}\nRequest Type: ${orderType}\n\nSelected Items:\n${itemLines.join("\n")}\n\nClient Name: ${name}\nEmail: ${email}\nPhone: ${phone || "Not provided"}\nAddress: ${address}, ${city} ${postal}\nNotes: ${notes || "None"}\n\n(Submitted via PUNARVA Demonstration Storefront)`
      );
      const mailtoBtn = document.getElementById("conf-mailto-btn");
      mailtoBtn.href = `mailto:${targetEmail}?subject=${mailSubject}&body=${mailBody}`;
      mailtoBtn.textContent = `Send Request via Email (${targetEmail}) →`;

      document.getElementById("demo-order-form-card").classList.add("hidden");
      document.getElementById("demo-order-confirmation").classList.remove("hidden");
      showToast("Demo order confirmation generated");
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

  window.addEventListener("DOMContentLoaded", () => {
    renderContactDetails();
    renderProducts();
    renderProcessStages();
    renderBag();

    // Collection URL query filter (?category=Incense or ?category=Dhoop)
    if (document.getElementById("catalogue-products-grid")) {
      const catParam = new URLSearchParams(window.location.search).get("category");
      if (catParam === "Incense" || catParam === "Dhoop") {
        setCategoryFilter(catParam);
      }
    }

    initOrderPage();

    // Announcement bar dismiss
    const bar = document.getElementById("announcement-bar");
    const dismissBtn = document.getElementById("dismiss-announcement-btn");
    try {
      if (bar && sessionStorage.getItem(STORAGE_KEYS.announcementDismissed) === "1") {
        bar.classList.add("hidden");
      }
    } catch (_err) {}
    if (dismissBtn && bar) {
      dismissBtn.addEventListener("click", () => {
        bar.classList.add("hidden");
        try {
          sessionStorage.setItem(STORAGE_KEYS.announcementDismissed, "1");
        } catch (_err) {}
      });
    }

    // Scroll header polish
    window.addEventListener("scroll", () => {
      const header = document.getElementById("main-header");
      if (!header) return;
      if (window.scrollY > 40) {
        header.classList.add("shadow-lg", "bg-forest-deep/95");
      } else {
        header.classList.remove("shadow-lg", "bg-forest-deep/95");
      }
    });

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

    // Delegated Product & Bag clicks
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
        showToast(`Official ${chLabel} URL will be linked in config/site.config.js once launched`);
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

    const modalEditBtn = document.getElementById("modal-edit-sku-btn");
    if (modalEditBtn) {
      modalEditBtn.addEventListener("click", () => {
        const idToEdit = activeProductModalId;
        closeProductModal();
        openConfigDrawer(idToEdit);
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
        tag: "Recommended Ritual · PUNARVA Incense",
        title: "PUNARVA Floral Incense Sticks — Ivory Edition",
        desc: "Ideal for early-morning stillness beside an open window. Crafted from recycled post-ritual temple flowers in our ivory 20-stick box.",
        id: "floral-incense-ivory-box",
      },
      dusk: {
        tag: "Recommended Ritual · PUNARVA Dhoop",
        title: "PUNARVA Sandalwood Dhoop Cones — Earth Edition",
        desc: "Crafted for evening grounding. Twelve sandalwood botanical dhoop cones made from recycled temple flowers in our earth-toned box.",
        id: "sandalwood-dhoop-earth-box",
      },
      sanctuary: {
        tag: "Recommended Ritual · PUNARVA Dhoop",
        title: "PUNARVA Sandalwood Dhoop Cones — Ivory Edition",
        desc: "Warm sandalwood and temple floral undertones suited for reading, quiet reflection, and calm indoor spaces.",
        id: "sandalwood-dhoop-ivory-box",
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

    // Configurator Drawer Triggers
    [
      "open-config-top-btn",
      "home-edit-specs-btn",
      "collection-open-config-btn",
      "banner-open-config-btn",
      "footer-open-config-btn",
    ].forEach((btnId) => {
      const el = document.getElementById(btnId);
      if (el) el.addEventListener("click", () => openConfigDrawer());
    });

    const mobileConfigBtn = document.getElementById("mobile-open-config-btn");
    if (mobileConfigBtn && mobileMenu) {
      mobileConfigBtn.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
        mobileMenu.classList.remove("flex");
        openConfigDrawer();
      });
    }

    const closeCfgBtn = document.getElementById("close-config-drawer-btn");
    if (closeCfgBtn) {
      closeCfgBtn.addEventListener("click", () => {
        const d = document.getElementById("config-drawer");
        d.classList.add("hidden");
        d.classList.remove("flex");
      });
    }

    const cfgSelector = document.getElementById("cfg-product-selector");
    if (cfgSelector) {
      cfgSelector.addEventListener("change", (e) => {
        populateProductConfigFields(e.target.value);
      });
    }

    const cfgSaveBtn = document.getElementById("cfg-save-btn");
    if (cfgSaveBtn) cfgSaveBtn.addEventListener("click", saveConfigChanges);

    const cfgResetBtn = document.getElementById("cfg-reset-btn");
    if (cfgResetBtn) {
      cfgResetBtn.addEventListener("click", () => {
        SITE_CONFIG = clone(DEFAULT_CONFIG);
        try {
          localStorage.removeItem(STORAGE_KEYS.config);
        } catch (_err) {}
        openConfigDrawer();
        renderContactDetails();
        renderProducts();
        renderBag();
        renderOrderPageItems();
        showToast("Reset to default PUNARVA configuration");
      });
    }

    const cfgCopyBtn = document.getElementById("cfg-copy-json-btn");
    if (cfgCopyBtn) {
      cfgCopyBtn.addEventListener("click", async () => {
        const jsonStr = JSON.stringify(SITE_CONFIG, null, 2);
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(jsonStr);
          } else {
            const ta = document.createElement("textarea");
            ta.value = jsonStr;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            document.body.removeChild(ta);
          }
          showToast("Copied configuration JSON to clipboard");
        } catch (_err) {
          showToast("Unable to access clipboard automatically");
        }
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
      [mobileMenu, bagDrawer, legalModal, document.getElementById("config-drawer")].forEach(
        (panel) => {
          if (panel && !panel.classList.contains("hidden")) {
            panel.classList.add("hidden");
            panel.classList.remove("flex");
          }
        }
      );
    });

    // Contact Enquiry Form
    const contactForm = document.getElementById("contact-enquiry-form");
    if (contactForm) {
      // Prefill if redirected from Ritual Bag (?from=bag)
      if (new URLSearchParams(window.location.search).get("from") === "bag") {
        const summaryLines = [];
        Object.keys(ritualBag).forEach((id) => {
          const prod = SITE_CONFIG.products.find((p) => p.id === id);
          if (prod && ritualBag[id] > 0) {
            summaryLines.push(`- ${prod.name} × ${ritualBag[id]}`);
          }
        });
        if (summaryLines.length > 0) {
          const msgBox = document.getElementById("enq-message");
          msgBox.value =
            "Hello PUNARVA,\n\nI would like to enquire about the following Ritual Selection:\n" +
            summaryLines.join("\n") +
            "\n\nPlease share product pricing and availability details.";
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
        const emailTitle = subject ? `PUNARVA — ${subject} (${name})` : `PUNARVA Enquiry — ${type} (${name})`;
        const mailSubject = encodeURIComponent(emailTitle);
        const mailBody = encodeURIComponent(
          `Name: ${name}\nEmail: ${email}\nSubject: ${subject || type}\nCategory: ${type}\nLocation/Organisation: ${loc || "Not specified"}\n\nMessage:\n${msg}`
        );

        feedback.className =
          "p-5 text-xs border border-forest bg-forest/10 text-charcoal block space-y-2";
        feedback.innerHTML =
          '<div class="font-semibold text-forest uppercase tracking-nav text-[10px]">Enquiry Validated &amp; Ready</div>' +
          `<p>Thank you, <strong>${escapeHtml(name)}</strong>. Your inquiry regarding <em>${escapeHtml(subject || type)}</em> is ready to send to PUNARVA.</p>` +
          '<div class="pt-2">' +
          `<a href="mailto:${escapeHtml(targetEmail)}?subject=${mailSubject}&body=${mailBody}" class="inline-block px-5 py-2.5 bg-forest text-ivory text-[10px] uppercase tracking-nav hover:bg-gold hover:text-forest-deep transition-colors">` +
          `Open Email Client (${escapeHtml(targetEmail)}) →` +
          "</a>" +
          "</div>";
        showToast("Enquiry prepared for dispatch");
      });
    }
  });
})();
