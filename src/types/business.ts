export interface BusinessAddress {
  line1: string;
  area: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  googleMapsUrl: string;
}

export interface BusinessLogoConfig {
  /** Set to true after uploading your logo file into the `public/` folder (e.g. `public/logo.png`). */
  enabled: boolean;
  /** Path relative to the `public/` folder. */
  src: string;
  alt: string;
}

export interface BusinessRating {
  platform: string;
  score: string;
  countLabel: string;
  url: string;
}

export interface OrderingPlatform {
  name: string;
  description: string;
  url: string;
}

export interface NavItem {
  label: string;
  to: string;
}

export interface BusinessConfig {
  brandName: string;
  tagline: string;
  description: string;
  category: string;
  priceRange: string;
  logo: BusinessLogoConfig;
  legal: {
    /** Exact legal entity name matching your GST / Udyam / Incorporation certificate. */
    entityName: string;
    copyrightYear: number;
    /** Optional — displayed only when provided. */
    gstNumber?: string;
    /** Optional — displayed only when provided. */
    fssaiNumber?: string;
  };
  contact: {
    phoneDisplay: string;
    phoneHref: string;
    /** International digits-only format for WhatsApp links (e.g. 918983007441). */
    whatsappNumber: string;
    /** Recommended: use an email on your verified custom domain before Meta review. */
    email: string;
  };
  address: BusinessAddress;
  hours: {
    summary: string;
    detail: string;
  };
  serviceOptions: string[];
  specialties: string[];
  ratings: BusinessRating[];
  platforms: OrderingPlatform[];
  lastPolicyUpdate: string;
}
