export const PRODUCTS = [
  {
    id: "oreve-01",
    name: "OREVÉ NO. 01",
    subtitle: "Amber & Woods",
    type: "Eau de Parfum",
    volume: "100ml / 3.4 FL. OZ.",
    price: 3490,
    formattedPrice: "৳3,490",
    image: "/images/oreve-01.jpg",
    badge: "Signature Icon",
    rating: 4.9,
    reviewsCount: 128,
    tagline: "The Art of Your Presence",
    description:
      "A refined blend of warm woods, soft amber and delicate floral notes. Crafted to leave a quiet yet unforgettable impression that lingers like a fond memory.",
    pyramid: {
      top: ["Calabrian Bergamot", "Sparkling Mandarin", "Pink Pepper"],
      heart: ["French Rose de Mai", "Night-Blooming Jasmine", "Florentine Iris"],
      base: ["Golden Amber", "Mysore Sandalwood", "Madagascar Vanilla", "Subtle White Musk"]
    },
    specs: {
      longevity: "16 - 18 Hours",
      sillage: "Intimate to Moderate",
      character: "Warm, Enveloping, Magnetic",
      season: "All-Season Signature"
    },
    inStock: true
  },
  {
    id: "oreve-02",
    name: "OREVÉ NO. 02",
    subtitle: "Floral Muse",
    type: "Eau de Parfum",
    volume: "100ml / 3.4 FL. OZ.",
    price: 3290,
    formattedPrice: "৳3,290",
    image: "/images/oreve-02.jpg",
    badge: "Best Seller",
    rating: 4.85,
    reviewsCount: 94,
    tagline: "Grace in Every Breath",
    description:
      "An ethereal dance of morning dew, crushed white petals, and luminous citrus wrapped in crystalline silk. A modern tribute to timeless femininity and poise.",
    pyramid: {
      top: ["Neroli Blossom", "White Peach", "Crushed Violet Leaves"],
      heart: ["Magnolia Grandiflora", "Grasse Tuberose", "White Peony"],
      base: ["Virginian Cedar", "Solar Cashmeran", "Liquid Amber"]
    },
    specs: {
      longevity: "14 - 16 Hours",
      sillage: "Luminous & Radiant",
      character: "Airy, Luminous, Sophisticated",
      season: "Spring & Summer Day into Night"
    },
    inStock: true
  },
  {
    id: "oreve-03",
    name: "OREVÉ NO. 03",
    subtitle: "Midnight Oud",
    type: "Eau de Parfum",
    volume: "100ml / 3.4 FL. OZ.",
    price: 3790,
    formattedPrice: "৳3,790",
    image: "/images/oreve-03.jpg",
    badge: "Private Reserve",
    rating: 4.95,
    reviewsCount: 167,
    tagline: "Shadows Cast in Gold",
    description:
      "An enigmatic alchemy of smoked Cambodian oud, dark patchouli, rich saffron, and charred leather softened by spiced dates. Bold, unapologetic grandeur.",
    pyramid: {
      top: ["Persian Saffron", "Cardamom Seed", "Bitter Orange Peel"],
      heart: ["Dark Damask Rose", "Smoked Guaiacwood", "Incense Tears"],
      base: ["Cambodian Agarwood (Oud)", "Black Leather", "Patchouli Coeur", "Labdanum"]
    },
    specs: {
      longevity: "20+ Hours",
      sillage: "Commanding & Captivating",
      character: "Deep, Resinous, Aristocratic",
      season: "Autumn, Winter & Evening Soirées"
    },
    inStock: true
  }
];

export const FRAGRANCE_NOTES = {
  top: {
    category: "TOP NOTES",
    subtitle: "The Opening Impression (0 - 30 minutes)",
    description: "The crisp, luminous awakening that meets the senses first with an effervescent burst of Mediterranean sun.",
    notes: [
      { name: "Bergamot", origin: "Calabria, Italy", vibe: "Citrus, crisp, noble zest", icon: "🍋" },
      { name: "Mandarin", origin: "Sicily", vibe: "Juicy, sparkling sweetness", icon: "🍊" },
      { name: "Pink Pepper", origin: "Madagascar", vibe: "Rosy spice, modern vibrancy", icon: "✨" }
    ]
  },
  heart: {
    category: "HEART NOTES",
    subtitle: "The Soul & Body (30 min - 4 hours)",
    description: "The velvety emotional core where hand-harvested floral essences unfurl into an intimate, seductive bouquet.",
    notes: [
      { name: "Rose de Mai", origin: "Grasse, France", vibe: "Velvety, romantic, timeless", icon: "🌹" },
      { name: "Jasmine", origin: "Egypt", vibe: "Heady, intoxicating white floral", icon: "🌸" },
      { name: "Iris", origin: "Florence, Italy", vibe: "Powdery elegance, aristocratic touch", icon: "🌿" }
    ]
  },
  base: {
    category: "BASE NOTES",
    subtitle: "The Unforgettable Sillage (4 - 18+ hours)",
    description: "The enduring foundation that melts into your personal skin chemistry, leaving an indelible magnetic aura.",
    notes: [
      { name: "Golden Amber", origin: "Mediterranean", vibe: "Warm resin, golden glow", icon: "🏺" },
      { name: "Sandalwood", origin: "Mysore, India", vibe: "Creamy sacred woods", icon: "🪵" },
      { name: "Vanilla", origin: "Bourbon, Madagascar", vibe: "Rich, sensual orchid nectar", icon: "✨" }
    ]
  }
};

export const BRAND_VALUES = [
  {
    number: "01",
    title: "Long-Lasting Fragrance",
    subtitle: "18-Hour True Sillage",
    description: "Formulated at an exceptional 24% Extrait-grade concentration, engineered to evolve harmoniously from dawn to night without fading into silence.",
    detail: "Molecular fixative balance ensuring true-to-skin endurance."
  },
  {
    number: "02",
    title: "Premium Ingredients",
    subtitle: "Ethically Sourced Essences",
    description: "Hand-picked Grasse roses, certified cold-pressed Calabrian citrus, and sustainably aged rare woods harvested at peak nocturnal potency.",
    detail: "100% IFRA certified pure extracts, vegan & phthalate-free."
  },
  {
    number: "03",
    title: "Elegant Packaging",
    subtitle: "Architectural Craftsmanship",
    description: "Ultra-heavyweight crystal glass forged with artisanal Italian techniques, crowned with an organic hand-polished stone cap.",
    detail: "Tactile unboxing experience nestled in warm velvet casing."
  },
  {
    number: "04",
    title: "Crafted with Intention",
    subtitle: "Six-Month Slow Maceration",
    description: "Every flacon rests in temperature-controlled dark vaults for 180 days to allow deep molecular melding of resins and botanical absolutes.",
    detail: "Numbered batch releases ensuring uncompromised purity."
  }
];

export const TESTIMONIALS = [
  {
    quote: "OREVÉ NO. 01 is sheer understated perfection. The amber and sandalwood dry-down is mesmerizing — someone stopped me twice in a single afternoon just to ask what I was wearing.",
    author: "Elena Rostova",
    title: "Art Curator & Collector",
    location: "Geneva",
    rating: 5,
    verified: true,
    scent: "OREVÉ NO. 01 — Amber & Woods"
  },
  {
    quote: "In a world of loud, synthetic perfumes, OREVÉ is a masterclass in quiet luxury. It doesn’t scream for attention; it creates an unmistakable gravitational pull in any room.",
    author: "Julian Vance",
    title: "Creative Director",
    location: "London / Paris",
    rating: 5,
    verified: true,
    scent: "OREVÉ NO. 03 — Midnight Oud"
  },
  {
    quote: "The packaging is an architectural sculpture on my vanity, and Floral Muse feels like walking through a private sunlit glasshouse at dawn. It is now my permanent signature.",
    author: "Sophia Chen",
    title: "Architectural Designer",
    location: "Milan",
    rating: 5,
    verified: true,
    scent: "OREVÉ NO. 02 — Floral Muse"
  }
];
