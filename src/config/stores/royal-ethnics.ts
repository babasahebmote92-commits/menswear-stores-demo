import { DEMO_BANNER_TEXT, DEFAULT_PRICE_FALLBACK } from "@/config/env";
import type { StoreConfig } from "./schema";

export const royalEthnicsConfig: StoreConfig = {
  slug: "royal-ethnics",
  buildOrder: 2,
  name: "Royal Ethnics",
  shortName: "RE",
  tagline: "Heritage Groom Couture in Ivory, Deep Maroon & Gold Foil",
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
      "Primary branch address and confirmed operating hours pending owner verification.",
      "Primary social handle pending owner verification.",
      "Primary WhatsApp number pending owner confirmation (static click-to-chat disabled until verified).",
      "Unverified schedule claims omitted from v1.",
    ],
  },
  theme: {
    mode: "light",
    palette: {
      canvas: "#FAF5EB",
      canvasAlt: "#F2E9DA",
      surface: "#FFFFFF",
      surfaceElevated: "#F7F0E3",
      ink: "#231014",
      muted: "#644A4D",
      accent: "#9E782F",
      accentHover: "#826120",
      accentInk: "#FBF7F0",
      maroon: "#520F1D",
      cream: "#FAF5EB",
      border: "rgba(82, 15, 29, 0.14)",
      borderStrong: "rgba(158, 120, 47, 0.48)",
    },
    typography: {
      displayFont: "var(--font-cormorant)",
      bodyFont: "var(--font-inter)",
    },
  },
  media: {
    heroImageSrc: "/stores/royal-ethnics/hero-ivory.jpg",
    heroImageAlt:
      "Groom wearing an ivory raw silk sherwani with gold foil embroidery, pearl kantha mala, and deep maroon velvet shawl in a sunlit marble palace archway",
    craftImageSrc: "/stores/royal-ethnics/atelier-craft.jpg",
    craftImageAlt:
      "Editorial triptych showcasing ivory zardozi embroidery, deep maroon velvet shawl detailing, and botanical block-printed silk",
  },
  navigation: [
    { label: "Collections", path: "/collections" },
    { label: "Occasions", path: "/occasions" },
    { label: "Packages", path: "/packages" },
    { label: "Trial", path: "/trial" },
    { label: "About", path: "/about" },
    { label: "FAQ", path: "/faq" },
    { label: "Visit", path: "/visit" },
  ],
  copy: {
    heroEyebrow: "Royal Ethnics · Groom Couture House",
    heroHeadline: "Designed for the Groom. Crafted for the Occasion.",
    heroSubcopy:
      "Sunlit ivory silhouettes, deep maroon velvet layers, and refined gold foil handwork across sherwanis, open Jodhpuris, Indo-western tailoring, kurtas, and groom accessories.",
    primaryCtaLabel: "Explore Collections",
    secondaryCtaLabel: "Plan Your Trial",
    craftEyebrow: "Editorial Craft & Textiles",
    craftHeadline: "Ivory silk, deep maroon depth, and gold foil restraint",
    craftBody:
      "Every Royal Ethnics look is conceived as a quiet statement—pairing warm handwoven ivory textures with disciplined gold foil embroidery and deep ceremonial maroon accents. Final garment availability, bespoke alterations, and confirmed pricing are shared directly by the store.",
    aboutHeadline: "Designed for the Groom. Crafted for the Occasion.",
    aboutSummary:
      "Royal Ethnics is presented as Milestone 3 on the shared multi-store template—demonstrating how an airy ivory, deep maroon, and gold foil aesthetic elevates groom couture without duplicating layout code.",
    aboutHighlights: [
      {
        title: "Eight Complete Categories",
        detail:
          "Structured across Sherwani, Open Jodhpuri, Jodhpuri, Indo-Western, Kurta Sets, Bandhgala, Premium Print Kurtas, and Accessories.",
      },
      {
        title: "Editorial Light Aesthetic",
        detail:
          "Warm parchment ivory canvas framed by deep burgundy typography and brushed gold foil hairlines for a distinct gallery presence.",
      },
      {
        title: "Strict Anti-Fabrication Policy",
        detail:
          "All unconfirmed prices remain null ('Price on WhatsApp'), with zero invented stock counts, ratings, offers, or unverified schedule claims.",
      },
    ],
    trialHeadline: "Curate your groom wardrobe in person",
    trialSummary:
      "Shortlist design codes from all eight categories so your fitting appointment focuses on silhouette proportion, drape layering, and finishing accessories.",
    trialSteps: [
      {
        step: "01",
        title: "Select Your Design Codes",
        detail:
          "Explore Sherwani, Open Jodhpuri, Indo-Western, Kurta Sets, and Accessories, copying each preferred reference code.",
      },
      {
        step: "02",
        title: "Confirm Pricing & Availability",
        detail:
          "Check current availability, tailoring lead times, and confirmed pricing once the store verifies its official primary contact number.",
      },
      {
        step: "03",
        title: "Groom Styling & Accessories",
        detail:
          "Pair stoles, pearl kantha malas, safa pins, and footwear in store to complete each wedding celebration look.",
      },
    ],
    priceUnavailableLabel: DEFAULT_PRICE_FALLBACK,
    contactUnavailableLabel:
      "Verified primary contact details will appear once confirmed by Royal Ethnics.",
    branchPendingLabel:
      "Primary branch address and confirmed operating hours are awaiting owner verification.",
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
      slug: "royal-wedding-day",
      title: "Wedding Day & Pheras",
      subtitle: "Heirloom Ivory Sherwanis",
      description:
        "Warm ivory raw silk sherwanis elevated by fine gold foil embroidery, deep maroon velvet shawls, and pearl accessories.",
      recommendedCategorySlug: "sherwani",
      imageSrc: "/stores/royal-ethnics/sherwani-ivory.jpg",
      imageAlt: "Heirloom ivory raw silk groom sherwani with gold foil embroidery",
    },
    {
      slug: "reception-royal",
      title: "Reception & Formal Evening",
      subtitle: "Closed Jodhpuris & Bandhgalas",
      description:
        "Structured deep maroon and ivory tailoring anchored by brushed gold buttons for poised evening formality.",
      recommendedCategorySlug: "jodhpuri",
      imageSrc: "/stores/royal-ethnics/jodhpuri-maroon.jpg",
      imageAlt: "Deep royal maroon Jodhpuri suit with brushed gold buttons",
    },
    {
      slug: "sangeet-cocktail",
      title: "Sangeet & Cocktail Night",
      subtitle: "Open Jodhpuri & Indo-Western",
      description:
        "Architectural open Jodhpuris and asymmetric champagne achkans crafted for fluid movement and layered styling.",
      recommendedCategorySlug: "indo-western",
      imageSrc: "/stores/royal-ethnics/indo-western.jpg",
      imageAlt: "Champagne ivory asymmetric Indo-western achkan",
    },
    {
      slug: "haldi-mehendi-festive",
      title: "Mehendi, Pooja & Festive",
      subtitle: "Kurta Sets & Print Kurtas",
      description:
        "Breathable ivory raw silk kurta sets and heritage botanical block-print kurtas finished with subtle maroon drapes.",
      recommendedCategorySlug: "premium-print-kurtas",
      imageSrc: "/stores/royal-ethnics/print-kurtas.jpg",
      imageAlt: "Ivory silk kurta featuring maroon and gold botanical block print",
    },
  ],
  packages: [
    {
      id: "re-pkg-groom-trousseau",
      title: "The Groom Trousseau Edit",
      subtitle: "Concept Outline · Pending Store Confirmation",
      description:
        "An illustrative multi-event wardrobe pairing combining primary ceremonial wear, evening tailoring, daytime kurtas, and coordinated finishing accessories.",
      price: null,
      priceVerified: false,
      status: "concept",
      includedItems: [
        "Ceremonial Ivory Sherwani look",
        "Reception Jodhpuri or Bandhgala tailoring",
        "Sangeet Open Jodhpuri or Indo-Western layer",
        "Festive Kurta Set & Premium Print Kurta",
        "Coordinated stole, mala, or safa accessories",
      ],
      notes:
        "Exact garment inclusions, alteration terms, and final pricing to be confirmed directly by Royal Ethnics.",
    },
    {
      id: "re-pkg-family-edit",
      title: "Royal Family Coordination",
      subtitle: "Concept Outline · Pending Store Confirmation",
      description:
        "Harmonized ivory, champagne, and deep maroon palette pairings for fathers, brothers, and close groomsmen.",
      price: null,
      priceVerified: false,
      status: "concept",
      includedItems: [
        "Coordinated Open Jodhpuri or Bandhgala looks",
        "Matching Kurta Sets & Print Kurtas",
        "Pocket square and stole color coordination",
      ],
      notes: "Group availability and pricing to be confirmed by Royal Ethnics.",
    },
  ],
  faqs: [
    {
      id: "re-faq-price",
      question: "Why do all Royal Ethnics items show 'Price on WhatsApp'?",
      answer:
        "This v1 storefront is a concept demo. All prices stay null until confirmed directly by Royal Ethnics so no unverified figures are shown.",
    },
    {
      id: "re-faq-categories",
      question: "Which menswear categories are available to browse?",
      answer:
        "You can explore all eight core edits: Sherwani, Open Jodhpuri, Jodhpuri, Indo-Western, Kurta Sets, Bandhgala, Premium Print Kurtas, and Accessories.",
    },
    {
      id: "re-faq-contact",
      question: "Why is no phone number or store address shown yet?",
      answer:
        "Only owner-verified primary contact details, branch address, and confirmed operating hours will be published here after sign-off.",
    },
    {
      id: "re-faq-checkout",
      question: "Is online checkout or WhatsApp API ordering active?",
      answer:
        "No. v1 is strictly static with no payments, cart, login, or WhatsApp Business API. Copy design codes from any item to enquire manually once verified contact details are live.",
    },
  ],
  seo: {
    title: "Royal Ethnics — Designed for the Groom. Crafted for the Occasion.",
    description:
      "Editorial ivory, deep maroon, and gold foil menswear concept showcase for Royal Ethnics.",
  },
};
