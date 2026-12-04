/**
 * PUNARVA Protected Administration Console
 * Isolated completely from public customer pages.
 */
(function () {
  const DEFAULT_CONFIG = window.__PUNARVA_SITE_CONFIG__ || { products: [], brand: {}, contact: {} };
  const STORAGE_KEY = "punarva_studio_preview_v5";
  const SESSION_KEY = "punarva_admin_unlocked_v1";

  // SHA-256 of default atelier passphrase ("punarva-atelier"), overridable via VITE_ADMIN_PASSPHRASE_HASH
  const EXPECTED_HASH =
    (typeof import.meta !== "undefined" &&
      import.meta.env &&
      import.meta.env.VITE_ADMIN_PASSPHRASE_HASH) ||
    "6d05e6314e7c9565395ecbec6369f1a849ee3b45ff3f6203375632a74f79fd01";

  async function sha256Hex(str) {
    const buf = new TextEncoder().encode(str);
    const digest = await crypto.subtle.digest("SHA-256", buf);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }

  function loadConfig() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed.products) && parsed.products.length) return parsed;
      }
    } catch (_err) {}
    return JSON.parse(JSON.stringify(DEFAULT_CONFIG));
  }

  let CONFIG = loadConfig();

  function showStatus(msg) {
    const el = document.getElementById("admin-status");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
  }

  function populateSkuFields(id) {
    const prod = CONFIG.products.find((p) => p.id === id);
    if (!prod) return;
    document.getElementById("cfg-prod-name").value = prod.name;
    document.getElementById("cfg-prod-price").value =
      typeof prod.price === "number" && prod.price > 0 ? prod.price : "";
    document.getElementById("cfg-prod-weight").value = prod.weight || "";
    document.getElementById("cfg-prod-notes").value = prod.notes || "";
  }

  function renderConsole() {
    document.getElementById("cfg-tagline").value = CONFIG.brand.tagline || "";
    document.getElementById("cfg-origin").value = CONFIG.contact.locationDisplay || "";
    document.getElementById("cfg-email").value = CONFIG.contact.email || "";
    document.getElementById("cfg-phone").value = CONFIG.contact.phone || "";

    const sel = document.getElementById("cfg-product-selector");
    sel.innerHTML = "";
    CONFIG.products.forEach((p) => {
      const opt = document.createElement("option");
      opt.value = p.id;
      opt.textContent = p.name;
      sel.appendChild(opt);
    });
    if (CONFIG.products[0]) {
      sel.value = CONFIG.products[0].id;
      populateSkuFields(CONFIG.products[0].id);
    }
  }

  function unlock() {
    document.getElementById("admin-gate").classList.add("hidden");
    document.getElementById("admin-workspace").classList.remove("hidden");
    renderConsole();
  }

  window.addEventListener("DOMContentLoaded", () => {
    try {
      if (sessionStorage.getItem(SESSION_KEY) === "1") unlock();
    } catch (_err) {}

    document.getElementById("admin-login-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const input = document.getElementById("admin-passphrase").value;
      const err = document.getElementById("admin-login-error");
      const hex = await sha256Hex(input);
      if (hex === EXPECTED_HASH) {
        err.classList.add("hidden");
        try {
          sessionStorage.setItem(SESSION_KEY, "1");
        } catch (_err) {}
        unlock();
      } else {
        err.textContent = "Invalid passphrase.";
        err.classList.remove("hidden");
      }
    });

    document.getElementById("admin-logout-btn").addEventListener("click", () => {
      try {
        sessionStorage.removeItem(SESSION_KEY);
      } catch (_err) {}
      window.location.reload();
    });

    document.getElementById("cfg-product-selector").addEventListener("change", (e) => {
      populateSkuFields(e.target.value);
    });

    document.getElementById("cfg-save-btn").addEventListener("click", () => {
      CONFIG.brand.tagline = document.getElementById("cfg-tagline").value.trim() || CONFIG.brand.tagline;
      CONFIG.contact.locationDisplay = document.getElementById("cfg-origin").value.trim() || CONFIG.contact.locationDisplay;
      CONFIG.contact.email = document.getElementById("cfg-email").value.trim() || CONFIG.contact.email;
      CONFIG.contact.phone = document.getElementById("cfg-phone").value.trim();

      const selId = document.getElementById("cfg-product-selector").value;
      const prod = CONFIG.products.find((p) => p.id === selId);
      if (prod) {
        prod.name = document.getElementById("cfg-prod-name").value.trim() || prod.name;
        const rawP = document.getElementById("cfg-prod-price").value.trim();
        prod.price = rawP && Number(rawP) > 0 ? Number(rawP) : null;
        prod.weight = document.getElementById("cfg-prod-weight").value.trim() || prod.weight;
        prod.notes = document.getElementById("cfg-prod-notes").value.trim() || prod.notes;
      }

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(CONFIG));
      } catch (_err) {}
      showStatus("Preview configuration saved locally.");
    });

    document.getElementById("cfg-copy-json-btn").addEventListener("click", async () => {
      const jsonStr = JSON.stringify(CONFIG, null, 2);
      try {
        await navigator.clipboard.writeText(jsonStr);
        showStatus("Configuration JSON copied to clipboard.");
      } catch (_err) {
        showStatus("Copy failed — clipboard permission denied.");
      }
    });

    document.getElementById("cfg-reset-btn").addEventListener("click", () => {
      CONFIG = JSON.parse(JSON.stringify(DEFAULT_CONFIG));
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (_err) {}
      renderConsole();
      showStatus("Reset to repository defaults.");
    });
  });
})();
