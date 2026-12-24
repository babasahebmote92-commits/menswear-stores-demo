export type StoreSlug =
  | "pk-mens-wear"
  | "royal-ethnics"
  | "elegance-mens-wear";

export type NavPath =
  | ""
  | "/collections"
  | "/occasions"
  | "/packages"
  | "/trial"
  | "/faq"
  | "/about"
  | "/visit";

export interface StoreTheme {
  palette: {
    canvas: string;
    canvasAlt: string;
    surface: string;
    surfaceElevated: string;
    ink: string;
    muted: string;
    accent: string;
    accentHover: string;
    accentInk: string;
    maroon: string;
    cream: string;
    border: string;
    borderStrong: string;
  };
  typography: {
    displayFont: string;
    bodyFont: string;
  };
  mode: "dark" | "light";
}

export interface StoreBranch {
  id: string;
  label: string;
  addressLine: string;
  city: string;
  hours: string | null;
  phone: string | null;
  mapUrl: string | null;
  verified: boolean;
}

export interface StoreOccasion {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  recommendedCategorySlug: string;
  imageSrc: string | null;
  imageAlt: string;
}

export interface StorePackageConcept {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  /** Strictly nullable; unverified packages stay null and never fabricate prices. */
  price: number | null;
  priceVerified: boolean;
  /** Explicitly flag non-live/unverified packages so UI labels them safely. */
  status: "concept" | "unverified" | "verified";
  includedItems: string[];
  notes: string | null;
}

export interface StoreFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface StoreConfig {
  slug: StoreSlug;
  buildOrder: 1 | 2 | 3;
  name: string;
  shortName: string;
  /** Optional header display split keeping full `name` for SEO, accessibility, and inquiries. */
  wordmark?: {
    primary: string;
    sublabel: string;
  };
  tagline: string;
  status: "foundation" | "demo_ready" | "live";
  demo: {
    bannerRequired: true;
    bannerText: string;
  };
  verificationFlags: {
    branchVerified: boolean;
    socialHandleVerified: boolean;
    phoneVerified: boolean;
    notes: string[];
  };
  theme: StoreTheme;
  media: {
    heroImageSrc: string | null;
    heroImageAlt: string;
    craftImageSrc: string | null;
    craftImageAlt: string;
  };
  navigation: Array<{ label: string; path: NavPath }>;
  copy: {
    heroEyebrow: string;
    heroHeadline: string;
    heroSubcopy: string;
    primaryCtaLabel: string;
    primaryCtaPath?: NavPath;
    secondaryCtaLabel: string;
    secondaryCtaPath?: NavPath;
    craftEyebrow: string;
    craftHeadline: string;
    craftBody: string;
    aboutHeadline: string;
    aboutSummary: string;
    aboutHighlights: Array<{ title: string; detail: string }>;
    trialHeadline: string;
    trialSummary: string;
    trialSteps: Array<{ step: string; title: string; detail: string }>;
    priceUnavailableLabel: "Price on WhatsApp";
    contactUnavailableLabel: string;
    branchPendingLabel: string;
  };
  contact: {
    /** Digits only with country code (e.g. "919876543210"). MUST be null unless verified. */
    verifiedWhatsappPhone: string | null;
    verifiedPhoneDisplay: string | null;
    verifiedEmail: string | null;
    verifiedInstagramHandle: string | null;
    verifiedInstagramUrl: string | null;
  };
  branches: StoreBranch[];
  occasions: StoreOccasion[];
  packages: StorePackageConcept[];
  faqs: StoreFaqItem[];
  seo: {
    title: string;
    description: string;
  };
}
