/**
 * PUNARVA — Customer Storefront Interactive & Motion Controller
 * Clean customer-facing interactions (SSR-preserved DOM, product galleries,
 * scroll-responsive process tracker, ritual guide, and email enquiry builder).
 */
(function () {
  const SITE_CONFIG = window.__PUNARVA_SITE_CONFIG__ || {
    brand: { name: "PUNARVA", tagline: "Sacred Origins. Renewed Purpose." },
    contact: {
      email: "punarvaflorals@gmail.com",
      locationDisplay: "Mysuru, Karnataka, India",
    },
    social: {
      instagram: {
        key: "instagram",
        label: "Instagram",
        handle: "@punarva_florals",
        url: "https://www.instagram.com/punarva_florals?bqrl=MW8zMGxkeWEyaHQ4ZQ==",
      },
    },
    products: [],
    closedLoopNodes: [],
    processStages: [],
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

  let toastTimeout = null;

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
        `<div class="h-2.5 w-full flex overflow-hidden border border-charcoal/15 bg-cream" role="img" aria-label="Botanical composition breakdown totaling ${totalPct}%">${stackedSegments}</div>` +
        `<ol class="space-y-0.5">${rows}</ol>` +
        `<div class="pt-2 border-t border-charcoal/15 flex items-center justify-between text-[11px] uppercase tracking-nav">` +
        `<span class="text-charcoal-muted">Verified Botanical Composition</span>` +
        `<span class="text-forest font-semibold">Total: ${totalPct}%</span>` +
        `</div>` +
        `</div>`;
    } else {
      bodyHtml =
        '<div class="mt-3 p-3 bg-cream/65 border border-charcoal/10 text-xs text-charcoal/85 leading-relaxed">' +
        `<p>${escapeHtml(prod.ingredientsSummary || "Crafted with sandalwood and recovered post-ritual temple flowers.")}</p>` +
        "</div>";
    }

    return (
      `<details class="group/ing border border-charcoal/15 bg-ivory/85 px-4 py-3"${openAttr}>` +
      `<summary class="flex items-center justify-between gap-2 cursor-pointer list-none text-[11px] uppercase tracking-nav text-forest font-semibold select-none">` +
      `<span>Ingredients &amp; Composition</span>` +
      `<span class="flex items-center gap-2 text-[10px] font-normal text-charcoal-muted">` +
      `<span>${hasFormulation ? "Verified Breakdown" : "Crafted with Temple Flowers"}</span>` +
      `<svg class="w-3.5 h-3.5 transition-transform duration-200 group-open/ing:rotate-180" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M5 7.5l5 5 5-5"/></svg>` +
      `</span>` +
      `</summary>` +
      bodyHtml +
      `</details>`
    );
  }

  function renderContactSocial() {
    const contactSocial = document.getElementById("contact-social-links");
    if (!contactSocial) return;
    const ig = SITE_CONFIG.social && SITE_CONFIG.social.instagram;
    if (!ig || !ig.url) return;
    contactSocial.innerHTML = `<a href="${escapeHtml(ig.url)}" target="_blank" rel="noopener noreferrer" aria-label="PUNARVA on Instagram (${escapeHtml(ig.handle || "@punarva_florals")})" class="inline-flex items-center gap-2 px-4 py-2.5 border border-forest text-forest uppercase tracking-nav text-[11px] hover:bg-forest hover:text-ivory transition-colors"><svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg><span>${escapeHtml(ig.handle || "Instagram")}</span></a>`;
  }

  function setCategoryFilter(cat) {
    const cards = document.querySelectorAll(".product-detail-card");
    const countLabel = document.getElementById("collection-count-label");
    let visibleCount = 0;

    cards.forEach((card) => {
      const cardCat = card.getAttribute("data-product-category");
      const show = cat === "All" || cardCat === cat;
      card.classList.toggle("hidden", !show);
      if (show) visibleCount += 1;
    });

    if (countLabel) {
      countLabel.textContent = `Showing ${visibleCount} Botanical Edition${
        visibleCount === 1 ? "" : "s"
      }`;
    }

    document.querySelectorAll(".cat-filter-btn").forEach((b) => {
      if (b.getAttribute("data-cat-btn") === cat) {
        b.className =
          "cat-filter-btn px-5 py-2.5 text-xs uppercase tracking-nav bg-forest text-ivory transition-colors";
      } else {
        b.className =
          "cat-filter-btn px-5 py-2.5 text-xs uppercase tracking-nav bg-cream text-charcoal hover:bg-forest/10 transition-colors";
      }
    });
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

    document.getElementById("modal-product-collection").textContent = prod.collectionTitle;
    const editionEl = document.getElementById("modal-product-edition");
    if (editionEl) editionEl.textContent = prod.edition || "";

    const imgEl = document.getElementById("modal-product-img");
    imgEl.src = prod.imageFallback || prod.image;
    imgEl.alt = prod.imageAlt || prod.name;

    // 4-view gallery switcher
    const galleryEl = document.getElementById("modal-product-gallery");
    if (galleryEl) {
      const views =
        Array.isArray(prod.gallery) && prod.gallery.length > 0
          ? prod.gallery
          : [{ label: "Front View", src: prod.image, fallback: prod.imageFallback, alt: prod.imageAlt }];
      galleryEl.innerHTML = views
        .map((v, i) => {
          const activeRing =
            i === 0 ? "border-forest ring-1 ring-forest" : "border-charcoal/20 opacity-75 hover:opacity-100";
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
    const packBadgeEl = document.getElementById("modal-product-packbadge");
    if (packBadgeEl) packBadgeEl.textContent = prod.weight;
    const modalOrigPriceEl = document.getElementById("modal-product-original-price");
    if (modalOrigPriceEl) {
      if (typeof prod.originalPrice === "number" && prod.originalPrice > 0) {
        modalOrigPriceEl.textContent = `₹${prod.originalPrice.toLocaleString("en-IN")}`;
        modalOrigPriceEl.classList.remove("hidden");
      } else {
        modalOrigPriceEl.textContent = "";
        modalOrigPriceEl.classList.add("hidden");
      }
    }
    const modalPriceEl = document.getElementById("modal-product-price");
    if (modalPriceEl) {
      modalPriceEl.textContent =
        typeof prod.price === "number" && prod.price > 0
          ? `₹${prod.price.toLocaleString("en-IN")}`
          : "";
    }
    const modalDiscountEl = document.getElementById("modal-product-discount");
    if (modalDiscountEl) {
      if (
        typeof prod.originalPrice === "number" &&
        typeof prod.price === "number" &&
        prod.originalPrice > prod.price &&
        prod.price > 0
      ) {
        const pct = Math.round(((prod.originalPrice - prod.price) / prod.originalPrice) * 100);
        modalDiscountEl.textContent = `${pct}% OFF`;
        modalDiscountEl.classList.remove("hidden");
      } else {
        modalDiscountEl.textContent = "";
        modalDiscountEl.classList.add("hidden");
      }
    }
    document.getElementById("modal-product-name").textContent = prod.name;
    document.getElementById("modal-product-desc").textContent = prod.description;
    document.getElementById("modal-product-notes").textContent = prod.notes;
    document.getElementById("modal-product-weight").textContent = prod.weight;

    const packagingEl = document.getElementById("modal-product-packaging");
    if (packagingEl) {
      packagingEl.textContent =
        (prod.specifications && prod.specifications.packaging) || "Printed Paperboard Carton";
    }
    const origEl = document.getElementById("modal-product-origin");
    if (origEl) {
      origEl.textContent =
        (prod.specifications && prod.specifications.origin) || "Mysuru, Karnataka, India";
    }
    const howEl = document.getElementById("modal-product-howtouse");
    if (howEl) howEl.textContent = prod.howToUse || "";

    const ingPanel = document.getElementById("modal-product-ingredients-panel");
    if (ingPanel) ingPanel.innerHTML = buildIngredientsAccordionHtml(prod, true);

    const encId = encodeURIComponent(prod.id);
    const orderLink = document.getElementById("modal-enquire-order-link");
    const wholesaleLink = document.getElementById("modal-enquire-wholesale-link");
    const availLink = document.getElementById("modal-enquire-availability-link");
    if (orderLink) orderLink.href = `/contact?product=${encId}&intent=order#enquiry-form`;
    if (wholesaleLink) wholesaleLink.href = `/contact?product=${encId}&intent=wholesale#enquiry-form`;
    if (availLink) availLink.href = `/contact?product=${encId}&intent=availability#enquiry-form`;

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
          if (delay > 0) el.style.transitionDelay = `${delay}ms`;
          el.classList.add("is-visible");
          obs.unobserve(el);
        });
      },
      { threshold: 0.04, rootMargin: "0px 0px -16px 0px" }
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
    const parallaxEls = prefersReduced ? [] : document.querySelectorAll("[data-parallax]");
    const timelineWrap = document.getElementById("process-timeline-wrapper");
    const timelineFill = document.getElementById("process-timeline-fill");
    const topProgress = document.getElementById("process-top-progress");
    const stageLabel = document.getElementById("process-active-stage-label");
    const percentLabel = document.getElementById("process-percent-label");
    const stageArticles = document.querySelectorAll("[data-process-stage]");

    if (!parallaxEls.length && !timelineWrap) return;

    let ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        if (!prefersReduced && window.innerWidth >= 1024 && parallaxEls.length) {
          const vh = window.innerHeight;
          parallaxEls.forEach((el) => {
            const rect = el.getBoundingClientRect();
            const factor = parseFloat(el.getAttribute("data-parallax") || "0.05");
            const offset = (rect.top + rect.height / 2 - vh / 2) * factor;
            el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
          });
        }

        if (timelineWrap) {
          const rect = timelineWrap.getBoundingClientRect();
          const vh = window.innerHeight;
          const total = Math.max(rect.height - vh * 0.35, 1);
          const progressed = Math.min(Math.max(vh * 0.55 - rect.top, 0), total);
          const pct = Math.round((progressed / total) * 100);
          if (timelineFill) timelineFill.style.height = `${pct}%`;
          if (topProgress) topProgress.style.width = `${pct}%`;
          if (percentLabel) percentLabel.textContent = `${pct}%`;

          if (stageLabel && stageArticles.length) {
            let activeStage = stageArticles[0];
            stageArticles.forEach((art) => {
              const r = art.getBoundingClientRect();
              if (r.top <= vh * 0.45) activeStage = art;
            });
            const num = activeStage.getAttribute("data-process-stage") || "01";
            const h2 = activeStage.querySelector("h2");
            stageLabel.textContent = `Stage ${num} of 06 · ${h2 ? h2.textContent : ""}`;
          }
        }
        ticking = false;
      });
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function initContactForm() {
    const contactForm = document.getElementById("contact-enquiry-form");
    if (!contactForm) return;

    const params = new URLSearchParams(window.location.search);
    const paramProductId = params.get("product");
    const paramIntent = params.get("intent");

    const typeEl = document.getElementById("enq-type");
    const prodEl = document.getElementById("enq-product");
    const subjectEl = document.getElementById("enq-subject");
    const messageEl = document.getElementById("enq-message");

    const matchedProd = paramProductId
      ? SITE_CONFIG.products.find((p) => p.id === paramProductId || p.slug === paramProductId)
      : null;

    const priceTag =
      matchedProd && typeof matchedProd.price === "number" && matchedProd.price > 0
        ? `₹${matchedProd.price.toLocaleString("en-IN")}`
        : "";

    if (matchedProd && prodEl) {
      const fullOptionValue = `${matchedProd.name} (${matchedProd.weight}${priceTag ? ` · ${priceTag}` : ""})`;
      const optExists = Array.from(prodEl.options).some((o) => o.value === fullOptionValue);
      if (optExists) prodEl.value = fullOptionValue;
    }

    if (paramIntent && typeEl) {
      if (paramIntent === "wholesale") typeEl.value = "Request Wholesale Pricing";
      else if (paramIntent === "availability") typeEl.value = "Contact for Availability";
      else typeEl.value = "Enquire to Order";
    }

    if (matchedProd) {
      const actionLabel =
        paramIntent === "wholesale"
          ? "Wholesale Pricing Enquiry"
          : paramIntent === "availability"
            ? "Availability Enquiry"
            : "Order Enquiry";

      if (subjectEl && !subjectEl.value) {
        subjectEl.value = `${actionLabel} — ${matchedProd.name}`;
      }
      if (messageEl && !messageEl.value) {
        messageEl.value = `Hello PUNARVA,\n\nI would like to submit a ${actionLabel.toLowerCase()} for:\n- ${matchedProd.name} (${matchedProd.weight}${priceTag ? ` · ${priceTag}` : ""})\n\nCould you please share batch availability and dispatch details?\n\nThank you.`;
      }
    } else if (paramIntent === "wholesale") {
      if (subjectEl && !subjectEl.value) {
        subjectEl.value = "Request Wholesale Pricing — PUNARVA Collection";
      }
      if (messageEl && !messageEl.value) {
        messageEl.value =
          "Hello PUNARVA,\n\nWe would like to request wholesale pricing and minimum order details for PUNARVA Floral Incense Sticks and Sandalwood Botanical Dhoop.\n\nThank you.";
      }
    }

    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("enq-name").value.trim();
      const email = document.getElementById("enq-email").value.trim();
      const type = typeEl ? typeEl.value : "Enquire to Order";
      const selectedProduct = prodEl ? prodEl.value : "";
      const loc = document.getElementById("enq-location").value.trim();
      const qtyEl = document.getElementById("enq-quantity");
      const qty = qtyEl ? qtyEl.value.trim() : "";
      const subject = subjectEl ? subjectEl.value.trim() : "";
      const msg = messageEl ? messageEl.value.trim() : "";
      const feedback = document.getElementById("enq-feedback");

      const errs = [];
      if (!name) errs.push("Full Name is required.");
      if (!email || !isValidEmail(email)) errs.push("Please enter a valid Email Address.");
      if (!subject) errs.push("Subject is required.");
      if (!msg) errs.push("Please include an enquiry message.");

      if (errs.length > 0) {
        feedback.className = "p-4 text-xs border border-red-700 bg-red-50 text-red-900 block";
        feedback.innerHTML = errs.map((m) => `<p>• ${escapeHtml(m)}</p>`).join("");
        return;
      }

      const targetEmail = (SITE_CONFIG.contact && SITE_CONFIG.contact.email) || "punarvaflorals@gmail.com";
      const plainSubject = `PUNARVA — ${subject} (${name})`;
      const plainBody = [
        `Name: ${name}`,
        `Email: ${email}`,
        `Category: ${type}`,
        `Edition: ${selectedProduct || "General / All Editions"}`,
        `Indicative Quantity: ${qty || "To be discussed"}`,
        `Organisation / City: ${loc || "Not specified"}`,
        "",
        "Message:",
        msg,
      ].join("\n");

      const mailtoHref = `mailto:${targetEmail}?subject=${encodeURIComponent(plainSubject)}&body=${encodeURIComponent(plainBody)}`;

      feedback.className =
        "p-5 text-xs border border-forest bg-forest/10 text-charcoal block space-y-3";
      feedback.innerHTML =
        '<div class="font-semibold text-forest uppercase tracking-nav text-[10px]">Email Draft Prepared</div>' +
        `<p>Thank you, <strong>${escapeHtml(name)}</strong>. Enquiries are sent directly via email rather than processed automatically on this website. Click below to open your email application addressed to <strong>${escapeHtml(targetEmail)}</strong>, or copy the prepared draft.</p>` +
        '<div class="flex flex-wrap items-center gap-3 pt-1">' +
        `<a href="${escapeHtml(mailtoHref)}" class="inline-block px-5 py-3 bg-forest text-ivory text-[10px] uppercase tracking-nav hover:bg-gold hover:text-forest-deep transition-colors">Send via Email (${escapeHtml(targetEmail)}) →</a>` +
        `<button id="copy-enquiry-draft-btn" type="button" class="px-4 py-3 border border-forest text-forest text-[10px] uppercase tracking-nav hover:bg-forest hover:text-ivory transition-colors">Copy Email Text</button>` +
        "</div>";

      const copyBtn = document.getElementById("copy-enquiry-draft-btn");
      if (copyBtn) {
        copyBtn.addEventListener("click", async () => {
          try {
            await navigator.clipboard.writeText(`To: ${targetEmail}\nSubject: ${plainSubject}\n\n${plainBody}`);
            showToast("Prepared email copied to clipboard");
          } catch (_err) {
            showToast("Copy unavailable — use Send via Email");
          }
        });
      }
      showToast("Email enquiry draft prepared");
    });
  }

  window.addEventListener("DOMContentLoaded", () => {
    renderContactSocial();

    if (document.getElementById("catalogue-products-grid")) {
      const catParam = new URLSearchParams(window.location.search).get("category");
      if (catParam === "Incense" || catParam === "Dhoop") {
        setCategoryFilter(catParam);
      }
    }

    initContactForm();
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

    // Inline Collection Card 4-View Gallery Switchers
    document.querySelectorAll("[data-card-gallery-target]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const prodId = btn.getAttribute("data-card-gallery-target");
        const nextWebp = btn.getAttribute("data-gallery-webp");
        const nextSrc = btn.getAttribute("data-gallery-src");
        const nextAlt = btn.getAttribute("data-gallery-alt");
        const mainWebp = document.getElementById(`card-main-webp-${prodId}`);
        const mainImg = document.getElementById(`card-main-img-${prodId}`);
        if (!mainImg || !nextSrc) return;

        mainImg.style.opacity = "0.35";
        setTimeout(() => {
          if (mainWebp && nextWebp) mainWebp.srcset = nextWebp;
          mainImg.src = nextSrc;
          if (nextAlt) mainImg.alt = nextAlt;
          mainImg.style.opacity = "1";
        }, 120);

        document
          .querySelectorAll(`[data-card-gallery-target="${prodId}"]`)
          .forEach((sib) => {
            sib.className =
              "card-thumb-btn text-left border border-charcoal/20 opacity-75 hover:opacity-100 bg-ivory transition-all overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-gold";
          });
        btn.className =
          "card-thumb-btn text-left border border-forest ring-1 ring-forest opacity-100 bg-ivory transition-all overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-gold";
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

    // Delegated Product Modal triggers
    document.body.addEventListener("click", (e) => {
      const openProdEl = e.target.closest("[data-open-prod]");
      if (openProdEl) {
        openProductModal(openProdEl.getAttribute("data-open-prod"));
      }
    });

    const closeProdBtn = document.getElementById("close-product-modal-btn");
    if (closeProdBtn) closeProdBtn.addEventListener("click", closeProductModal);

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
        desc: "Suited for evening grounding—12 sandalwood dhoop cones crafted from recycled temple flowers in our deep brown carton.",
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

    // Global Escape Key closes active modals / menus
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      closeProductModal();
      closeRitualFinder();
      [mobileMenu, legalModal].forEach((panel) => {
        if (panel && !panel.classList.contains("hidden")) {
          panel.classList.add("hidden");
          panel.classList.remove("flex");
        }
      });
    });
  });
})();
