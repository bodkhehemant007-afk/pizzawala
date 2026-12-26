export interface BusinessAddress {
  line1: string;
  area: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  googleMapsUrl: string;
}

export interface LogoCropConfig {
  /** Intrinsic image width as percentage of the cropped frame width. */
  widthPercent: string;
  /** X/Y center offset in CSS translate percentages so the visible mark sits dead-center. */
  offsetXPercent: string;
  offsetYPercent: string;
  /** CSS aspect ratio for the visible cropped frame (e.g. "780 / 372"). */
  frameAspectRatio: string;
  /** Optional rounded frame style (e.g. circular badge crop). */
  rounded?: 'none' | 'full';
}

export interface BusinessLogoConfig {
  enabled: boolean;
  /** Path relative to the `public/` folder. */
  src: string;
  alt: string;
  /** Optional non-destructive CSS crop to trim uneven transparent margins. */
  crop?: LogoCropConfig;
}

export interface SisterBrand {
  id: string;
  name: string;
  category: string;
  description: string;
  phoneDisplay: string;
  phoneHref: string;
  logo: BusinessLogoConfig;
  surfaceClass: string;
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

export type GalleryCategory = 'food' | 'interior';

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  subtitle: string;
  category: GalleryCategory;
  featured?: boolean;
}

export interface RecognitionItem {
  id: string;
  years: string;
  title: string;
  detail: string;
  featured?: boolean;
  logoSrc?: string;
  logoAlt?: string;
}

export interface BusinessConfig {
  brandName: string;
  flagshipBrandName: string;
  tagline: string;
  heroHeadline: string;
  heroDescription: string;
  heroMotto: string;
  description: string;
  category: string;
  priceRange: string;
  heroBackgroundSrc: string;
  logo: BusinessLogoConfig;
  sisterBrands: SisterBrand[];
  gallery: GalleryPhoto[];
  recognitions: RecognitionItem[];
  legal: {
    /** Legal brand unit label shown in copyright & verification clauses. */
    unitName: string;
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
    /** International digits-only format for WhatsApp links (e.g. 918530017441). */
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
  ratings: BusinessRating[];
  platforms: OrderingPlatform[];
  lastPolicyUpdate: string;
}
