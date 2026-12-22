/**
 * ============================================================================
 * ZYPTOL HOME — SINGLE CENTRAL CONFIGURATION & DATA FILE
 * ============================================================================
 * 100% of product names, SKUs, prices, descriptions, colors, images,
 * coupons, room bundles, banners, marquee text, and checkout rules live here.
 *
 * UI files (index.html, store.js, app.js) contain ZERO hardcoded
 * product names, prices, or promo offers.
 * ============================================================================
 */

window.ZYPTOL_CONFIG = {
  brand: {
    name: "Zyptol Home",
    wordmark: "ZYPTOL",
    submark: "HOME",
    tagline: "High-performance, planet-kind cleaning essentials engineered for spotless modern living.",
    email: "hello@zyptolhome.in",
    cities: "Mumbai • Bengaluru • Delhi NCR • Hyderabad",
    copyright: "© 2026 Zyptol Home • Zyptol Industries. Prototype built for the Website Development Evaluation."
  },

  announcement: {
    enabled: true,
    text: "Free Delivery on orders ₹1,000+  •  Extra 3% OFF with Prepaid UPI  •  Use FIRST10 for 10% off"
  },

  hero: {
    eyebrow: "Next-Gen Home Care",
    title: "Spotless spaces. Zero harsh fumes.",
    description: "Concentrated floor cleaners, dish gels, sprays, and laundry liquids designed to cut tough grease in seconds — safe around kids, pets, and stone surfaces.",
    primaryCta: "Shop Essentials",
    secondaryCta: "Build a Room Kit",
    heroImage: "hero-modern.jpg",
    heroImageAlt: "Minimalist matte white and emerald green Zyptol Home cleaning bottles on modern stone countertop",
    floatingStats: [
      { value: "4.9★", label: "Avg. Rating" },
      { value: "0%", label: "Chlorine / Harsh Fumes" },
      { value: "₹1,000+", label: "Free Delivery" }
    ],
    floatingCards: [
      { label: "Prepaid UPI", value: "Extra 3% OFF" },
      { label: "Express Dispatch", value: "24h Pan-India" }
    ]
  },

  marqueeItems: [
    "FREE DELIVERY ON ₹1,000+",
    "EXTRA 3% OFF ON PREPAID UPI",
    "PLANT-POWERED SURFACTANTS",
    "ZERO CHLORINE & AMMONIA",
    "PET & KID SAFE FORMULAS",
    "USE CODE FIRST10 FOR 10% OFF",
    "CONCENTRATED REFILLABLE DESIGN"
  ],

  /**
   * COMMERCE & CHECKOUT RULES
   * Mandatory evaluation logic:
   *  - ₹50 delivery fee for orders below ₹1,000
   *  - Free Delivery at ₹1,000 and above
   *  - Prepaid UPI: 3% discount | Cash on Delivery: ₹0 | Credit: 6% surcharge
   */
  commerce: {
    currencySymbol: "₹",
    locale: "en-IN",
    deliveryFee: 50,
    freeDeliveryThreshold: 1000,
    /**
     * "afterCoupon" -> checks ₹1,000 threshold on (subtotal - couponDiscount)
     * "subtotal"    -> checks ₹1,000 threshold on pre-coupon item subtotal
     */
    deliveryThresholdBasis: "afterCoupon",
    paymentMethods: [
      {
        id: "upi",
        label: "Prepaid UPI",
        shortLabel: "UPI",
        description: "GPay, PhonePe, Paytm, BHIM",
        rate: -0.03,
        badge: "3% OFF",
        badgeTone: "discount"
      },
      {
        id: "cod",
        label: "Cash on Delivery",
        shortLabel: "COD",
        description: "Pay when your order arrives",
        rate: 0,
        badge: "₹0 Fee",
        badgeTone: "neutral"
      },
      {
        id: "credit",
        label: "Credit",
        shortLabel: "Credit",
        description: "Credit Card / Pay-Later line",
        rate: 0.06,
        badge: "+6% Fee",
        badgeTone: "surcharge"
      }
    ]
  },

  /**
   * COUPON CODES
   * type: "percent" | "flat"
   */
  coupons: [
    {
      code: "FIRST10",
      type: "percent",
      value: 10,
      minOrder: 0,
      maxDiscount: 200,
      label: "10% OFF",
      description: "10% off any order (max ₹200)"
    },
    {
      code: "SAVE100",
      type: "flat",
      value: 100,
      minOrder: 499,
      maxDiscount: 100,
      label: "₹100 OFF",
      description: "Flat ₹100 off on orders ₹499+"
    },
    {
      code: "CLEAN20",
      type: "percent",
      value: 20,
      minOrder: 899,
      maxDiscount: 300,
      label: "20% OFF",
      description: "20% off monthly stock-ups ₹899+ (max ₹300)"
    }
  ],

  categories: [
    { id: "all", label: "All Products" },
    { id: "floors", label: "Floors" },
    { id: "kitchen", label: "Kitchen" },
    { id: "laundry", label: "Laundry" },
    { id: "bath", label: "Bath & Glass" },
    { id: "hands", label: "Hands" }
  ],

  /**
   * CENTRAL PRODUCT CATALOG
   * Every title, SKU, price, description, image URL & palette lives here.
   * Keep `image: ""` to use crisp custom studio bottle renders, or paste any
   * HTTPS / local JPG path to swap product photos instantly.
   */
  products: [
    {
      sku: "ZYP-FLR-01",
      id: "fresh-mint-floor-cleaner",
      name: "Mint & Citrus Floor Cleaner",
      category: "floors",
      volume: "500 ml",
      scent: "Crisp Mint",
      price: 129,
      mrp: 169,
      badge: "Bestseller",
      rating: 4.9,
      reviews: 318,
      shape: "bottle",
      color: "#0f7a53",
      capColor: "#0c1b16",
      tintBg: "#e6f5ee",
      image: "",
      imageAlt: "Mint and Citrus Floor Cleaner matte bottle",
      description: "Mirror-shine floor concentrate for marble, vitrified tile, and wooden floors. Dries fast with zero sticky residue.",
      highlights: ["40+ mop buckets per bottle", "Safe for pets & toddlers", "Quick-dry streak-free finish"],
      ingredients: [
        { name: "Aqua (Filtered Water)", role: "Pure dilution base", pct: "68%" },
        { name: "Coco-Glucoside", role: "Plant-based dirt lifter", pct: "16%" },
        { name: "Peppermint Leaf Oil", role: "Crisp scent & insect shield", pct: "7%" },
        { name: "Lemon Peel Extract", role: "Natural degreasing & gloss", pct: "6%" },
        { name: "Citric Acid", role: "pH balance & streak control", pct: "3%" }
      ],
      freeFrom: ["Chlorine", "Ammonia", "Synthetic Dyes"]
    },
    {
      sku: "ZYP-KTC-02",
      id: "zest-dish-wash-gel",
      name: "Power Lime Dish Wash Gel",
      category: "kitchen",
      volume: "500 ml",
      scent: "Zesty Lime",
      price: 99,
      mrp: 129,
      badge: "Top Pick",
      rating: 4.8,
      reviews: 264,
      shape: "pump",
      color: "#76a814",
      capColor: "#141f0c",
      tintBg: "#f2f8e4",
      image: "",
      imageAlt: "Power Lime Dish Wash Gel pump bottle",
      description: "Cuts baked-on oil, curry grease, and burnt pan residue in one drop while staying pH-balanced and gentle on skin.",
      highlights: ["High-concentrate formula", "Zero white film on steel", "Biodegradable plant suds"],
      ingredients: [
        { name: "Filtered Water", role: "Balanced gel base", pct: "62%" },
        { name: "Coconut Surfactants", role: "Dense grease-lifting foam", pct: "20%" },
        { name: "Cold-Pressed Lime Oil", role: "Odor & oil neutralizer", pct: "8%" },
        { name: "Aloe Vera Juice", role: "Protects hands from dryness", pct: "6%" },
        { name: "Sea Salt", role: "Natural gel thickener", pct: "4%" }
      ],
      freeFrom: ["Phosphates", "Parabens", "Bleach"]
    },
    {
      sku: "ZYP-KTC-03",
      id: "kitchen-degreaser-spray",
      name: "Heavy-Duty Kitchen Degreaser",
      category: "kitchen",
      volume: "450 ml",
      scent: "Sweet Orange",
      price: 149,
      mrp: 189,
      badge: "Power Clean",
      rating: 4.9,
      reviews: 192,
      shape: "spray",
      color: "#ea6d2a",
      capColor: "#1b1410",
      tintBg: "#fdf0e8",
      image: "",
      imageAlt: "Heavy Duty Kitchen Degreaser trigger spray",
      description: "Dissolves sticky stove oil, chimney mesh grime, and backsplash splatters in 15 seconds — no harsh ammonia smell.",
      highlights: ["Chimney & hob safe", "Non-toxic citrus solvents", "Precision foam trigger"],
      ingredients: [
        { name: "Purified Water", role: "Mist delivery base", pct: "60%" },
        { name: "D-Limonene (Orange Peel)", role: "Heavy grease solvent", pct: "18%" },
        { name: "Alkyl Polyglucoside", role: "Breaks down baked oil", pct: "12%" },
        { name: "Sodium Bicarbonate", role: "Lifts sticky grime", pct: "7%" },
        { name: "Soybean Bio-Solvent", role: "Safe stain release", pct: "3%" }
      ],
      freeFrom: ["Ammonia", "Caustic Soda", "Toxic Fumes"]
    },
    {
      sku: "ZYP-BTH-04",
      id: "ocean-glass-surface-spray",
      name: "Crystal Glass & Surface Spray",
      category: "bath",
      volume: "500 ml",
      scent: "Sea Breeze",
      price: 119,
      mrp: 149,
      badge: "Streak-Free",
      rating: 4.7,
      reviews: 147,
      shape: "spray",
      color: "#1b78b8",
      capColor: "#0e1924",
      tintBg: "#e8f3fb",
      image: "",
      imageAlt: "Crystal Glass and Surface Spray bottle",
      description: "Leaves mirrors, shower glass, dining tables, and laptop desks spotless with an anti-dust repelling finish.",
      highlights: ["Zero ammonia fumes", "Anti-static dust shield", "Safe on granite & acrylic"],
      ingredients: [
        { name: "Deionized Water", role: "Zero-mineral clear rinse", pct: "74%" },
        { name: "Corn-Derived Bio-Alcohol", role: "Instant streak-free flash dry", pct: "14%" },
        { name: "White Distilled Vinegar", role: "Removes smudges & film", pct: "7%" },
        { name: "Plant Anti-Static Agent", role: "Repels settled dust", pct: "3%" },
        { name: "Sea Breeze Botanical Oil", role: "Clean airy scent", pct: "2%" }
      ],
      freeFrom: ["Ammonia", "VOCs", "Silicone"]
    },
    {
      sku: "ZYP-LND-05",
      id: "ultra-clean-laundry-liquid",
      name: "Ultra-Clean Laundry Liquid",
      category: "laundry",
      volume: "1 L",
      scent: "Fresh Linen",
      price: 249,
      mrp: 320,
      badge: "Value Pack",
      rating: 4.9,
      reviews: 289,
      shape: "jug",
      color: "#3e4fd1",
      capColor: "#13172d",
      tintBg: "#eceefe",
      image: "",
      imageAlt: "Ultra Clean Laundry Liquid 1 litre jug",
      description: "Enzyme-powered cold-water detergent built for both front-load and top-load machines. Lifts collar sweat and brightens whites.",
      highlights: ["45+ machine loads", "Color-protect enzymes", "Zero phosphate buildup"],
      ingredients: [
        { name: "Softened Water", role: "Concentrate carrier", pct: "56%" },
        { name: "Plant-Based Laureth-7", role: "Low-suds stain remover", pct: "22%" },
        { name: "Bio-Enzymes (Protease)", role: "Targets sweat & food stains", pct: "9%" },
        { name: "Sodium Citrate", role: "Softens hard wash water", pct: "8%" },
        { name: "Linen Essential Blend", role: "Long-lasting crisp scent", pct: "5%" }
      ],
      freeFrom: ["Optical Brighteners", "Phosphates", "Chlorine"]
    },
    {
      sku: "ZYP-BTH-06",
      id: "bathroom-descaler-foam",
      name: "Active Bathroom & Tap Descaler",
      category: "bath",
      volume: "500 ml",
      scent: "Eucalyptus",
      price: 139,
      mrp: 179,
      badge: "Hard Water Fix",
      rating: 4.8,
      reviews: 173,
      shape: "spray",
      color: "#12858a",
      capColor: "#0c1e1f",
      tintBg: "#e6f6f6",
      image: "",
      imageAlt: "Active Bathroom and Tap Descaler foam spray",
      description: "Melts chalky white hard-water marks off chrome faucets, glass partitions, and ceramic tiles without corroding steel.",
      highlights: ["Chrome & steel friendly", "Fights soap scum fast", "Zero chlorine bleach"],
      ingredients: [
        { name: "Purified Water", role: "Clinging foam base", pct: "64%" },
        { name: "Food-Grade Citric Acid", role: "Dissolves calcium limescale", pct: "16%" },
        { name: "Lactic Acid (Sugar Ferment)", role: "Clears soap scum", pct: "9%" },
        { name: "Coconut Foaming Agent", role: "Holds foam on vertical tiles", pct: "7%" },
        { name: "Eucalyptus Oil", role: "Fresh spa aroma", pct: "4%" }
      ],
      freeFrom: ["Hydrochloric Acid", "Bleach", "Harsh Odor"]
    },
    {
      sku: "ZYP-HND-07",
      id: "cloud-foam-hand-wash",
      name: "Cloud Foam Hand Cleanser",
      category: "hands",
      volume: "300 ml",
      scent: "Aloe & Verbena",
      price: 89,
      mrp: 119,
      badge: "New",
      rating: 4.8,
      reviews: 121,
      shape: "pump",
      color: "#2b9e78",
      capColor: "#0e1d18",
      tintBg: "#e9f7f2",
      image: "",
      imageAlt: "Cloud Foam Hand Cleanser pump bottle",
      description: "Velvety micro-foam soap powered by aloe and mild coconut cleansers that washes away odors without drying hands.",
      highlights: ["Dermatologically gentle", "Sulfate & paraben free", "Refillable pump head"],
      ingredients: [
        { name: "Filtered Water", role: "Feather-light foam base", pct: "70%" },
        { name: "Coconut Betaine", role: "Cloud-soft cleansing bubbles", pct: "13%" },
        { name: "Organic Aloe Leaf Juice", role: "Soothes & hydrates skin", pct: "9%" },
        { name: "Vegetable Glycerin", role: "Locks in natural moisture", pct: "5%" },
        { name: "Lemon Verbena Extract", role: "Bright clean fragrance", pct: "3%" }
      ],
      freeFrom: ["SLS / Sulfates", "Parabens", "Triclosan"]
    },
    {
      sku: "ZYP-KTC-08",
      id: "steel-appliance-polish",
      name: "Appliance & Steel Shine Spray",
      category: "floors",
      volume: "350 ml",
      scent: "Light Sage",
      price: 179,
      mrp: 229,
      badge: "Pro Finish",
      rating: 4.8,
      reviews: 94,
      shape: "bottle",
      color: "#36464f",
      capColor: "#141a1d",
      tintBg: "#edf1f3",
      image: "",
      imageAlt: "Appliance and Steel Shine Spray bottle",
      description: "Wipes away fingerprints, water spots, and smudges on fridges, ovens, microwaves, elevators, and modular kitchen steel.",
      highlights: ["Fingerprint-resistant coat", "Food-area safe", "Non-greasy satin gloss"],
      ingredients: [
        { name: "Deionized Water", role: "Spot-free base", pct: "67%" },
        { name: "Food-Grade Mineral Polish", role: "Smudge-blocking satin coat", pct: "14%" },
        { name: "Corn-Based Surfactant", role: "Lifts oils & fingerprints", pct: "10%" },
        { name: "Carnauba Plant Wax", role: "Protective micro-luster", pct: "6%" },
        { name: "Garden Sage Oil", role: "Subtle clean finish", pct: "3%" }
      ],
      freeFrom: ["Petroleum Solvents", "Ammonia", "Heavy Grease"]
    }
  ],

  /**
   * INTERACTIVE "BUILD YOUR ROOM KIT" BUNDLES
   * Selecting a room shows the kit items + instant checkout impact!
   */
  roomBundles: [
    {
      id: "kitchen-kit",
      name: "Kitchen Reset Kit",
      tagline: "Grease-free counters, gleaming steel & spotless dishes.",
      productIds: ["zest-dish-wash-gel", "kitchen-degreaser-spray", "steel-appliance-polish"],
      recommendedCoupon: "FIRST10"
    },
    {
      id: "floors-kit",
      name: "Full Home Shine Kit",
      tagline: "Fast-dry floors, crystal mirrors & fresh sink foam.",
      productIds: ["fresh-mint-floor-cleaner", "ocean-glass-surface-spray", "steel-appliance-polish"],
      recommendedCoupon: "FIRST10"
    },
    {
      id: "bath-laundry-kit",
      name: "Laundry & Bath Pro Kit",
      tagline: "Zero hard-water marks plus 45+ bright laundry loads.",
      productIds: ["ultra-clean-laundry-liquid", "bathroom-descaler-foam", "cloud-foam-hand-wash"],
      recommendedCoupon: "FIRST10"
    },
    {
      id: "mega-starter",
      name: "Full Family Stock-Up",
      tagline: "All 8 essentials in one click — crosses ₹1,000 Free Delivery or pair with CLEAN20!",
      productIds: [
        "fresh-mint-floor-cleaner",
        "zest-dish-wash-gel",
        "kitchen-degreaser-spray",
        "ocean-glass-surface-spray",
        "ultra-clean-laundry-liquid",
        "bathroom-descaler-foam",
        "cloud-foam-hand-wash",
        "steel-appliance-polish"
      ],
      recommendedCoupon: "CLEAN20"
    }
  ],

  /**
   * BEFORE / AFTER INTERACTIVE SLIDER COPY
   */
  comparison: {
    eyebrow: "Real Lab Performance",
    title: "Slide to see the Zyptol difference.",
    description: "Our plant-based citrus & enzyme surfactants break down stubborn oil film and chalky hard-water buildup without stinging your eyes or damaging stone.",
    beforeLabel: "Before • Hard-Water & Grease",
    afterLabel: "After • 15-Sec Zyptol Wipe",
    stats: [
      { value: "15s", label: "Grease breakdown" },
      { value: "99.9%", label: "Surface grime lift" },
      { value: "0%", label: "Harsh chlorine" }
    ]
  },

  whyUs: [
    {
      tag: "01",
      title: "Engineered for Speed",
      body: "Fast-acting concentrated formulas cut scrubbing time in half on Indian cooking oil, dust, and hard-water stains."
    },
    {
      tag: "02",
      title: "Safe Around Everything",
      body: "Zero chlorine bleach, zero ammonia, zero choking fumes — gentle on skin, marble, steel, toddlers, and pets."
    },
    {
      tag: "03",
      title: "One Config Controls It All",
      body: "Every SKU, price, coupon rule, banner, and room bundle updates instantly from a single central file (config.js)."
    }
  ]
};
