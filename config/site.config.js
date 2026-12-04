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
      "Botanical fragrances, floral incense sticks, and botanical dhoop made using recovered post-ritual temple flowers",
    concept:
      "Where sacred temple flowers find a second life through botanical fragrance, thoughtfully crafted in Mysuru.",
    logoPath: "/images/brand/punarva-logo-transparent.png",
    logoWebpPath: "/images/brand/punarva-logo-transparent.webp",
    ogImagePath: "/images/brand/punarva-og-share.jpg",
    themeColor: "#173D30",
    announcement:
      "Sacred Origins. Renewed Purpose. · Crafted from Post-Ritual Temple Flowers in Mysuru",
  },

  // Verified location & email + configurable Google Business Profile fields
  contact: {
    email: "punarvaflorals@gmail.com",
    city: "Mysuru",
    state: "Karnataka",
    country: "India",
    countryCode: "IN",
    locationDisplay: "Mysuru, Karnataka, India",
    streetAddress: "",
    postalCode: "",
    phone: "",
    whatsapp: "",
    openingHours: "",
    mapUrl: "",
    googleBusinessProfileUrl: "",
  },

  // Configurable social channels
  social: {
    instagram: {
      key: "instagram",
      label: "Instagram",
      handle: "@punarva_florals",
      url: "https://www.instagram.com/punarva_florals?bqrl=MW8zMGxkeWEyaHQ4ZQ==",
    },
    youtube: {
      key: "youtube",
      label: "YouTube",
      handle: "",
      url: "",
    },
  },

  // Four verified PUNARVA product editions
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
      price: null,
      priceCurrency: "INR",
      weight: "20 Sticks",
      specifications: {
        packCount: "20 Sticks",
        netWeight: "Confirmed upon enquiry",
        origin: "Mysuru, Karnataka, India",
      },
      shortDescription:
        "Twenty hand-finished botanical incense sticks led by 50% recycled dried temple flower powder, tulsi, and clove.",
      description:
        "Crafted in Mysuru from recovered post-ritual temple flowers, the Ivory Edition balances 50% recycled dried temple flower powder with jigat, coconut husk, processed desi cow dung powder, fine wood, tulsi, and clove. Housed in PUNARVA's signature ivory and antique gold carton.",
      howToUse:
        "Light the coated tip of a single stick until a gentle flame appears, allow it to catch briefly, then extinguish the flame and rest the stick in a heat-safe stone or brass holder in a well-ventilated room.",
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
      ingredientsStatus: "Verified Botanical Formulation",
      availability: "Enquire for Pricing",
      image: "/images/products/punarva-floral-incense-ivory-box.webp",
      imageFallback: "/images/products/punarva-floral-incense-ivory-box.jpg",
      imageWidth: 1200,
      imageHeight: 1502,
      imageAlt:
        "PUNARVA Floral Incense Sticks — Ivory Edition 20-stick box made from recycled temple flowers",
      gallery: [
        {
          label: "Front Packaging",
          src: "/images/products/punarva-floral-incense-ivory-box.webp",
          fallback: "/images/products/punarva-floral-incense-ivory-box.jpg",
          alt: "PUNARVA Floral Incense Sticks — Ivory Edition front packaging with botanical incense sticks",
        },
        {
          label: "On Carved Stone",
          src: "/images/editorial/punarva-real-incense-boxes-temple-stone.webp",
          fallback: "/images/editorial/punarva-real-incense-boxes-temple-stone.jpg",
          alt: "PUNARVA Ivory and Earth Floral Incense Stick boxes resting on carved sandstone",
        },
        {
          label: "Studio Lineup",
          src: "/images/editorial/punarva-collection-lineup-stone.webp",
          fallback: "/images/editorial/punarva-collection-lineup-stone.jpg",
          alt: "Complete PUNARVA botanical incense and dhoop studio lineup on natural stone",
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
      price: null,
      priceCurrency: "INR",
      weight: "20 Sticks",
      specifications: {
        packCount: "20 Sticks",
        netWeight: "Confirmed upon enquiry",
        origin: "Mysuru, Karnataka, India",
      },
      shortDescription:
        "Twenty botanical incense sticks uniting recycled temple flowers, sandalwood, dried rose petals, agarwood, and frankincense.",
      description:
        "An earth-warmed composition uniting 45% recycled dried temple flower powder with 18% sandalwood powder, jigat, dried rose petals, agarwood (oud), frankincense (loban), vetiver (khus), fine wood, and clove. Presented in PUNARVA's deep brown and gold archival carton.",
      howToUse:
        "Light the tip of an incense stick, wait a few seconds for the ember to glow, then extinguish the flame and place in a stone or ceramic holder in a calm, ventilated space.",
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
      ingredientsStatus: "Verified Botanical Formulation",
      availability: "Enquire for Pricing",
      image: "/images/products/punarva-floral-incense-brown-box.webp",
      imageFallback: "/images/products/punarva-floral-incense-brown-box.jpg",
      imageWidth: 1200,
      imageHeight: 1600,
      imageAlt:
        "PUNARVA Floral Incense Sticks — Earth Edition 20-stick box made from recycled temple flowers",
      gallery: [
        {
          label: "Front Packaging",
          src: "/images/products/punarva-floral-incense-brown-box.webp",
          fallback: "/images/products/punarva-floral-incense-brown-box.jpg",
          alt: "PUNARVA Floral Incense Sticks — Earth Edition front packaging with tied sticks and marigold petals",
        },
        {
          label: "In Frame",
          src: "/images/editorial/punarva-real-incense-boxes-bench.webp",
          fallback: "/images/editorial/punarva-real-incense-boxes-bench.jpg",
          alt: "PUNARVA Ivory and Earth floral incense boxes alongside hand-rolled botanical sticks",
        },
        {
          label: "On Carved Stone",
          src: "/images/editorial/punarva-real-incense-boxes-temple-stone.webp",
          fallback: "/images/editorial/punarva-real-incense-boxes-temple-stone.jpg",
          alt: "PUNARVA Floral Incense Stick boxes resting on carved temple sandstone",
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
        "PUNARVA Sandalwood Botanical Dhoop Cones (Ivory Edition, 12 cones) made from recycled post-ritual temple flowers in Mysuru.",
      price: null,
      priceCurrency: "INR",
      weight: "12 Cones",
      specifications: {
        packCount: "12 Cones",
        netWeight: "Confirmed upon enquiry",
        origin: "Mysuru, Karnataka, India",
      },
      shortDescription:
        "Twelve sandalwood dhoop cones crafted from recycled temple flowers in PUNARVA's minimalist ivory and gold box.",
      description:
        "Botanical sandalwood dhoop cones made in Mysuru using recovered post-ritual temple flowers. Packaged as 12 cones in PUNARVA's ivory and antique gold edition box for contemplative morning or evening rituals.",
      howToUse:
        "Set a dhoop cone upright on a heat-resistant stone or ceramic dish. Light the pointed tip until it catches, gently blow out the flame, and allow the ember to smoulder cleanly.",
      notes: "Sandalwood · Crafted from Recycled Temple Flowers",
      ingredientsSummary:
        "Made from recycled temple flowers. Detailed ingredient percentages for our dhoop cones are awaiting verified publication.",
      ingredients: null,
      ingredientsStatus: "Awaiting Verified Formulation",
      availability: "Enquire for Pricing",
      image: "/images/products/punarva-sandalwood-dhoop-cones-ivory-box.webp",
      imageFallback: "/images/products/punarva-sandalwood-dhoop-cones-ivory-box.jpg",
      imageWidth: 1200,
      imageHeight: 1502,
      imageAlt:
        "PUNARVA Sandalwood Botanical Dhoop — Ivory Edition 12-cone box made from recycled temple flowers",
      gallery: [
        {
          label: "Front Packaging",
          src: "/images/products/punarva-sandalwood-dhoop-cones-ivory-box.webp",
          fallback: "/images/products/punarva-sandalwood-dhoop-cones-ivory-box.jpg",
          alt: "PUNARVA Sandalwood Dhoop Cones — Ivory Edition front packaging with botanical cones",
        },
        {
          label: "Studio Lineup",
          src: "/images/editorial/punarva-collection-lineup-stone.webp",
          fallback: "/images/editorial/punarva-collection-lineup-stone.jpg",
          alt: "Complete PUNARVA collection lineup featuring Sandalwood Dhoop Cones on stone",
        },
        {
          label: "Ritual Mood",
          src: "/images/editorial/punarva-dhoop-cones-ceramic-dish.webp",
          fallback: "/images/editorial/punarva-dhoop-cones-ceramic-dish.jpg",
          alt: "Botanical dhoop cones resting on a ceramic dish with subtle smoke and marigold petals",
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
        "PUNARVA Sandalwood Botanical Dhoop Cones (Earth Edition, 12 cones) crafted from recycled post-ritual temple flowers in Mysuru.",
      price: null,
      priceCurrency: "INR",
      weight: "12 Cones",
      specifications: {
        packCount: "12 Cones",
        netWeight: "Confirmed upon enquiry",
        origin: "Mysuru, Karnataka, India",
      },
      shortDescription:
        "Twelve sandalwood dhoop cones made from recycled temple flowers, housed in PUNARVA's deep brown and gold edition box.",
      description:
        "Botanical sandalwood dhoop cones formed from recovered post-ritual temple flowers in Mysuru. Housed as 12 cones in PUNARVA's earth-toned archival carton for unhurried evening stillness.",
      howToUse:
        "Place the cone upright on a heat-safe ceramic or stone resting dish. Light the narrow tip briefly, extinguish the flame, and enjoy the warm, unhurried plume of botanical smoke.",
      notes: "Sandalwood · Crafted from Recycled Temple Flowers",
      ingredientsSummary:
        "Made from recycled temple flowers. Detailed ingredient percentages for our dhoop cones are awaiting verified publication.",
      ingredients: null,
      ingredientsStatus: "Awaiting Verified Formulation",
      availability: "Enquire for Pricing",
      image: "/images/products/punarva-sandalwood-dhoop-cones-brown-box.webp",
      imageFallback: "/images/products/punarva-sandalwood-dhoop-cones-brown-box.jpg",
      imageWidth: 1200,
      imageHeight: 1502,
      imageAlt:
        "PUNARVA Sandalwood Botanical Dhoop — Earth Edition 12-cone box made from recycled temple flowers",
      gallery: [
        {
          label: "Front Packaging",
          src: "/images/products/punarva-sandalwood-dhoop-cones-brown-box.webp",
          fallback: "/images/products/punarva-sandalwood-dhoop-cones-brown-box.jpg",
          alt: "PUNARVA Sandalwood Dhoop Cones — Earth Edition front packaging with sandalwood and marigold",
        },
        {
          label: "Studio Lineup",
          src: "/images/editorial/punarva-collection-lineup-stone.webp",
          fallback: "/images/editorial/punarva-collection-lineup-stone.jpg",
          alt: "Complete PUNARVA collection lineup featuring Earth Edition Dhoop Cones",
        },
        {
          label: "Ritual Mood",
          src: "/images/editorial/punarva-dhoop-cones-ceramic-dish.webp",
          fallback: "/images/editorial/punarva-dhoop-cones-ceramic-dish.jpg",
          alt: "Botanical dhoop cones resting on a ceramic dish with rising smoke",
        },
      ],
    },
  ],

  closedLoopNodes: [
    {
      step: "Step 01 of 06 · Sacred Origins",
      title: "Temple Offering",
      desc: "Every day in Mysuru and across Karnataka, marigolds, roses, and jasmine blossoms are offered in temple rituals. Once ceremonies conclude, these botanicals still hold rich natural aroma and fibre.",
    },
    {
      step: "Step 02 of 06 · Recovery",
      title: "Floral Collection",
      desc: "Rather than entering routine waste streams, post-ritual flowers are gathered thoughtfully in ventilated baskets to preserve their natural freshness before sorting.",
    },
    {
      step: "Step 03 of 06 · Preparation",
      title: "Sorting & Dehydration",
      desc: "Non-floral garland threads and stems are separated by hand; clean petals are gently dried and milled into recycled dried temple flower powder.",
    },
    {
      step: "Step 04 of 06 · Formulation",
      title: "Blending & Craft",
      desc: "The recycled floral base is blended with jigat, sandalwood, aromatic woods, roots, and natural resins to form PUNARVA incense sticks and botanical dhoop cones.",
    },
    {
      step: "Step 05 of 06 · Sanctuary",
      title: "Consumer Ritual",
      desc: "Housed in considered botanical paper cartons, each fragrance returns to quiet homes and contemplative spaces for morning and evening rituals.",
    },
    {
      step: "Step 06 of 06 · Circularity",
      title: "Renewed Purpose",
      desc: "Every flower receives another story—honouring both the devotion of its first offering and mindful stewardship of botanical resources.",
    },
  ],

  processStages: [
    {
      num: "01",
      status: "Stage One",
      title: "Temple Offering",
      subtitle: "Sacred Beginnings in Mysuru",
      desc: "Every morning in Mysuru, garlands of marigold, rose, and jasmine are offered in quiet devotion. Once daily temple rituals conclude, these blossoms still carry abundant botanical character.",
      image: "/images/editorial/punarva-stage-01-temple-floral-offering.webp",
      imageFallback: "/images/editorial/punarva-stage-01-temple-floral-offering.jpg",
      imageWidth: 1200,
      imageHeight: 896,
      imageAlt:
        "Temple marigold garlands and jasmine blossoms gathered respectfully after morning rituals",
    },
    {
      num: "02",
      status: "Stage Two",
      title: "Floral Collection",
      subtitle: "Gathering Post-Ritual Blossoms",
      desc: "Offered flowers are collected in breathable woven baskets so petals remain airy and dry until they reach our Mysuru sorting tables.",
      image: "/images/editorial/punarva-mysuru-marigold-jasmine-basket.webp",
      imageFallback: "/images/editorial/punarva-mysuru-marigold-jasmine-basket.jpg",
      imageWidth: 1200,
      imageHeight: 896,
      imageAlt:
        "Freshly collected marigold and jasmine flowers arranged in a woven bamboo basket in morning sunlight",
    },
    {
      num: "03",
      status: "Stage Three",
      title: "Sorting and Segregation",
      subtitle: "Isolating Pure Petals by Hand",
      desc: "On clean stone worktables, cotton garland threads, plastic ties, and heavy stems are separated by hand so only clean floral petals move forward.",
      image: "/images/editorial/punarva-craft-petal-sorting-stone-table.webp",
      imageFallback: "/images/editorial/punarva-craft-petal-sorting-stone-table.jpg",
      imageWidth: 1376,
      imageHeight: 768,
      imageAlt:
        "Artisan hands sorting marigold petals and jasmine buds on a stone worktable beside milled powder",
    },
    {
      num: "04",
      status: "Stage Four",
      title: "Dehydration and Processing",
      subtitle: "Gentle Drying & Fine Milling",
      desc: "Sorted petals are spread across aerated woven trays for steady solar and shade dehydration, then milled into fine recycled dried temple flower powder.",
      image: "/images/editorial/punarva-process-sun-drying-flower-petals.webp",
      imageFallback: "/images/editorial/punarva-process-sun-drying-flower-petals.jpg",
      imageWidth: 1200,
      imageHeight: 896,
      imageAlt:
        "Woven bamboo trays of marigold, rose, and jasmine petals drying in warm sunlight",
    },
    {
      num: "05",
      status: "Stage Five",
      title: "Blending and Crafting",
      subtitle: "Botanical Formulation & Forming",
      desc: "Recycled floral powder is blended in measured proportions with sandalwood, jigat, vetiver, agarwood, loban, tulsi, and clove, then formed into incense sticks and dhoop cones.",
      image: "/images/editorial/punarva-process-botanical-milling-powder.webp",
      imageFallback: "/images/editorial/punarva-process-botanical-milling-powder.jpg",
      imageWidth: 1200,
      imageHeight: 896,
      imageAlt:
        "Stone mortar and pestle surrounded by milled floral powder, aromatic wood shavings, jasmine buds, and resin",
    },
    {
      num: "06",
      status: "Stage Six",
      title: "Packaging and Renewal",
      subtitle: "Signature Archival Cartons",
      desc: "Cured sticks and cones are presented in PUNARVA's Ivory and Earth botanical cartons—completing the circle from sacred offering to quiet daily ritual.",
      image: "/images/editorial/punarva-collection-lineup-stone.webp",
      imageFallback: "/images/editorial/punarva-collection-lineup-stone.jpg",
      imageWidth: 1027,
      imageHeight: 1532,
      imageAlt:
        "Complete PUNARVA packaging lineup showing Ivory and Earth editions of Floral Incense Sticks and Sandalwood Dhoop Cones",
    },
  ],

  pages: {
    home: {
      path: "/",
      file: "index.html",
      title: "PUNARVA — Sacred Origins. Renewed Purpose. | Mysuru Botanical Fragrance House",
      description:
        "PUNARVA is an Indian botanical fragrance house in Mysuru, Karnataka, crafting luxury floral incense sticks and botanical dhoop from recovered post-ritual temple flowers.",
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
        "Follow PUNARVA's six-stage documentary process in Mysuru: Temple Offering, Floral Collection, Sorting and Segregation, Dehydration, Blending, and Renewal.",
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
        "Explore how PUNARVA practices post-ritual flower recovery, manual sorting, and honest circular stewardship in Mysuru, Karnataka.",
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
        "Connect with PUNARVA in Mysuru, Karnataka via punarvaflorals@gmail.com for product enquiries, wholesale requests, or collaborations.",
      robots: "index, follow",
      includeInSitemap: true,
      priority: "0.7",
      changefreq: "monthly",
    },
    order: {
      path: "/order",
      file: "order.html",
      title: "Allocation & Order Enquiry — PUNARVA Mysuru",
      description:
        "Review your selected PUNARVA botanical incense sticks or dhoop cones and submit an allocation enquiry to our Mysuru atelier.",
      robots: "noindex, follow",
      includeInSitemap: false,
      priority: "0.3",
      changefreq: "monthly",
    },
  },
};
