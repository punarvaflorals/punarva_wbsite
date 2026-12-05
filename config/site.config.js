/**
 * PUNARVA — Central Site, Brand, Contact, Product & SEO Configuration
 * -------------------------------------------------------------------
 * Single source of truth for domain URL, brand identity, verified
 * product details, ingredient formulations, contact coordinates,
 * and public route metadata.
 *
 * IMPORTANT: Only verified product facts, pack counts, formulations,
 * and contact channels are listed here.
 */

export function getSiteUrl() {
  const envUrl =
    typeof process !== "undefined" && process.env && process.env.VITE_SITE_URL
      ? process.env.VITE_SITE_URL
      : "";
  const raw = envUrl || "https://punarva-wbsite.vercel.app";
  return raw.replace(/\/+$/, "");
}

export const SITE_CONFIG = {
  siteUrl: getSiteUrl(),

  brand: {
    name: "PUNARVA",
    legalName: "PUNARVA",
    tagline: "Sacred Origins. Renewed Purpose.",
    category:
      "Botanical fragrances, floral incense sticks, and sandalwood botanical dhoop made using recovered post-ritual temple flowers",
    concept:
      "Where sacred temple flowers find a second life through botanical fragrance, thoughtfully crafted in Mysuru.",
    logoPath: "/images/brand/punarva-logo-transparent.png",
    logoWebpPath: "/images/brand/punarva-logo-transparent.webp",
    ogImagePath: "/images/brand/punarva-og-share.jpg",
    themeColor: "#173D30",
    announcement:
      "Sacred Origins. Renewed Purpose. · Crafted from Post-Ritual Temple Flowers in Mysuru",
  },

  contact: {
    email: "punarvaflorals@gmail.com",
    city: "Mysuru",
    state: "Karnataka",
    country: "India",
    countryCode: "IN",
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

  // Four verified PUNARVA botanical editions
  products: [
    {
      id: "floral-incense-ivory-box",
      slug: "floral-incense-sticks-ivory-edition",
      collection: "Incense",
      collectionTitle: "Incense Sticks",
      edition: "Ivory Edition",
      name: "Floral Incense Sticks — Ivory Edition",
      seoTitle:
        "Floral Incense Sticks — Ivory Edition | Upcycled Temple Flower Incense | PUNARVA",
      seoDescription:
        "PUNARVA Floral Incense Sticks (Ivory Edition, 20 sticks) crafted with 50% recycled dried temple flower powder, jigat, coconut husk, tulsi, and clove in Mysuru.",
      originalPrice: 169,
      price: 99,
      priceCurrency: "INR",
      weight: "20 Sticks",
      specifications: {
        packCount: "20 Sticks",
        packaging: "Ivory Printed Paperboard Carton",
        origin: "Mysuru, Karnataka, India",
      },
      shortDescription:
        "Twenty botanical incense sticks led by 50% recycled dried temple flower powder, tulsi, and warm clove.",
      description:
        "Crafted in Mysuru from recovered post-ritual temple flowers, the Ivory Edition balances 50% recycled dried temple flower powder with jigat binder, coconut husk, processed desi cow dung powder, fine wood, tulsi, and clove. Housed in PUNARVA's signature ivory paperboard carton printed with marigold and lotus linework.",
      howToUse:
        "Light the tip of a single stick until a gentle flame appears, allow it to catch briefly, then extinguish the flame and rest the stick in a heat-safe stone or brass holder in a well-ventilated space.",
      notes: "Recycled Temple Flowers · Tulsi · Warm Clove & Botanical Wood",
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
      ingredientsStatus: "Verified Composition",
      availability: "Small-Batch Atelier Edition",
      image: "/images/products/punarva-floral-incense-ivory-box.webp",
      imageFallback: "/images/products/punarva-floral-incense-ivory-box.jpg",
      imageWidth: 1200,
      imageHeight: 1502,
      imageAlt:
        "PUNARVA Floral Incense Sticks — Ivory Edition 20-stick box made from recycled temple flowers",
      gallery: [
        {
          label: "Front View",
          src: "/images/products/punarva-floral-incense-ivory-box.webp",
          fallback: "/images/products/punarva-floral-incense-ivory-box.jpg",
          width: 1200,
          height: 1502,
          alt: "PUNARVA Floral Incense Sticks — Ivory Edition front packaging with incense sticks and dried marigold",
        },
        {
          label: "Packaging Detail",
          src: "/images/products/punarva-floral-incense-ivory-detail.webp",
          fallback: "/images/products/punarva-floral-incense-ivory-detail.jpg",
          width: 900,
          height: 1125,
          alt: "Close-up of PUNARVA Ivory Edition emblem, typography, and lotus-marigold botanical engraving",
        },
        {
          label: "On Carved Stone",
          src: "/images/editorial/punarva-real-incense-boxes-temple-stone.webp",
          fallback: "/images/editorial/punarva-real-incense-boxes-temple-stone.jpg",
          width: 1200,
          height: 940,
          alt: "PUNARVA Ivory and Earth Floral Incense Stick boxes resting on carved temple sandstone",
        },
        {
          label: "Ritual Setting",
          src: "/images/editorial/punarva-fragrance-ritual-stone-incense-smoke.webp",
          fallback: "/images/editorial/punarva-fragrance-ritual-stone-incense-smoke.jpg",
          width: 1376,
          height: 768,
          alt: "Lit botanical incense stick in a stone holder with rising smoke beside marigold petals",
        },
      ],
    },
    {
      id: "floral-incense-earth-box",
      slug: "floral-incense-sticks-earth-edition",
      collection: "Incense",
      collectionTitle: "Incense Sticks",
      edition: "Earth Edition",
      name: "Floral Incense Sticks — Earth Edition",
      seoTitle:
        "Floral Incense Sticks — Earth Edition | Temple Flower & Sandalwood Incense | PUNARVA",
      seoDescription:
        "PUNARVA Floral Incense Sticks (Earth Edition, 20 sticks) crafted with 45% recycled dried temple flower powder, 18% sandalwood powder, rose petal, oud, and loban in Mysuru.",
      originalPrice: 349,
      price: 149,
      priceCurrency: "INR",
      weight: "20 Sticks",
      specifications: {
        packCount: "20 Sticks",
        packaging: "Deep Earth Printed Paperboard Carton",
        origin: "Mysuru, Karnataka, India",
      },
      shortDescription:
        "Twenty botanical incense sticks uniting recycled temple flowers, sandalwood, dried rose petals, agarwood, and frankincense.",
      description:
        "An earth-warmed composition uniting 45% recycled dried temple flower powder with 18% sandalwood powder, jigat, dried rose petals, agarwood (oud), frankincense (loban), vetiver (khus), fine wood, and clove. Presented in PUNARVA's deep earth brown paperboard carton accented with antique gold temple artwork.",
      howToUse:
        "Light the tip of an incense stick, wait a few seconds for the ember to glow, then extinguish the flame and place in a stone or ceramic holder in a calm, ventilated room.",
      notes: "Recycled Temple Flowers · Sandalwood · Rose Petal · Agarwood & Loban",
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
      ingredientsStatus: "Verified Composition",
      availability: "Small-Batch Atelier Edition",
      image: "/images/products/punarva-floral-incense-brown-box.webp",
      imageFallback: "/images/products/punarva-floral-incense-brown-box.jpg",
      imageWidth: 1200,
      imageHeight: 1600,
      imageAlt:
        "PUNARVA Floral Incense Sticks — Earth Edition 20-stick box made from recycled temple flowers",
      gallery: [
        {
          label: "Front View",
          src: "/images/products/punarva-floral-incense-brown-box.webp",
          fallback: "/images/products/punarva-floral-incense-brown-box.jpg",
          width: 1200,
          height: 1600,
          alt: "PUNARVA Floral Incense Sticks — Earth Edition front packaging with twine-tied sticks and petals",
        },
        {
          label: "Packaging Detail",
          src: "/images/products/punarva-floral-incense-brown-detail.webp",
          fallback: "/images/products/punarva-floral-incense-brown-detail.jpg",
          width: 900,
          height: 1125,
          alt: "Close-up of PUNARVA Earth Edition gold temple shikhara, marigold filigree, and side panel artwork",
        },
        {
          label: "On Timber Bench",
          src: "/images/editorial/punarva-real-incense-boxes-bench.webp",
          fallback: "/images/editorial/punarva-real-incense-boxes-bench.jpg",
          width: 1200,
          height: 1500,
          alt: "PUNARVA Earth and Ivory floral incense boxes photographed with rolled botanical sticks",
        },
        {
          label: "Ritual Setting",
          src: "/images/editorial/punarva-fragrance-ritual-stone-incense-smoke.webp",
          fallback: "/images/editorial/punarva-fragrance-ritual-stone-incense-smoke.jpg",
          width: 1376,
          height: 768,
          alt: "Incense burning calmly in a stone holder amidst sunlit Mysuru interior warmth",
        },
      ],
    },
    {
      id: "sandalwood-dhoop-ivory-box",
      slug: "sandalwood-botanical-dhoop-ivory-edition",
      collection: "Dhoop",
      collectionTitle: "Botanical Dhoop",
      edition: "Ivory Edition",
      name: "Sandalwood Botanical Dhoop — Ivory Edition",
      seoTitle:
        "Sandalwood Botanical Dhoop — Ivory Edition (12 Cones) | Temple Flower Dhoop | PUNARVA",
      seoDescription:
        "PUNARVA Sandalwood Botanical Dhoop Cones (Ivory Edition, 12 cones) crafted from sandalwood and recycled post-ritual temple flowers in Mysuru.",
      originalPrice: 149,
      price: 99,
      priceCurrency: "INR",
      weight: "12 Cones",
      specifications: {
        packCount: "12 Cones",
        packaging: "Ivory Printed Paperboard Carton",
        origin: "Mysuru, Karnataka, India",
      },
      shortDescription:
        "Twelve sandalwood dhoop cones crafted from recycled temple flowers in PUNARVA's ivory and antique gold carton.",
      description:
        "Botanical sandalwood dhoop cones crafted in Mysuru using recovered post-ritual temple flowers. Packaged as 12 cones inside PUNARVA's ivory paperboard box featuring a circular emblem, marigold linework, and arch window for quiet morning or evening rituals.",
      howToUse:
        "Set a dhoop cone upright on a heat-resistant stone or ceramic resting dish. Light the narrow tip until an ember forms, gently blow out the flame, and let the smoke rise in a ventilated space.",
      notes: "Sandalwood · Crafted from Recycled Temple Flowers",
      ingredientsSummary:
        "Made with sandalwood and recycled post-ritual temple flowers. Full botanical percentage documentation is provided directly upon enquiry.",
      ingredients: null,
      ingredientsStatus: "Shared Upon Enquiry",
      availability: "Small-Batch Atelier Edition",
      image: "/images/products/punarva-sandalwood-dhoop-cones-ivory-box.webp",
      imageFallback: "/images/products/punarva-sandalwood-dhoop-cones-ivory-box.jpg",
      imageWidth: 1200,
      imageHeight: 1502,
      imageAlt:
        "PUNARVA Sandalwood Botanical Dhoop — Ivory Edition 12-cone box made from recycled temple flowers",
      gallery: [
        {
          label: "Front View",
          src: "/images/products/punarva-sandalwood-dhoop-cones-ivory-box.webp",
          fallback: "/images/products/punarva-sandalwood-dhoop-cones-ivory-box.jpg",
          width: 1200,
          height: 1502,
          alt: "PUNARVA Sandalwood Dhoop Cones — Ivory Edition front carton with cones and sandalwood",
        },
        {
          label: "Packaging Detail",
          src: "/images/products/punarva-sandalwood-dhoop-ivory-detail.webp",
          fallback: "/images/products/punarva-sandalwood-dhoop-ivory-detail.jpg",
          width: 900,
          height: 1125,
          alt: "Close-up of Ivory Dhoop circular monogram, 12-cone specification, and arch cutout artwork",
        },
        {
          label: "On Natural Stone",
          src: "/images/products/punarva-sandalwood-dhoop-ivory-angled.webp",
          fallback: "/images/products/punarva-sandalwood-dhoop-ivory-angled.jpg",
          width: 900,
          height: 1125,
          alt: "Angled studio view of Sandalwood Dhoop Cones Ivory Edition resting on natural stone with marigolds",
        },
        {
          label: "Ritual Setting",
          src: "/images/editorial/punarva-dhoop-cones-ceramic-dish.webp",
          fallback: "/images/editorial/punarva-dhoop-cones-ceramic-dish.jpg",
          width: 1200,
          height: 896,
          alt: "Botanical dhoop cones smouldering softly on a handcrafted ceramic resting dish",
        },
      ],
    },
    {
      id: "sandalwood-dhoop-earth-box",
      slug: "sandalwood-botanical-dhoop-earth-edition",
      collection: "Dhoop",
      collectionTitle: "Botanical Dhoop",
      edition: "Earth Edition",
      name: "Sandalwood Botanical Dhoop — Earth Edition",
      seoTitle:
        "Sandalwood Botanical Dhoop — Earth Edition (12 Cones) | Temple Flower Dhoop | PUNARVA",
      seoDescription:
        "PUNARVA Sandalwood Botanical Dhoop Cones (Earth Edition, 12 cones) crafted from sandalwood and recycled post-ritual temple flowers in Mysuru.",
      originalPrice: 299,
      price: 149,
      priceCurrency: "INR",
      weight: "12 Cones",
      specifications: {
        packCount: "12 Cones",
        packaging: "Deep Earth Printed Paperboard Carton",
        origin: "Mysuru, Karnataka, India",
      },
      shortDescription:
        "Twelve sandalwood dhoop cones made from recycled temple flowers, housed in PUNARVA's deep brown and gold carton.",
      description:
        "Botanical sandalwood dhoop cones formed in Mysuru from recovered post-ritual temple flowers. Housed as 12 cones inside PUNARVA's earth-toned archival carton featuring gold temple linework and arch window for evening contemplation.",
      howToUse:
        "Place the cone upright on a heat-safe ceramic or stone dish. Light the narrow tip briefly, extinguish the flame, and enjoy the steady warmth of natural botanical smoke.",
      notes: "Sandalwood · Crafted from Recycled Temple Flowers",
      ingredientsSummary:
        "Made with sandalwood and recycled post-ritual temple flowers. Full botanical percentage documentation is provided directly upon enquiry.",
      ingredients: null,
      ingredientsStatus: "Shared Upon Enquiry",
      availability: "Small-Batch Atelier Edition",
      image: "/images/products/punarva-sandalwood-dhoop-cones-brown-box.webp",
      imageFallback: "/images/products/punarva-sandalwood-dhoop-cones-brown-box.jpg",
      imageWidth: 1200,
      imageHeight: 1502,
      imageAlt:
        "PUNARVA Sandalwood Botanical Dhoop — Earth Edition 12-cone box made from recycled temple flowers",
      gallery: [
        {
          label: "Front View",
          src: "/images/products/punarva-sandalwood-dhoop-cones-brown-box.webp",
          fallback: "/images/products/punarva-sandalwood-dhoop-cones-brown-box.jpg",
          width: 1200,
          height: 1502,
          alt: "PUNARVA Sandalwood Dhoop Cones — Earth Edition front carton with sandalwood chips and cones",
        },
        {
          label: "Packaging Detail",
          src: "/images/products/punarva-sandalwood-dhoop-brown-detail.webp",
          fallback: "/images/products/punarva-sandalwood-dhoop-brown-detail.jpg",
          width: 900,
          height: 1125,
          alt: "Close-up of Earth Dhoop temple engraving, gold sunrise border, and arch cutout window",
        },
        {
          label: "On Natural Stone",
          src: "/images/products/punarva-sandalwood-dhoop-brown-angled.webp",
          fallback: "/images/products/punarva-sandalwood-dhoop-brown-angled.jpg",
          width: 900,
          height: 1125,
          alt: "Angled studio view of Earth Edition Sandalwood Dhoop Cones on raw sandstone with cones and marigolds",
        },
        {
          label: "Ritual Setting",
          src: "/images/editorial/punarva-dhoop-cones-ceramic-dish.webp",
          fallback: "/images/editorial/punarva-dhoop-cones-ceramic-dish.jpg",
          width: 1200,
          height: 896,
          alt: "Sandalwood dhoop cones burning on a rustic stone-glazed dish with marigold petals",
        },
      ],
    },
  ],

  closedLoopNodes: [
    {
      step: "Step 01 of 06 · Sacred Origins",
      title: "Temple Flower Collection",
      desc: "Every morning in Mysuru, marigolds, roses, and jasmine blossoms offered during temple rituals are respectfully collected in ventilated baskets while their natural aroma remains fresh.",
    },
    {
      step: "Step 02 of 06 · Preparation",
      title: "Sorting & Segregation",
      desc: "Garland threads, stems, and non-floral components are separated by hand on stone tables so only clean petals enter preparation.",
    },
    {
      step: "Step 03 of 06 · Preservation",
      title: "Dehydration & Milling",
      desc: "Clean petals are spread thinly on woven trays to dehydrate naturally, then finely milled into recycled dried temple flower powder.",
    },
    {
      step: "Step 04 of 06 · Formulation",
      title: "Blending & Crafting",
      desc: "Recycled floral powder (45%–50% in our Floral Incense Sticks) is blended with sandalwood, jigat, aromatic woods, roots, and natural resins into sticks and dhoop cones.",
    },
    {
      step: "Step 05 of 06 · Sanctuary",
      title: "Mindful Ritual",
      desc: "Presented in printed paperboard cartons, each edition returns to homes and contemplative spaces for unhurried daily fragrance rituals.",
    },
    {
      step: "Step 06 of 06 · Circularity",
      title: "Renewed Purpose",
      desc: "Every recovered blossom receives a second chapter—honouring both the devotion of its first offering and responsible stewardship.",
    },
  ],

  processStages: [
    {
      num: "01",
      status: "Stage One · Mysuru Temples",
      title: "Temple Flower Collection",
      subtitle: "Respectful Recovery After Devotion",
      desc: "Following daily temple rituals in Mysuru, marigold garlands, roses, and jasmine blossoms are collected in breathable woven baskets so petals remain airy and intact.",
      image: "/images/editorial/punarva-mysuru-marigold-jasmine-basket.webp",
      imageFallback: "/images/editorial/punarva-mysuru-marigold-jasmine-basket.jpg",
      imageWidth: 1200,
      imageHeight: 896,
      imageAlt:
        "Freshly collected marigold and jasmine flowers arranged in a shallow woven basket on natural stone",
    },
    {
      num: "02",
      status: "Stage Two · Hand Segregation",
      title: "Sorting and Segregation",
      subtitle: "Separating Pure Petals by Hand",
      desc: "On clean stone worktables, cotton garland threads, stiff stems, and damp leaves are carefully separated by hand so only clean floral petals proceed to drying.",
      image: "/images/editorial/punarva-craft-petal-sorting-stone-table.webp",
      imageFallback: "/images/editorial/punarva-craft-petal-sorting-stone-table.jpg",
      imageWidth: 1376,
      imageHeight: 768,
      imageAlt:
        "Hands sorting marigold and jasmine petals on a stone worktable beside natural wood powders",
    },
    {
      num: "03",
      status: "Stage Three · Natural Drying",
      title: "Dehydration",
      subtitle: "Aerated Solar & Shade Drying",
      desc: "Segregated blossoms are spread in thin layers across wide woven bamboo trays to dehydrate steadily in warm light and moving air without scorching their delicate fragrance notes.",
      image: "/images/editorial/punarva-process-sun-drying-flower-petals.webp",
      imageFallback: "/images/editorial/punarva-process-sun-drying-flower-petals.jpg",
      imageWidth: 1200,
      imageHeight: 896,
      imageAlt:
        "Woven bamboo trays filled with sorted marigold, red rose, and white jasmine petals drying in courtyard sunlight",
    },
    {
      num: "04",
      status: "Stage Four · Botanical Milling",
      title: "Botanical Processing and Milling",
      subtitle: "Fine Recycled Temple Flower Base",
      desc: "Crisp dehydrated petals are ground and sieved into uniform recycled dried temple flower powder alongside natural aromatic botanicals ready for measured formulation.",
      image: "/images/editorial/punarva-process-botanical-milling-powder.webp",
      imageFallback: "/images/editorial/punarva-process-botanical-milling-powder.jpg",
      imageWidth: 1200,
      imageHeight: 896,
      imageAlt:
        "Stone mortar and pestle surrounded by milled floral powder, sandalwood shavings, resin tears, and jasmine buds",
    },
    {
      num: "05",
      status: "Stage Five · Small-Batch Blending",
      title: "Blending and Incense Crafting",
      subtitle: "Measured Formulations & Slow Curing",
      desc: "Recycled floral powder is combined with jigat binder, sandalwood, loban, agarwood, vetiver, tulsi, and clove in verified proportions, then hand-formed into incense sticks and dhoop cones and cured gently.",
      image: "/images/editorial/punarva-real-incense-boxes-bench.webp",
      imageFallback: "/images/editorial/punarva-real-incense-boxes-bench.jpg",
      imageWidth: 1200,
      imageHeight: 1500,
      imageAlt:
        "Hand-rolled PUNARVA botanical incense sticks resting across Ivory and Earth packaging cartons",
    },
    {
      num: "06",
      status: "Stage Six · Archival Presentation",
      title: "Packaging and Renewal",
      subtitle: "Ivory & Earth Botanical Editions",
      desc: "Cured sticks (20 sticks per box) and dhoop cones (12 cones per box) are sealed inside PUNARVA's Ivory and Earth printed paperboard cartons—completing the journey from temple offering to quiet daily ritual.",
      image: "/images/editorial/punarva-real-incense-boxes-temple-stone.webp",
      imageFallback: "/images/editorial/punarva-real-incense-boxes-temple-stone.jpg",
      imageWidth: 1200,
      imageHeight: 940,
      imageAlt:
        "Finished PUNARVA Ivory and Earth Floral Incense Stick boxes resting on carved sandstone in warm light",
    },
  ],

  pages: {
    home: {
      path: "/",
      file: "index.html",
      title: "PUNARVA — Sacred Origins. Renewed Purpose. | Mysuru Botanical Fragrance House",
      description:
        "PUNARVA is an Indian botanical fragrance house in Mysuru, Karnataka, crafting luxury floral incense sticks and sandalwood botanical dhoop from recovered post-ritual temple flowers.",
      robots: "index, follow",
      includeInSitemap: true,
      priority: "1.0",
      changefreq: "weekly",
    },
    story: {
      path: "/our-story",
      file: "our-story.html",
      title: "Our Story — Heritage of Mysuru & Temple Flower Renewal | PUNARVA",
      description:
        "Discover why PUNARVA was created in Mysuru, Karnataka—bridging sacred temple floral offerings with contemporary Indian botanical perfumery.",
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
        "Explore all four PUNARVA editions: Floral Incense Sticks (Ivory & Earth Editions) and Sandalwood Botanical Dhoop (Ivory & Earth Editions) crafted in Mysuru.",
      robots: "index, follow",
      includeInSitemap: true,
      priority: "0.9",
      changefreq: "weekly",
    },
    process: {
      path: "/our-process",
      file: "our-process.html",
      title: "Our Process — Six Stages from Temple Flower to Fragrance | PUNARVA",
      description:
        "Follow PUNARVA's six-stage documentary process in Mysuru: Temple Flower Collection, Sorting and Segregation, Dehydration, Botanical Processing and Milling, Blending and Incense Crafting, and Packaging and Renewal.",
      robots: "index, follow",
      includeInSitemap: true,
      priority: "0.8",
      changefreq: "monthly",
    },
    sustainability: {
      path: "/sustainability",
      file: "sustainability.html",
      title: "Sustainability — Circular Temple Flower Stewardship | PUNARVA Mysuru",
      description:
        "Explore how PUNARVA practices post-ritual flower recovery, manual sorting, and transparent circular stewardship in Mysuru, Karnataka.",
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
        "Connect with PUNARVA in Mysuru, Karnataka via punarvaflorals@gmail.com to enquire about orders, wholesale pricing, or availability.",
      robots: "index, follow",
      includeInSitemap: true,
      priority: "0.7",
      changefreq: "monthly",
    },
  },
};
