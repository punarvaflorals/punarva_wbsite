/**
 * PUNARVA — Central Site, Brand, Contact, Product & SEO Configuration
 * -------------------------------------------------------------------
 * Single source of truth for domain URL, brand identity, verified
 * product details, ingredient formulations, contact coordinates,
 * Instagram/YouTube URLs, and future Google Business Profile fields.
 *
 * IMPORTANT: Do not add unverified prices, weights, burn times,
 * formulations, addresses, phone numbers, ratings, or social URLs
 * until confirmed.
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
  // Configurable domain (override with VITE_SITE_URL env var in Vercel or update default above)
  siteUrl: getSiteUrl(),

  brand: {
    name: "PUNARVA",
    legalName: "PUNARVA",
    tagline: "Sacred Origins. Renewed Purpose.",
    category:
      "Botanical fragrances, floral incense sticks, and botanical dhoop made using recovered post-ritual temple flowers",
    concept: "From sacred temple flowers to timeless fragrance.",
    logoPath: "/images/brand/punarva-logo-transparent.png",
    logoWebpPath: "/images/brand/punarva-logo-transparent.webp",
    ogImagePath: "/images/brand/punarva-og-share.jpg",
    themeColor: "#173D30",
    announcement:
      "Sacred Origins. Renewed Purpose. · Botanical Incense & Dhoop Crafted in Mysuru",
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

  // Configurable social channels — populate url when official accounts launch
  social: {
    instagram: {
      key: "instagram",
      label: "Instagram",
      handle: "",
      url: "",
    },
    youtube: {
      key: "youtube",
      label: "YouTube",
      handle: "",
      url: "",
    },
  },

  // Product catalogue: 4 verified PUNARVA product editions.
  // Verified formulations are included strictly for Floral Incense Sticks.
  // Sandalwood Dhoop Cones formulations and unconfirmed prices/specs remain clearly marked as awaiting verification.
  products: [
    {
      id: "floral-incense-earth-box",
      slug: "floral-incense-sticks-brown-earth-edition",
      collection: "Incense",
      collectionTitle: "Floral Incense Sticks",
      edition: "Brown / Earth Edition",
      name: "Floral Incense Sticks — Brown/Earth Edition",
      seoTitle:
        "Floral Incense Sticks — Brown/Earth Edition | Upcycled Temple Flower Incense | PUNARVA",
      seoDescription:
        "PUNARVA Floral Incense Sticks (Brown/Earth Edition, 20 sticks) crafted from 45% recycled dried temple flower powder, 18% sandalwood powder, and natural botanicals in Mysuru.",
      price: null, // Confirmed retail price to be added later
      priceCurrency: "INR",
      weight: "20 sticks",
      specifications: {
        packCount: "20 sticks",
        netWeight: "Awaiting confirmation",
        burnTime: "Awaiting confirmation",
        origin: "Mysuru, Karnataka, India",
      },
      shortDescription:
        "20-stick floral incense crafted from recycled temple flowers, sandalwood powder, dried rose petals, agarwood, and frankincense.",
      description:
        "Crafted in Mysuru from recovered post-ritual temple flowers blended with sandalwood powder, dried rose petals, agarwood (oud), frankincense (loban), vetiver, and natural botanical binders. Presented in PUNARVA's archival brown and gold 20-stick box.",
      notes: "Recycled Temple Flowers, Sandalwood, Rose Petal, Agarwood & Loban",
      ingredientsSummary:
        "Recycled Dried Temple Flower Powder (45%), Sandalwood Powder (18%), Jigat Powder (15%), Dried Rose Petal Powder (6%), Agarwood (Oud) Powder (4%), Frankincense (Loban) Powder (4%), Vetiver (Khus) Powder (3%), Fine Wood Powder (3%), Clove Powder (2%).",
      ingredients: [
        { name: "Recycled Dried Temple Flower Powder", percentage: 45 },
        { name: "Sandalwood Powder", percentage: 18 },
        { name: "Jigat Powder", percentage: 15 },
        { name: "Dried Rose Petal Powder", percentage: 6 },
        { name: "Agarwood (Oud) Powder", percentage: 4 },
        { name: "Frankincense (Loban) Powder", percentage: 4 },
        { name: "Vetiver (Khus) Powder", percentage: 3 },
        { name: "Fine Wood Powder", percentage: 3 },
        { name: "Clove Powder", percentage: 2 },
      ],
      ingredientsStatus: "Verified Formulation (100%)",
      availability: "Demo Preview · Price Pending",
      image: "/images/products/punarva-floral-incense-brown-box.webp",
      imageFallback: "/images/products/punarva-floral-incense-brown-box.jpg",
      imageWidth: 1200,
      imageHeight: 1600,
      imageAlt:
        "PUNARVA Floral Incense Sticks — Brown/Earth Edition 20-stick box made from recycled temple flowers",
    },
    {
      id: "floral-incense-ivory-box",
      slug: "floral-incense-sticks-ivory-edition",
      collection: "Incense",
      collectionTitle: "Floral Incense Sticks",
      edition: "Ivory Edition",
      name: "Floral Incense Sticks — Ivory Edition",
      seoTitle:
        "Floral Incense Sticks — Ivory Edition | Botanical Temple Flower Incense | PUNARVA",
      seoDescription:
        "PUNARVA Floral Incense Sticks (Ivory Edition, 20 sticks) crafted with 50% recycled dried temple flower powder, jigat, coconut husk, tulsi, and clove in Mysuru.",
      price: null, // Confirmed retail price to be added later
      priceCurrency: "INR",
      weight: "20 sticks",
      specifications: {
        packCount: "20 sticks",
        netWeight: "Awaiting confirmation",
        burnTime: "Awaiting confirmation",
        origin: "Mysuru, Karnataka, India",
      },
      shortDescription:
        "20-stick floral incense anchored by 50% recycled dried temple flower powder, jigat, coconut husk, desi cow dung, tulsi, and clove.",
      description:
        "A serene botanical composition led by 50% recycled dried temple flower powder paired with jigat, coconut husk, processed desi cow dung powder, fine wood, tulsi, and clove. Housed in PUNARVA's signature ivory and gold 20-stick box.",
      notes: "Recycled Temple Flowers, Tulsi, Clove & Natural Botanicals",
      ingredientsSummary:
        "Recycled Dried Temple Flower Powder (50%), Jigat Powder (15%), Coconut Husk Powder (12%), Processed Desi Cow Dung Powder (8%), Fine Wood Powder (8%), Tulsi Powder (3%), Clove Powder (2%), Charcoal Powder (2%).",
      ingredients: [
        { name: "Recycled Dried Temple Flower Powder", percentage: 50 },
        { name: "Jigat Powder", percentage: 15 },
        { name: "Coconut Husk Powder", percentage: 12 },
        { name: "Processed Desi Cow Dung Powder", percentage: 8 },
        { name: "Fine Wood Powder", percentage: 8 },
        { name: "Tulsi Powder", percentage: 3 },
        { name: "Clove Powder", percentage: 2 },
        { name: "Charcoal Powder", percentage: 2 },
      ],
      ingredientsStatus: "Verified Formulation (100%)",
      availability: "Demo Preview · Price Pending",
      image: "/images/products/punarva-floral-incense-ivory-box.webp",
      imageFallback: "/images/products/punarva-floral-incense-ivory-box.jpg",
      imageWidth: 1200,
      imageHeight: 1502,
      imageAlt:
        "PUNARVA Floral Incense Sticks — Ivory Edition 20-stick box made from recycled temple flowers",
    },
    {
      id: "sandalwood-dhoop-earth-box",
      slug: "sandalwood-dhoop-cones-brown-earth-edition",
      collection: "Dhoop",
      collectionTitle: "Sandalwood Dhoop Cones",
      edition: "Brown / Earth Edition",
      name: "Sandalwood Dhoop Cones — Brown/Earth Edition",
      seoTitle:
        "Sandalwood Dhoop Cones — Brown/Earth Edition (12 Cones) | Botanical Dhoop | PUNARVA",
      seoDescription:
        "PUNARVA Sandalwood Dhoop Cones (Brown/Earth Edition, 12 cones) made from recycled post-ritual temple flowers in Mysuru.",
      price: null, // Confirmed retail price to be added later
      priceCurrency: "INR",
      weight: "12 Cones",
      specifications: {
        packCount: "12 Cones",
        netWeight: "Awaiting confirmation",
        burnTime: "Awaiting confirmation",
        origin: "Mysuru, Karnataka, India",
      },
      shortDescription:
        "12 sandalwood botanical dhoop cones made from recycled temple flowers, presented in PUNARVA's earth-toned archival box.",
      description:
        "Botanical sandalwood dhoop cones crafted in Mysuru from recycled post-ritual temple flowers. Packaged as 12 cones in PUNARVA's brown and gold archival box.",
      notes: "Sandalwood (detailed fragrance notes awaiting confirmation)",
      ingredientsSummary:
        "Made from recycled temple flowers (full ingredient formulation awaiting verified product information).",
      ingredients: null, // Explicitly withheld until verified formulation is supplied
      ingredientsStatus: "Awaiting Verified Formulation",
      availability: "Demo Preview · Price Pending",
      image: "/images/products/punarva-sandalwood-dhoop-cones-brown-box.webp",
      imageFallback: "/images/products/punarva-sandalwood-dhoop-cones-brown-box.jpg",
      imageWidth: 1200,
      imageHeight: 1502,
      imageAlt:
        "PUNARVA Sandalwood Dhoop Cones — Brown/Earth Edition 12-cone box made from recycled temple flowers",
    },
    {
      id: "sandalwood-dhoop-ivory-box",
      slug: "sandalwood-dhoop-cones-ivory-edition",
      collection: "Dhoop",
      collectionTitle: "Sandalwood Dhoop Cones",
      edition: "Ivory Edition",
      name: "Sandalwood Dhoop Cones — Ivory Edition",
      seoTitle:
        "Sandalwood Dhoop Cones — Ivory Edition (12 Cones) | Botanical Dhoop | PUNARVA",
      seoDescription:
        "PUNARVA Sandalwood Dhoop Cones (Ivory Edition, 12 cones) crafted from recycled post-ritual temple flowers in Mysuru.",
      price: null, // Confirmed retail price to be added later
      priceCurrency: "INR",
      weight: "12 Cones",
      specifications: {
        packCount: "12 Cones",
        netWeight: "Awaiting confirmation",
        burnTime: "Awaiting confirmation",
        origin: "Mysuru, Karnataka, India",
      },
      shortDescription:
        "12 sandalwood botanical dhoop cones made from recycled temple flowers, presented in PUNARVA's ivory and gold box.",
      description:
        "Botanical sandalwood dhoop cones crafted in Mysuru from recycled post-ritual temple flowers. Packaged as 12 cones in PUNARVA's minimalist ivory and gold box.",
      notes: "Sandalwood (detailed fragrance notes awaiting confirmation)",
      ingredientsSummary:
        "Made from recycled temple flowers (full ingredient formulation awaiting verified product information).",
      ingredients: null, // Explicitly withheld until verified formulation is supplied
      ingredientsStatus: "Awaiting Verified Formulation",
      availability: "Demo Preview · Price Pending",
      image: "/images/products/punarva-sandalwood-dhoop-cones-ivory-box.webp",
      imageFallback: "/images/products/punarva-sandalwood-dhoop-cones-ivory-box.jpg",
      imageWidth: 1200,
      imageHeight: 1502,
      imageAlt:
        "PUNARVA Sandalwood Dhoop Cones — Ivory Edition 12-cone box made from recycled temple flowers",
    },
  ],

  closedLoopNodes: [
    {
      step: "Step 01 of 06 · Active Node",
      title: "Temple Offering",
      desc: "Every morning in Mysuru and across Karnataka, fresh marigold, rose, and jasmine blossoms are offered in temple rituals. Once ceremonies conclude, these botanicals remain rich in natural aroma and fibre.",
    },
    {
      step: "Step 02 of 06 · Active Node",
      title: "Flower Collection",
      desc: "Instead of entering routine disposal streams, post-ritual flowers are gathered and sorted for recovery and reuse.",
    },
    {
      step: "Step 03 of 06 · Active Node",
      title: "Segregation & Processing",
      desc: "Petals are separated from garland threads and stems, then dried carefully and milled into a clean, fine recycled floral powder.",
    },
    {
      step: "Step 04 of 06 · Active Node",
      title: "Incense & Dhoop Craft",
      desc: "Milled temple flower powder is blended with jigat, aromatic woods, roots, and natural resins to form PUNARVA floral incense sticks and dhoop cones.",
    },
    {
      step: "Step 05 of 06 · Active Node",
      title: "Consumer Ritual",
      desc: "Packaged in minimal recyclable botanical paper cartons, the finished fragrance enters homes and contemplative spaces for quiet daily rituals.",
    },
    {
      step: "Step 06 of 06 · Active Node",
      title: "Renewed Purpose",
      desc: "The botanical cycle completes: recovered post-ritual flowers receive a thoughtful second life as natural aromatic products.",
    },
  ],

  processStages: [
    {
      num: "01",
      status: "Stage 01 · Recovery",
      title: "Post-Ritual Flower Gathering",
      subtitle: "Collection in Mysuru",
      desc: "Following daily temple rituals, offered marigolds, roses, and jasmine blossoms are gathered in breathable baskets to preserve botanical character.",
      image: "/images/editorial/punarva-mysuru-marigold-jasmine-basket.webp",
      imageFallback: "/images/editorial/punarva-mysuru-marigold-jasmine-basket.jpg",
      imageWidth: 1200,
      imageHeight: 896,
      imageAlt:
        "Freshly collected marigold and jasmine temple flowers in a woven bamboo basket in Mysuru",
    },
    {
      num: "02",
      status: "Stage 02 · Segregation",
      title: "Manual Sorting & Petal Selection",
      subtitle: "Isolating Usable Botanical Material",
      desc: "Garland threads, stems, and non-floral materials are removed by hand so only clean usable petals proceed to drying.",
      image: "/images/editorial/punarva-craft-petal-sorting-stone-table.webp",
      imageFallback: "/images/editorial/punarva-craft-petal-sorting-stone-table.jpg",
      imageWidth: 1376,
      imageHeight: 768,
      imageAlt:
        "Hands sorting marigold and jasmine petals on a stone worktable beside dried botanical powder",
    },
    {
      num: "03",
      status: "Stage 03 · Dehydration",
      title: "Controlled Drying",
      subtitle: "Preparing Petals for Milling",
      desc: "Sorted petals are spread in thin layers on aerated woven trays to remove moisture steadily without scorching natural aromatics.",
      image: "/images/editorial/punarva-process-sun-drying-flower-petals.webp",
      imageFallback: "/images/editorial/punarva-process-sun-drying-flower-petals.jpg",
      imageWidth: 1200,
      imageHeight: 896,
      imageAlt:
        "Woven bamboo trays of marigold, rose, and jasmine petals drying in sunlight",
    },
    {
      num: "04",
      status: "Stage 04 · Formulation",
      title: "Botanical Milling & Blending",
      subtitle: "Combining Recycled Flower Powder with Woods & Resins",
      desc: "Dried petals are milled into recycled temple flower powder and blended in measured proportions with botanicals such as sandalwood, jigat, vetiver, loban, tulsi, and clove.",
      image: "/images/editorial/punarva-process-botanical-milling-powder.webp",
      imageFallback: "/images/editorial/punarva-process-botanical-milling-powder.jpg",
      imageWidth: 1200,
      imageHeight: 896,
      imageAlt:
        "Stone mortar and pestle surrounded by milled floral powder, dried buds, aromatic wood, and natural resin",
    },
    {
      num: "05",
      status: "Stage 05 · Forming",
      title: "Incense Sticks & Dhoop Cones",
      subtitle: "Slow Curing for Steady Fragrance Release",
      desc: "The blended botanical paste is formed into floral incense sticks and sandalwood dhoop cones, then cured evenly in small batches.",
      image: "/images/editorial/punarva-dhoop-cones-ceramic-dish.webp",
      imageFallback: "/images/editorial/punarva-dhoop-cones-ceramic-dish.jpg",
      imageWidth: 1200,
      imageHeight: 896,
      imageAlt:
        "Botanical dhoop cones resting on a ceramic dish with subtle rising incense smoke",
    },
    {
      num: "06",
      status: "Stage 06 · Presentation",
      title: "Considered Packaging & Renewal",
      subtitle: "Botanical Paper Cartons",
      desc: "Finished incense sticks and sandalwood dhoop cones are housed in PUNARVA's signature Brown/Earth and Ivory botanical paper cartons.",
      image: "/images/editorial/punarva-collection-lineup-stone.webp",
      imageFallback: "/images/editorial/punarva-collection-lineup-stone.jpg",
      imageWidth: 1027,
      imageHeight: 1532,
      imageAlt:
        "Complete PUNARVA packaging lineup showing Brown/Earth and Ivory editions of Floral Incense Sticks and Sandalwood Dhoop Cones",
    },
  ],

  pages: {
    home: {
      path: "/",
      file: "index.html",
      title: "PUNARVA — Sacred Origins. Renewed Purpose. | Mysuru Botanical Fragrance House",
      description:
        "PUNARVA is a botanical fragrance brand in Mysuru, Karnataka, transforming recovered post-ritual temple flowers into floral incense sticks and botanical dhoop.",
      robots: "index, follow",
      includeInSitemap: true,
      priority: "1.0",
      changefreq: "weekly",
    },
    story: {
      path: "/our-story",
      file: "our-story.html",
      title: "Our Story — Upcycled Temple Flowers & Botanical Craft | PUNARVA Mysuru",
      description:
        "Discover how PUNARVA in Mysuru, Karnataka transforms post-ritual temple flowers into thoughtful botanical incense sticks and dhoop.",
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
        "Explore all four PUNARVA editions: Floral Incense Sticks (Brown/Earth & Ivory) and Sandalwood Dhoop Cones (Brown/Earth & Ivory) crafted from recycled temple flowers.",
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
        "Explore PUNARVA's six-stage process in Mysuru: post-ritual flower gathering, hand sorting, dehydration, milling, botanical blending, and minimalist packaging.",
      robots: "index, follow",
      includeInSitemap: true,
      priority: "0.8",
      changefreq: "monthly",
    },
    sustainability: {
      path: "/sustainability",
      file: "sustainability.html",
      title: "Sustainability — Temple Flower Recovery & Material Reuse | PUNARVA",
      description:
        "Learn how PUNARVA practices responsible flower recovery, upcycling of post-ritual blossoms, and honest botanical fragrance production in Mysuru.",
      robots: "index, follow",
      includeInSitemap: true,
      priority: "0.8",
      changefreq: "monthly",
    },
    contact: {
      path: "/contact",
      file: "contact.html",
      title: "Contact & Enquiries — PUNARVA Mysuru | punarvaflorals@gmail.com",
      description:
        "Contact PUNARVA in Mysuru, Karnataka via punarvaflorals@gmail.com for product enquiries, wholesale requests, or collaborations.",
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
        "Review your selected PUNARVA floral incense sticks or sandalwood dhoop cones and submit a demonstration order request.",
      robots: "noindex, follow",
      includeInSitemap: false,
      priority: "0.3",
      changefreq: "monthly",
    },
  },
};
