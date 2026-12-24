import { DEMO_BANNER_TEXT, DEFAULT_PRICE_FALLBACK } from "@/config/env";
import type { StoreConfig } from "./schema";

/**
 * Milestone 3 placeholder shell — theme, hero copy, and blocked claims locked in M0.
 * Full storefront tuning and verified catalog happen in Milestone 3.
 */
export const royalEthnicsConfig: StoreConfig = {
  slug: "royal-ethnics",
  buildOrder: 2,
  name: "Royal Ethnics",
  shortName: "RE",
  tagline: "Groom Couture & Regal Heritage Wear",
  status: "foundation",
  demo: {
    bannerRequired: true,
    bannerText: DEMO_BANNER_TEXT,
  },
  verificationFlags: {
    branchVerified: false,
    socialHandleVerified: false,
    phoneVerified: false,
    notes: [
      "Scheduled for Milestone 3 after PK Mens Wear review.",
      "Primary phone number only (pending confirmation).",
      "Operating hours pending owner confirmation; unverified schedule claims omitted.",
    ],
  },
  theme: {
    mode: "light",
    palette: {
      canvas: "#FBF7F0",
      canvasAlt: "#F3ECE0",
      surface: "#FFFFFF",
      surfaceElevated: "#F7F1E7",
      ink: "#261215",
      muted: "#6B5254",
      accent: "#B8934A",
      accentHover: "#9D7A36",
      accentInk: "#1F120C",
      maroon: "#5A1220",
      cream: "#FBF7F0",
      border: "rgba(90, 18, 32, 0.14)",
      borderStrong: "rgba(184, 147, 74, 0.45)",
    },
    typography: {
      displayFont: "var(--font-cormorant)",
      bodyFont: "var(--font-inter)",
    },
  },
  media: {
    heroImageSrc: null,
    heroImageAlt: "Royal Ethnics groomwear campaign placeholder (Milestone 3)",
    craftImageSrc: null,
    craftImageAlt: "Royal Ethnics craft visual placeholder (Milestone 3)",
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
    heroEyebrow: "Royal Ethnics · Milestone 3 Preview Shell",
    heroHeadline: "Designed for the Groom. Crafted for the Occasion.",
    heroSubcopy:
      "Foundation configuration locked with ivory, deep maroon, and gold foil theme. Full catalog and imagery follow in Milestone 3.",
    primaryCtaLabel: "Explore Collections",
    secondaryCtaLabel: "Plan Your Trial",
    craftEyebrow: "Groom Craftsmanship",
    craftHeadline: "Ivory, deep maroon, and gold foil precision",
    craftBody:
      "Royal Ethnics details will be populated during Milestone 3 after PK Mens Wear review sign-off.",
    aboutHeadline: "Designed for the Groom",
    aboutSummary:
      "Foundation preview shell only. Verified primary contact details, catalog entries, and confirmed operating hours will be published in Milestone 3.",
    aboutHighlights: [],
    trialHeadline: "In-Store Groom Trial",
    trialSummary:
      "Trial scheduling notes and verified branch details will be added once confirmed.",
    trialSteps: [],
    priceUnavailableLabel: DEFAULT_PRICE_FALLBACK,
    contactUnavailableLabel:
      "Verified primary contact details will appear once confirmed by the store.",
    branchPendingLabel:
      "Branch details and hours are pending owner confirmation.",
  },
  contact: {
    verifiedWhatsappPhone: null,
    verifiedPhoneDisplay: null,
    verifiedEmail: null,
    verifiedInstagramHandle: null,
    verifiedInstagramUrl: null,
  },
  branches: [],
  occasions: [],
  packages: [],
  faqs: [
    {
      id: "re-faq-status",
      question: "When will Royal Ethnics collections be populated?",
      answer:
        "Royal Ethnics is locked for Milestone 3 after PK Mens Wear master template approval.",
    },
  ],
  seo: {
    title: "Royal Ethnics — Designed for the Groom. Crafted for the Occasion.",
    description:
      "Foundation preview shell for Royal Ethnics in ivory, deep maroon, and gold foil.",
  },
};
