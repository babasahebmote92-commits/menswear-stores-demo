import { DEMO_BANNER_TEXT, DEFAULT_PRICE_FALLBACK } from "@/config/env";
import type { StoreConfig } from "./schema";

export const eleganceMensWearConfig: StoreConfig = {
  slug: "elegance-mens-wear",
  buildOrder: 3,
  name: "Elegance Men's Wear by Yash Kapoor",
  shortName: "Elegance",
  wordmark: {
    primary: "Elegance Men's Wear",
    sublabel: "by Yash Kapoor",
  },
  tagline: "5 Groom Looks. One Curated Wedding Package.",
  status: "demo_ready",
  demo: {
    bannerRequired: true,
    bannerText: DEMO_BANNER_TEXT,
  },
  verificationFlags: {
    branchVerified: false,
    socialHandleVerified: false,
    phoneVerified: false,
    notes: [
      "Exact address landmark and opening hours pending owner confirmation.",
      "Primary social handle pending owner confirmation.",
      "Verified WhatsApp phone pending owner confirmation (static click-to-chat disabled until confirmed).",
      "Wedding package price remains unverified / non-live until confirmed by the store.",
    ],
  },
  theme: {
    mode: "dark",
    palette: {
      canvas: "#081B15",
      canvasAlt: "#0C241C",
      surface: "#113025",
      surfaceElevated: "#163D2F",
      ink: "#F4EFE2",
      muted: "#B9C6BC",
      accent: "#D4AF5A",
      accentHover: "#E3C376",
      accentInk: "#081712",
      maroon: "#5B1822",
      cream: "#F4EFE2",
      border: "rgba(212, 175, 90, 0.24)",
      borderStrong: "rgba(212, 175, 90, 0.5)",
    },
    typography: {
      displayFont: "var(--font-cormorant)",
      bodyFont: "var(--font-inter)",
    },
  },
  media: {
    heroImageSrc: "/stores/elegance-mens-wear/hero-package.jpg",
    heroImageAlt:
      "Five-look wedding package editorial mosaic framed in gold on deep emerald showing Sherwani, Kurta Pajama Jacket Set, Haldi Kurta, Saptapadi Special, and Jodhpuri Suit",
    craftImageSrc: "/stores/elegance-mens-wear/atelier-craft.jpg",
    craftImageAlt:
      "Bespoke tailoring swatches, antique gold embroidery thread spools, measuring tape, and brass shears in deep emerald lighting",
  },
  navigation: [
    { label: "Packages", path: "/packages" },
    { label: "Collections", path: "/collections" },
    { label: "Occasions", path: "/occasions" },
    { label: "Trial", path: "/trial" },
    { label: "About", path: "/about" },
    { label: "FAQ", path: "/faq" },
    { label: "Visit", path: "/visit" },
  ],
  copy: {
    heroEyebrow: "Elegance Men's Wear by Yash Kapoor · Package-First Groom House",
    heroHeadline: "5 Groom Looks. One Wedding Package.",
    heroSubcopy:
      "Built around a coordinated five-look groom wardrobe—Sherwani, Kurta Pajama Jacket Set, Haldi Kurta, Saptapadi Special, and Jodhpuri Suit—with customisation and in-store fitting guidance. Package pricing stays unverified until confirmed directly with the store.",
    primaryCtaLabel: "Explore 5-Look Package",
    primaryCtaPath: "/packages",
    secondaryCtaLabel: "Browse Collections",
    secondaryCtaPath: "/collections",
    craftEyebrow: "Customisation & Fitting",
    craftHeadline: "Coordinated emerald, cream, and gold groom tailoring",
    craftBody:
      "Rather than piecing wedding outfits together at the last minute, Elegance Men's Wear by Yash Kapoor frames the full celebration around five harmonious looks, backed by customisation and precision fitting support. Final fabric selections, alterations, and package pricing are confirmed directly with the store.",
    aboutHeadline: "5 Groom Looks. One Wedding Package.",
    aboutSummary:
      "Elegance Men's Wear by Yash Kapoor completes the three-store v1 showcase on the shared multi-store codebase—repositioning the hero and navigation around a package-first wedding wardrobe while maintaining strict anti-fabrication locks.",
    aboutHighlights: [
      {
        title: "Package-First Curation",
        detail:
          "Coordinates Sherwani, Kurta Pajama Jacket Set, Haldi Kurta, Saptapadi Special, and Jodhpuri Suit under one concept wedding package.",
      },
      {
        title: "Customisation & Fitting",
        detail:
          "Dedicated categories and trial guidance help grooms align silhouette proportion, sleeve length, and event-wise fabric choices.",
      },
      {
        title: "Strict Price & Fact Guards",
        detail:
          "Package pricing remains null ('Price on WhatsApp') and non-live until confirmed. Exact address landmarks remain unverified pending owner sign-off.",
      },
    ],
    trialHeadline: "Coordinate your 5-look fitting session",
    trialSummary:
      "Save design codes for each ceremony look before booking your fitting once official store contact and landmark details are verified.",
    trialSteps: [
      {
        step: "01",
        title: "Review the 5-Look Structure",
        detail:
          "Start on the Packages page to confirm which wedding events match Sherwani, Kurta Pajama Jacket Set, Haldi Kurta, Saptapadi Special, and Jodhpuri Suit.",
      },
      {
        step: "02",
        title: "Confirm Package Price on WhatsApp",
        detail:
          "Copy the package or design reference code to verify current package pricing, exclusions, and timelines once official contact details go live.",
      },
      {
        step: "03",
        title: "Customisation & Final Fitting",
        detail:
          "Complete measurements, blazer or jacket additions, and comfort-fit adjustments directly with the fitting team in store.",
      },
    ],
    priceUnavailableLabel: DEFAULT_PRICE_FALLBACK,
    contactUnavailableLabel:
      "Verified WhatsApp and phone details will appear once confirmed by Elegance Men's Wear by Yash Kapoor.",
    branchPendingLabel:
      "Exact address landmark and store hours are awaiting owner verification.",
  },
  contact: {
    verifiedWhatsappPhone: null,
    verifiedPhoneDisplay: null,
    verifiedEmail: null,
    verifiedInstagramHandle: null,
    verifiedInstagramUrl: null,
  },
  branches: [],
  occasions: [
    {
      slug: "haldi-morning",
      title: "Haldi & Daytime Rituals",
      subtitle: "Look 01 · Haldi Kurta",
      description:
        "Warm cream and saffron-toned festive kurta styling built for bright daylight rituals and relaxed comfort.",
      recommendedCategorySlug: "haldi-kurta",
      imageSrc: "/stores/elegance-mens-wear/haldi-kurta.jpg",
      imageAlt: "Warm cream and gold daylight Haldi Kurta silhouette",
    },
    {
      slug: "sangeet-engagement",
      title: "Sangeet & Engagement",
      subtitle: "Look 02 · Kurta Pajama Jacket Set",
      description:
        "Layered kurta pajama ensembles paired with embroidered Nehru waistcoats for festive evening energy.",
      recommendedCategorySlug: "kurta-pajama-jacket-set",
      imageSrc: "/stores/elegance-mens-wear/kurta-jacket-set.jpg",
      imageAlt: "Cream silk kurta paired with deep maroon embroidered jacket",
    },
    {
      slug: "saptapadi-wedding",
      title: "Wedding & Saptapadi",
      subtitle: "Looks 03 & 04 · Sherwani & Saptapadi Special",
      description:
        "Statement ceremonial sherwanis and coordinated wedding drapes tailored for the main pheras and Saptapadi ritual.",
      recommendedCategorySlug: "saptapadi-special",
      imageSrc: "/stores/elegance-mens-wear/saptapadi-special.jpg",
      imageAlt: "Ceremonial groom sherwani with velvet shawl and pearl necklace",
    },
    {
      slug: "reception-tailoring",
      title: "Reception & Cocktail",
      subtitle: "Look 05 · Jodhpuri Suit & Blazers",
      description:
        "Sharp structured Jodhpuri suits and tailored evening blazers for formal wedding receptions.",
      recommendedCategorySlug: "jodhpuri",
      imageSrc: "/stores/elegance-mens-wear/jodhpuri.jpg",
      imageAlt: "Structured velvet Jodhpuri jacket with antique gold buttons",
    },
  ],
  packages: [
    {
      id: "elegance-pkg-5-looks",
      title: "5 Groom Looks Wedding Package",
      subtitle: "Concept Package · Unverified / Non-Live Pricing",
      description:
        "Flagship package-first wedding wardrobe structure uniting five core groom looks under one coordinated styling plan. Final fabric tiers, customisation inclusions, and package pricing remain unverified and non-live until confirmed by Elegance Men's Wear by Yash Kapoor.",
      price: null,
      priceVerified: false,
      status: "unverified",
      includedItems: [
        "Look 1 — Sherwani (main wedding ceremony statement)",
        "Look 2 — Kurta Pajama Jacket Set (sangeet or festive gathering)",
        "Look 3 — Haldi Kurta (daytime ritual comfort silhouette)",
        "Look 4 — Saptapadi Special (coordinated ceremonial wedding look)",
        "Look 5 — Jodhpuri Suit (reception & formal evening tailoring)",
      ],
      notes:
        "Confirm package price on WhatsApp once official contact details are verified. Pricing is strictly held non-live until owner approval.",
    },
    {
      id: "elegance-pkg-addons",
      title: "Customisation, Blazers & Fitting Add-Ons",
      subtitle: "Concept Outline · Optional Upgrades",
      description:
        "Optional tailoring services and structured evening blazers that complement the five-look groom package for receptions or post-wedding dinners.",
      price: null,
      priceVerified: false,
      status: "concept",
      includedItems: [
        "Tailored Reception Blazer option",
        "Customisation consultation (fabric, collar & drape pairing)",
        "Dedicated in-store Fitting session",
      ],
      notes: "Confirm add-on availability and pricing directly with the store.",
    },
  ],
  faqs: [
    {
      id: "el-faq-5looks",
      question: "What is included in the 5 Groom Looks Wedding Package concept?",
      answer:
        "The concept structure covers five wedding celebration looks: Sherwani, Kurta Pajama Jacket Set, Haldi Kurta, Saptapadi Special, and Jodhpuri Suit. Exact garment selections and customisation terms must be confirmed by the store.",
    },
    {
      id: "el-faq-price",
      question: "Why does the wedding package show 'Price on WhatsApp'?",
      answer:
        "Package pricing is currently unverified and kept non-live (null) in v1. Please confirm package price on WhatsApp directly with Elegance Men's Wear by Yash Kapoor once official contact details are published.",
    },
    {
      id: "el-faq-customisation",
      question: "Are customisation and fitting available?",
      answer:
        "Customisation and Fitting are represented as dedicated categories in the lookbook structure. Exact alteration timelines, measurement sessions, and availability are confirmed directly in store.",
    },
    {
      id: "el-faq-address",
      question: "Where is the store located?",
      answer:
        "The exact address landmark, opening hours, and official phone number are pending owner verification and are intentionally omitted here until confirmed.",
    },
    {
      id: "el-faq-checkout",
      question: "Can I pay or book online through this demo?",
      answer:
        "No. v1 is strictly static with no payments, cart, login, or WhatsApp Business API. Use 'Copy product reference' or 'Copy store reference' to share codes once verified contact info is live.",
    },
  ],
  seo: {
    title: "Elegance Men's Wear by Yash Kapoor — 5 Groom Looks. One Wedding Package.",
    description:
      "Package-first emerald, cream, and gold menswear concept showcase for Elegance Men's Wear by Yash Kapoor.",
  },
};
