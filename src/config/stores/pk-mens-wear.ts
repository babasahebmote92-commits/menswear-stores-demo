import { DEMO_BANNER_TEXT, DEFAULT_PRICE_FALLBACK } from "@/config/env";
import type { StoreConfig } from "./schema";

export const pkMensWearConfig: StoreConfig = {
  slug: "pk-mens-wear",
  buildOrder: 1,
  name: "PK Mens Wear",
  shortName: "PK",
  tagline: "Heritage Occasionwear & Bespoke Groom Styling",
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
      "Main branch address and hours pending owner confirmation.",
      "Primary Instagram/social handle pending owner confirmation.",
      "Verified WhatsApp phone pending owner confirmation (static click-to-chat disabled until confirmed).",
    ],
  },
  theme: {
    mode: "dark",
    palette: {
      canvas: "#0C0A09",
      canvasAlt: "#14100E",
      surface: "#1B1513",
      surfaceElevated: "#241B18",
      ink: "#F6EFE4",
      muted: "#C4B7A4",
      accent: "#C5A059",
      accentHover: "#D8B672",
      accentInk: "#110D0B",
      maroon: "#5E1721",
      cream: "#F6EFE4",
      border: "rgba(197, 160, 89, 0.22)",
      borderStrong: "rgba(197, 160, 89, 0.45)",
    },
    typography: {
      displayFont: "var(--font-cormorant)",
      bodyFont: "var(--font-inter)",
    },
  },
  media: {
    heroImageSrc: "/stores/pk-mens-wear/hero-royal.jpg",
    heroImageAlt:
      "Model wearing a black velvet sherwani with antique gold embroidery and maroon stole at a heritage sandstone archway",
    craftImageSrc: "/stores/pk-mens-wear/atelier-craft.jpg",
    craftImageAlt:
      "Deep maroon velvet fabric with antique gold zardozi embroidery alongside brass tailor shears and wool suiting",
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
    heroEyebrow: "PK Mens Wear · Groom & Occasionwear House",
    heroHeadline: "Royal Looks for Every Occasion",
    heroSubcopy:
      "Curated sherwanis, Jodhpuri bandhgalas, Indo-western silhouettes, and evening tailoring presented as a concept showcase ahead of store-verified pricing.",
    primaryCtaLabel: "Explore Collections",
    secondaryCtaLabel: "Plan Your Trial",
    craftEyebrow: "Craft & Presentation",
    craftHeadline: "Regal structure in black, maroon, and antique gold",
    craftBody:
      "Every silhouette in the PK Mens Wear concept edit balances ceremonial presence with tailored ease—designed around rich textured weaves, balanced embroidery placement, and coordinated cream drapes. Final fabric availability, custom alterations, and pricing are confirmed directly with the store.",
    aboutHeadline: "Heritage occasionwear shaped around modern poise",
    aboutSummary:
      "PK Mens Wear is presented here as our first master storefront template in the three-store menswear collection. Branch details, primary social handle, and verified catalog prices remain clearly marked pending owner sign-off.",
    aboutHighlights: [
      {
        title: "Wedding & Ceremonial Focus",
        detail:
          "Structured silhouettes organized by celebration—from haldi and sangeet layers to wedding sherwanis and reception tuxedos.",
      },
      {
        title: "Transparent Demo Standards",
        detail:
          "Zero fabricated discounts, ratings, or stock counts. Every unconfirmed item displays 'Price on WhatsApp' until the store verifies final figures.",
      },
      {
        title: "Guided In-Store Trial Flow",
        detail:
          "Save design codes from the lookbook so styling sessions can focus immediately on fit, colour pairing, and coordination.",
      },
    ],
    trialHeadline: "Prepare for your in-store fitting session",
    trialSummary:
      "Bring your saved design codes when visiting the store once branch details and appointment timings are confirmed by the owner.",
    trialSteps: [
      {
        step: "01",
        title: "Shortlist Design Codes",
        detail:
          "Browse Collections or Occasions and copy the design code for each silhouette you want to try.",
      },
      {
        step: "02",
        title: "Confirm Store Availability",
        detail:
          "Share your shortlist on WhatsApp once the store confirms its official contact number to check availability and pricing.",
      },
      {
        step: "03",
        title: "In-Store Trial & Fitting",
        detail:
          "Review shoulder structure, length, and dupatta or pocket-square pairing in person with the styling team.",
      },
    ],
    priceUnavailableLabel: DEFAULT_PRICE_FALLBACK,
    contactUnavailableLabel:
      "Official WhatsApp number and phone details will appear once confirmed by the store.",
    branchPendingLabel:
      "Primary branch address and opening hours are awaiting owner confirmation.",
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
      slug: "wedding-pheras",
      title: "Wedding & Pheras",
      subtitle: "Regal Groom Statements",
      description:
        "Deep maroon raw silk sherwanis and richly collared ensembles anchored by antique gold detailing.",
      recommendedCategorySlug: "sherwanis",
      imageSrc: "/stores/pk-mens-wear/sherwani-maroon.jpg",
      imageAlt: "Deep maroon embroidered raw silk sherwani",
    },
    {
      slug: "reception-evening",
      title: "Reception & Cocktail",
      subtitle: "Velvet & Sharp Tailoring",
      description:
        "Midnight velvet tuxedos and structured jet-black bandhgalas tailored for formal evening lighting.",
      recommendedCategorySlug: "tuxedos",
      imageSrc: "/stores/pk-mens-wear/tuxedo-cocktail.jpg",
      imageAlt: "Black velvet shawl-lapel tuxedo dinner jacket",
    },
    {
      slug: "sangeet-night",
      title: "Sangeet & Engagement",
      subtitle: "Asymmetric Indo-Western",
      description:
        "Ivory cream asymmetric achkans and crisp bandhgalas built for movement and modern silhouette contrast.",
      recommendedCategorySlug: "indo-western",
      imageSrc: "/stores/pk-mens-wear/indo-western-cream.jpg",
      imageAlt: "Ivory cream asymmetric Indo-western achkan",
    },
    {
      slug: "festive-mehendi",
      title: "Festive & Family Celebrations",
      subtitle: "Layered Kurta Sets",
      description:
        "Breathable cream silk kurtas styled under maroon embroidered Nehru jackets for effortless polish.",
      recommendedCategorySlug: "kurta-jackets",
      imageSrc: "/stores/pk-mens-wear/kurta-jacket.jpg",
      imageAlt: "Cream silk kurta paired with maroon Nehru jacket",
    },
  ],
  packages: [
    {
      id: "pk-pkg-groom-concept",
      title: "Complete Groom Edit",
      subtitle: "Concept Outline · Pending Store Confirmation",
      description:
        "An illustrative multi-event wardrobe pairing structure for grooms coordinating sangeet, wedding, and reception looks together.",
      price: null,
      priceVerified: false,
      status: "concept",
      includedItems: [
        "Ceremonial Sherwani look",
        "Reception Bandhgala or Tuxedo look",
        "Sangeet Indo-Western silhouette",
        "Festive Kurta & Jacket pairing",
      ],
      notes: "Exact inclusions, custom tailoring terms, and package pricing to be confirmed by PK Mens Wear.",
    },
    {
      id: "pk-pkg-family-concept",
      title: "Groomsmen & Family Styling",
      subtitle: "Concept Outline · Pending Store Confirmation",
      description:
        "Coordinated colour palette guidance for brothers and family members complementing the groom's primary look.",
      price: null,
      priceVerified: false,
      status: "concept",
      includedItems: [
        "Palette coordination (black, maroon, antique gold, cream)",
        "Bandhgala or Kurta-Jacket combinations",
        "Sizing & fitting guidance in store",
      ],
      notes: "Group availability and pricing to be confirmed by PK Mens Wear.",
    },
  ],
  faqs: [
    {
      id: "pk-faq-price",
      question: "Why do designs show 'Price on WhatsApp' instead of a rupee amount?",
      answer:
        "This v1 storefront is a concept demo. To prevent showing inaccurate figures, prices stay null until confirmed directly by PK Mens Wear.",
    },
    {
      id: "pk-faq-order",
      question: "Can I buy or pay online through this website?",
      answer:
        "No. There is no cart, online checkout, or payment gateway in v1. Copy the design code to enquire directly with the store once contact details are verified.",
    },
    {
      id: "pk-faq-branch",
      question: "Where is the main PK Mens Wear branch located?",
      answer:
        "The primary branch address, opening hours, and official social handle are pending owner confirmation and are intentionally omitted here until verified.",
    },
    {
      id: "pk-faq-trial",
      question: "How do I prepare for a fitting or trial?",
      answer:
        "Shortlist your preferred designs, note each design code (for example PK-SH-01), and share them during your store inquiry to confirm stock and sizing before visiting.",
    },
    {
      id: "pk-faq-stock",
      question: "Are items shown on the site confirmed to be in stock?",
      answer:
        "Availability is not live-tracked on this demo. All stock, sizes, and made-to-order timelines must be confirmed by the store.",
    },
  ],
  seo: {
    title: "PK Mens Wear — Royal Looks for Every Occasion",
    description:
      "Concept menswear storefront showcasing sherwanis, bandhgalas, Indo-western ensembles, and evening tailoring for PK Mens Wear.",
  },
};
