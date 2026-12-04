/**
 * PUNARVA — Central Site, Brand, Contact, Product & SEO Configuration
 * -------------------------------------------------------------------
 * Update this single file when confirming final domain, pricing,
 * ingredients, business address, phone number, social URLs, or
 * Google Business Profile details.
 *
 * IMPORTANT: Do not add unverified claims, prices, ratings, or contact
 * coordinates here until confirmed.
 */

export function getSiteUrl() {
  const envUrl =
    typeof process !== "undefined" && process.env && process.env.VITE_SITE_URL
      ? process.env.VITE_SITE_URL
      : "";
  const raw = envUrl || "https://punarva.vercel.app";
  return raw.replace(/\/+$/, "");
}

export const SITE_CONFIG = {
  // Configurable domain (override with VITE_SITE_URL env var in Vercel or update default below)
  siteUrl: getSiteUrl(),

  brand: {
    name: "PUNARVA",
    legalName: "PUNARVA",
    tagline: "Sacred Origins. Renewed Purpose.",
    category: "Botanical fragrances, incense sticks, and botanical dhoop made using recovered post-ritual temple flowers",
    concept: "From sacred temple flowers to timeless fragrance.",
    logoPath: "/images/brand/punarva-logo-transparent.png",
    ogImagePath: "/images/brand/punarva-og-share.jpg",
    themeColor: "#173D30",
    announcement:
      "Sacred Temple Botanicals · Small-Batch Botanical Incense & Dhoop Crafted in Mysuru",
  },

  // Verified location context + configurable Google Business Profile fields
  // Leave blank ("") until verified details are ready to publish.
  contact: {
    email: "punarvaflorals@gmail.com",
    city: "Mysuru",
    state: "Karnataka",
    country: "India",
    countryCode: "IN",
    locationDisplay: "Mysuru, Karnataka, India",
    // Future Google Business Profile / Studio fields (configure when confirmed):
    streetAddress: "",
    postalCode: "",
    phone: "",
    whatsapp: "",
    openingHours: "",
    mapUrl: "",
    googleBusinessProfileUrl: "",
  },

  // Configurable social channels — leave url empty ("") until accounts are ready
  social: {
    instagram: {
      label: "Instagram",
      handle: "",
      url: "",
    },
    youtube: {
      label: "YouTube",
      handle: "",
      url: "",
    },
  },

  // Product catalogue: 4 verified PUNARVA product editions (2 Incense Sticks, 2 Dhoop Cones).
  // Missing details (final price, exact net weight, full ingredient breakdown) are clearly
  // marked as pending until confirmed.
  products: [
    {
      id: "floral-incense-earth-box",
      slug: "punarva-floral-incense-sticks-earth-edition",
      collection: "Incense",
      collectionTitle: "PUNARVA Incense",
      name: "PUNARVA Floral Incense Sticks — Earth Edition",
      seoTitle: "PUNARVA Floral Incense Sticks — Earth Edition (20 Sticks) | Botanical Incense",
      seoDescription:
        "Premium natural floral incense sticks crafted from recycled post-ritual temple flowers in Mysuru, presented in PUNARVA's signature earth-toned 20-stick box.",
      price: null, // Price not yet confirmed — set numeric INR value when confirmed
      priceCurrency: "INR",
      weight: "20 sticks (Net weight to be confirmed)",
      notes: "Floral botanical blend (detailed notes to be confirmed)",
      ingredients:
        "Recycled temple flowers, natural botanical binders (complete ingredient list to be confirmed)",
      availability: "Demo Preview · Price Pending",
      image: "/images/products/punarva-floral-incense-brown-box.webp",
      imageFallback: "/images/products/punarva-floral-incense-brown-box.jpg",
      imageWidth: 1200,
      imageHeight: 1600,
      imageAlt:
        "PUNARVA Floral Incense Sticks Earth Edition — dark brown and gold botanical box with 20 natural floral incense sticks and marigold petals",
      description:
        "Premium natural floral incense sticks crafted from recycled post-ritual temple flowers in Mysuru, presented in PUNARVA's signature earth-toned 20-stick packaging.",
    },
    {
      id: "floral-incense-ivory-box",
      slug: "punarva-floral-incense-sticks-ivory-edition",
      collection: "Incense",
      collectionTitle: "PUNARVA Incense",
      name: "PUNARVA Floral Incense Sticks — Ivory Edition",
      seoTitle: "PUNARVA Floral Incense Sticks — Ivory Edition (20 Sticks) | Botanical Incense",
      seoDescription:
        "Premium natural floral incense sticks made from recycled temple flowers in Mysuru, housed in PUNARVA's minimalist ivory and gold 20-stick box.",
      price: null,
      priceCurrency: "INR",
      weight: "20 sticks (Net weight to be confirmed)",
      notes: "Floral botanical blend (detailed notes to be confirmed)",
      ingredients:
        "Recycled temple flowers, natural botanical binders (complete ingredient list to be confirmed)",
      availability: "Demo Preview · Price Pending",
      image: "/images/products/punarva-floral-incense-ivory-box.webp",
      imageFallback: "/images/products/punarva-floral-incense-ivory-box.jpg",
      imageWidth: 1200,
      imageHeight: 1502,
      imageAlt:
        "PUNARVA Floral Incense Sticks Ivory Edition — ivory and gold botanical box with 20 natural floral incense sticks and dried marigold flowers",
      description:
        "Premium natural floral incense sticks made from recycled post-ritual temple flowers in Mysuru, housed in PUNARVA's minimalist ivory and gold 20-stick box.",
    },
    {
      id: "sandalwood-dhoop-earth-box",
      slug: "punarva-sandalwood-dhoop-cones-earth-edition",
      collection: "Dhoop",
      collectionTitle: "PUNARVA Dhoop",
      name: "PUNARVA Sandalwood Dhoop Cones — Earth Edition",
      seoTitle: "PUNARVA Sandalwood Dhoop Cones — Earth Edition (12 Cones) | Botanical Dhoop",
      seoDescription:
        "Sandalwood botanical dhoop cones (12 cones) made from recycled post-ritual temple flowers in Mysuru, presented in PUNARVA's earth-toned archival box.",
      price: null,
      priceCurrency: "INR",
      weight: "12 Cones (Net weight to be confirmed)",
      notes: "Sandalwood & Botanical Floral Undertones",
      ingredients:
        "Recycled temple flowers, sandalwood aromatics, natural botanical binders (complete ingredient list to be confirmed)",
      availability: "Demo Preview · Price Pending",
      image: "/images/products/punarva-sandalwood-dhoop-cones-brown-box.webp",
      imageFallback: "/images/products/punarva-sandalwood-dhoop-cones-brown-box.jpg",
      imageWidth: 1200,
      imageHeight: 1502,
      imageAlt:
        "PUNARVA Sandalwood Dhoop Cones Earth Edition — dark brown and gold box of 12 botanical dhoop cones made from recycled temple flowers with sandalwood and marigold petals",
      description:
        "Sandalwood botanical dhoop cones crafted from recycled post-ritual temple flowers in Mysuru, packaged as 12 coreless cones in our earth-toned edition.",
    },
    {
      id: "sandalwood-dhoop-ivory-box",
      slug: "punarva-sandalwood-dhoop-cones-ivory-edition",
      collection: "Dhoop",
      collectionTitle: "PUNARVA Dhoop",
      name: "PUNARVA Sandalwood Dhoop Cones — Ivory Edition",
      seoTitle: "PUNARVA Sandalwood Dhoop Cones — Ivory Edition (12 Cones) | Botanical Dhoop",
      seoDescription:
        "Sandalwood botanical dhoop cones (12 cones) crafted from recycled temple flowers in Mysuru, presented in PUNARVA's minimalist ivory and gold box.",
      price: null,
      priceCurrency: "INR",
      weight: "12 Cones (Net weight to be confirmed)",
      notes: "Sandalwood & Botanical Floral Undertones",
      ingredients:
        "Recycled temple flowers, sandalwood aromatics, natural botanical binders (complete ingredient list to be confirmed)",
      availability: "Demo Preview · Price Pending",
      image: "/images/products/punarva-sandalwood-dhoop-cones-ivory-box.webp",
      imageFallback: "/images/products/punarva-sandalwood-dhoop-cones-ivory-box.jpg",
      imageWidth: 1200,
      imageHeight: 1502,
      imageAlt:
        "PUNARVA Sandalwood Dhoop Cones Ivory Edition — ivory and gold box of 12 botanical dhoop cones made from recycled temple flowers with sandalwood and marigold petals",
      description:
        "Sandalwood botanical dhoop cones crafted from recycled post-ritual temple flowers in Mysuru, packaged as 12 coreless cones in our ivory and gold edition.",
    },
  ],

  closedLoopNodes: [
    {
      step: "Step 01 of 06 · Active Node",
      title: "Temple Offering",
      desc: "Every morning in Mysuru and across Karnataka, fresh marigold and jasmine blossoms are offered in temple sanctums. Once daily rituals conclude, these botanicals remain rich in natural essential oils and pigment.",
    },
    {
      step: "Step 02 of 06 · Active Node",
      title: "Flower Collection",
      desc: "Rather than entering municipal waste streams or waterways, post-ritual blossoms are respectfully gathered in ventilated woven baskets from participating temple partners.",
    },
    {
      step: "Step 03 of 06 · Active Node",
      title: "Segregation & Processing",
      desc: "At the Mysuru studio, flowers are hand-sorted on stone surfaces to remove cotton garland threads and stems, then gently dehydrated and milled into a pure botanical base.",
    },
    {
      step: "Step 04 of 06 · Active Node",
      title: "Incense & Dhoop Craft",
      desc: "The milled floral powder is blended in small batches with aromatic woods, roots, and natural binders to form PUNARVA incense sticks and coreless dhoop cones.",
    },
    {
      step: "Step 05 of 06 · Active Node",
      title: "Consumer Ritual",
      desc: "Packaged in minimalist recyclable botanical cartons, the finished fragrance enters homes and contemplative spaces—inviting quiet daily rituals.",
    },
    {
      step: "Step 06 of 06 · Active Node",
      title: "Renewed Purpose",
      desc: "The botanical cycle completes: sacred flowers are honoured with a second life, and where formal temple operating arrangements permit, finished offerings are shared back with originating temple communities.",
    },
  ],

  processStages: [
    {
      num: "01",
      status: "Core Operational Stage",
      title: "Respectful Temple Collection",
      subtitle: "Post-Ritual Gathering in Mysuru",
      desc: "Once morning and midday temple rituals conclude, sacred marigold garlands and jasmine blossoms are collected in breathable bamboo baskets to prevent dampness and preserve petal integrity.",
      image: "/images/editorial/punarva-mysuru-marigold-jasmine-basket.webp",
      imageFallback: "/images/editorial/punarva-mysuru-marigold-jasmine-basket.jpg",
      imageWidth: 1200,
      imageHeight: 896,
      imageAlt:
        "Freshly collected marigold and jasmine temple flowers in a woven bamboo basket in Mysuru",
    },
    {
      num: "02",
      status: "Core Operational Stage",
      title: "Manual Segregation & Petal Selection",
      subtitle: "Isolating Usable Botanical Material",
      desc: "Every batch is inspected by hand on clean stone worktables. Non-botanical garland threads, banana fibres, and wilted stems are separated so only clean, vibrant petals proceed to drying.",
      image: "/images/editorial/punarva-craft-petal-sorting-stone-table.webp",
      imageFallback: "/images/editorial/punarva-craft-petal-sorting-stone-table.jpg",
      imageWidth: 1376,
      imageHeight: 768,
      imageAlt:
        "Artisan hands sorting marigold and jasmine petals on a stone worktable beside dried botanical powder",
    },
    {
      num: "03",
      status: "Core Operational Stage",
      title: "Solar & Shade Dehydration",
      subtitle: "Preserving Warmth and Natural Character",
      desc: "Selected petals are spread in thin layers across aerated trays. Controlled drying removes moisture steadily without scorching the delicate floral cellular structure.",
      image: "/images/editorial/punarva-process-sun-drying-flower-petals.webp",
      imageFallback: "/images/editorial/punarva-process-sun-drying-flower-petals.jpg",
      imageWidth: 1200,
      imageHeight: 896,
      imageAlt:
        "Woven bamboo trays of marigold, rose, and jasmine petals drying in a sunlit Mysuru courtyard",
    },
    {
      num: "04",
      status: "Core Operational Stage",
      title: "Botanical Milling & Blending",
      subtitle: "Balancing Floral Powder with Woods & Resins",
      desc: "Dried blossoms are milled into a fine terracotta-hued powder and combined with traditional aromatic woods, roots, and natural tree-bark binders.",
      image: "/images/editorial/punarva-process-botanical-milling-powder.webp",
      imageFallback: "/images/editorial/punarva-process-botanical-milling-powder.jpg",
      imageWidth: 1200,
      imageHeight: 896,
      imageAlt:
        "Stone mortar and pestle surrounded by milled marigold powder, dried jasmine buds, aromatic bark, and natural resin",
    },
    {
      num: "05",
      status: "Core Operational Stage",
      title: "Forming Incense & Sculptural Dhoop",
      subtitle: "Slow Curing for an Even, Quiet Burn",
      desc: "The botanical dough is formed into slender incense sticks and coreless dhoop cones, then cured in small batches so each piece burns with a steady, understated wisp of smoke.",
      image: "/images/editorial/punarva-dhoop-cones-ceramic-dish.webp",
      imageFallback: "/images/editorial/punarva-dhoop-cones-ceramic-dish.jpg",
      imageWidth: 1200,
      imageHeight: 896,
      imageAlt:
        "Coreless botanical dhoop cones resting on a ceramic dish with subtle rising incense smoke",
    },
    {
      num: "06",
      status: "Core Stage + Planned Temple Return",
      title: "Minimalist Packaging & Renewal",
      subtitle: "Botanical Paper Cartons & Community Stewardship",
      desc: "Finished incense sticks and sandalwood dhoop cones are housed in recyclable botanical paper cartons. Where formal operating partnerships are established with temples, a portion of finished offerings is returned for sanctum use.",
      image: "/images/editorial/punarva-collection-lineup-stone.webp",
      imageFallback: "/images/editorial/punarva-collection-lineup-stone.jpg",
      imageWidth: 1027,
      imageHeight: 1532,
      imageAlt:
        "Complete PUNARVA packaging lineup showing Earth and Ivory Floral Incense Sticks and Sandalwood Dhoop Cones on stone",
    },
  ],

  pages: {
    home: {
      path: "/",
      file: "index.html",
      title: "PUNARVA — Sacred Origins. Renewed Purpose. | Mysuru Botanical Fragrance House",
      description:
        "PUNARVA is a botanical fragrance house in Mysuru, Karnataka, transforming recovered post-ritual temple flowers into refined floral incense sticks and botanical dhoop.",
      robots: "index, follow",
      includeInSitemap: true,
      priority: "1.0",
      changefreq: "weekly",
    },
    story: {
      path: "/our-story",
      file: "our-story.html",
      title: "Our Story — Upcycled Temple Flowers & Heritage Craft | PUNARVA Mysuru",
      description:
        "Discover how PUNARVA in Mysuru, Karnataka bridges sacred temple floral offerings with contemporary botanical incense and eco-conscious fragrance craft.",
      robots: "index, follow",
      includeInSitemap: true,
      priority: "0.8",
      changefreq: "monthly",
    },
    collection: {
      path: "/collection",
      file: "collection.html",
      title: "The Collection — Botanical Incense Sticks & Dhoop Cones | PUNARVA",
      description:
        "Explore PUNARVA flower-based incense sticks and botanical dhoop crafted from upcycled temple flowers in Mysuru. View product details and place a demo order request.",
      robots: "index, follow",
      includeInSitemap: true,
      priority: "0.9",
      changefreq: "weekly",
    },
    process: {
      path: "/our-process",
      file: "our-process.html",
      title: "Our Process — From Post-Ritual Temple Flowers to Incense | PUNARVA",
      description:
        "Follow PUNARVA's six-stage botanical craft in Mysuru: respectful temple flower collection, hand sorting, dehydration, milling, blending, and minimalist packaging.",
      robots: "index, follow",
      includeInSitemap: true,
      priority: "0.8",
      changefreq: "monthly",
    },
    sustainability: {
      path: "/sustainability",
      file: "sustainability.html",
      title: "Sustainability & Circular Temple Stewardship | PUNARVA Mysuru",
      description:
        "Learn how PUNARVA practices honest circularity with upcycled temple flowers, plastic-free outer packaging, and transparent botanical batch estimation in Mysuru.",
      robots: "index, follow",
      includeInSitemap: true,
      priority: "0.8",
      changefreq: "monthly",
    },
    contact: {
      path: "/contact",
      file: "contact.html",
      title: "Contact & Enquiries — Mysuru Botanical Fragrance House | PUNARVA",
      description:
        "Contact PUNARVA in Mysuru, Karnataka for private client allocations, boutique retail partnerships, or temple floral collection collaborations via punarvaflorals@gmail.com.",
      robots: "index, follow",
      includeInSitemap: true,
      priority: "0.7",
      changefreq: "monthly",
    },
    order: {
      path: "/order",
      file: "order.html",
      title: "Demo Order Request — Ritual Selection | PUNARVA",
      description:
        "Assemble your PUNARVA botanical incense and dhoop selection and submit a demonstration order request. No live payments are processed on this demo site.",
      robots: "noindex, follow",
      includeInSitemap: false,
      priority: "0.3",
      changefreq: "monthly",
    },
  },
};
