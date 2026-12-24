import { DEMO_BANNER_TEXT, DEFAULT_PRICE_FALLBACK } from "@/config/env";
import type { StoreConfig } from "./schema";

/**
 * Milestone 4 placeholder shell — theme, hero copy, and package hard-blocks locked in M0.
 * HARD BLOCK: Never include the old Rs 5,000 package.
 * Keep wedding package price unverified / non-live (null) until owner confirms.
 */
export const eleganceMensWearConfig: StoreConfig = {
  slug: "elegance-mens-wear",
  buildOrder: 3,
  name: "Elegance Men's Wear by Yash Kapoor",
  shortName: "Elegance",
  tagline: "Curated Groom Looks & Wedding Styling",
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
      "Scheduled for Milestone 4 after Royal Ethnics review.",
      "HARD BLOCK: Never publish the legacy lower-tier package claim.",
      "Wedding package price remains unverified / non-live (null) until owner confirmation.",
    ],
  },
  theme: {
    mode: "dark",
    palette: {
      canvas: "#091914",
      canvasAlt: "#0D241D",
      surface: "#122E25",
      surfaceElevated: "#183A2F",
      ink: "#F4EFE2",
      muted: "#B5C2B8",
      accent: "#D4AF5A",
      accentHover: "#E3C376",
      accentInk: "#091712",
      maroon: "#5E1721",
      cream: "#F4EFE2",
      border: "rgba(212, 175, 90, 0.22)",
      borderStrong: "rgba(212, 175, 90, 0.45)",
    },
    typography: {
      displayFont: "var(--font-cormorant)",
      bodyFont: "var(--font-inter)",
    },
  },
  media: {
    heroImageSrc: null,
    heroImageAlt: "Elegance Men's Wear campaign placeholder (Milestone 4)",
    craftImageSrc: null,
    craftImageAlt: "Elegance Men's Wear craft visual placeholder (Milestone 4)",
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
    heroEyebrow: "Elegance Men's Wear by Yash Kapoor · Milestone 4 Preview Shell",
    heroHeadline: "5 Groom Looks. One Wedding Package.",
    heroSubcopy:
      "Foundation configuration locked with emerald, cream, and gold theme. Package pricing stays unverified and non-live until confirmed.",
    primaryCtaLabel: "Explore Collections",
    secondaryCtaLabel: "View Package Status",
    craftEyebrow: "Complete Groom Wardrobe",
    craftHeadline: "Emerald, cream, and gold styling direction",
    craftBody:
      "Full product catalog and lookbook photography will be added in Milestone 4.",
    aboutHeadline: "5 Groom Looks. One Wedding Package.",
    aboutSummary:
      "Foundation config only. Legacy pricing is hard-blocked and current wedding package price remains non-live pending confirmation.",
    aboutHighlights: [],
    trialHeadline: "Book a Groom Consultation",
    trialSummary:
      "Verified contact and branch details will appear after owner sign-off.",
    trialSteps: [],
    priceUnavailableLabel: DEFAULT_PRICE_FALLBACK,
    contactUnavailableLabel:
      "Verified contact details will appear once confirmed by the store.",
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
  packages: [
    {
      id: "elegance-pkg-5-looks",
      title: "5 Groom Looks Wedding Package",
      subtitle: "Unverified / Non-Live · Price Pending Confirmation",
      description:
        "Placeholder entry for the five-look groom package concept. Final inclusions and pricing are held non-live until confirmed by the store.",
      price: null,
      priceVerified: false,
      status: "unverified",
      includedItems: [
        "Five coordinated wedding occasion looks (exact garments TBD)",
      ],
      notes: "Do not quote or publish unverified pricing until owner approval.",
    },
  ],
  faqs: [
    {
      id: "el-faq-pkg",
      question: "Why is the wedding package price not displayed?",
      answer:
        "Wedding package pricing is currently marked unverified and non-live until formally confirmed by Elegance Men's Wear by Yash Kapoor.",
    },
  ],
  seo: {
    title: "Elegance Men's Wear by Yash Kapoor — 5 Groom Looks. One Wedding Package.",
    description:
      "Foundation preview shell for Elegance Men's Wear by Yash Kapoor in emerald, cream, and gold.",
  },
};
