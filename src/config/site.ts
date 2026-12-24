import type { OpeningHourEntry, SeasonalBannerConfig } from '../types';

const envPhone = (import.meta.env.VITE_BUSINESS_PHONE as string | undefined)?.trim() ?? '';
const envWhatsApp = (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined)?.trim() ?? '';
const envInstagram = (import.meta.env.VITE_INSTAGRAM_URL as string | undefined)?.trim() ?? '';
const envGoogleReview = (import.meta.env.VITE_GOOGLE_REVIEW_URL as string | undefined)?.trim() ?? '';
const envMenuPdf = (import.meta.env.VITE_MENU_PDF_URL as string | undefined)?.trim() ?? '';
const envMapsEmbed = (import.meta.env.VITE_GOOGLE_MAPS_EMBED_URL as string | undefined)?.trim() ?? '';
const envMapsDirections =
  (import.meta.env.VITE_GOOGLE_MAPS_DIRECTIONS_URL as string | undefined)?.trim() ?? '';
const envSiteUrl = (import.meta.env.VITE_SITE_URL as string | undefined)?.trim() ?? '';

const verifiedFullAddress =
  'Old Water Tank, Shivaji Nagar, Mangalwedha, Solapur, Maharashtra – 413305, India';

const defaultWhatsAppNumber = '918698898457';
const defaultWhatsAppDisplay = '+91 86988 98457';

const mapsQuery = encodeURIComponent(
  'Old Water Tank, Shivaji Nagar, Mangalwedha, Solapur, Maharashtra 413305, India'
);

/**
 * Central site configuration for Narayani Pizza House & Cafe.
 * Only verified business details are populated by default.
 * Update empty fields here or supply matching VITE_* values in your .env file.
 */
export const siteConfig = {
  businessName: 'Narayani Pizza House & Cafe',
  shortName: 'Narayani',
  tagline: 'A Slice of Happiness in Every Bite.',
  announcement: {
    text: 'Welcome to Narayani Pizza House & Cafe, Shivaji Nagar, Mangalwedha — Browse our menu & build your WhatsApp order.',
    ctaLabel: 'Explore Menu',
    ctaTo: '/menu',
  },
  /**
   * Optional festival / seasonal banner slot.
   * Keep `enabled: false` until the owner approves a verified seasonal announcement.
   * Example:
   * {
   *   enabled: true,
   *   badge: 'Festive Special',
   *   message: 'Ask in-store about our verified weekend family combo!',
   *   ctaLabel: 'View Offers',
   *   ctaTo: '/offers',
   * }
   */
  seasonalBanner: {
    enabled: false,
    badge: '',
    message: '',
    ctaLabel: 'View Offers',
    ctaTo: '/offers',
  } as SeasonalBannerConfig,
  address: {
    line1: 'Old Water Tank, Shivaji Nagar',
    locality: 'Mangalwedha',
    district: 'Solapur',
    state: 'Maharashtra',
    postalCode: '413305',
    country: 'India',
    full: verifiedFullAddress,
  },
  contact: {
    /** Leave empty until owner confirms official calling phone number. Example: '918698898457' */
    phone: envPhone,
    /** Formatted display phone. Falls back to empty when phone is not confirmed. */
    phoneDisplay: envPhone,
    /** International digits only (no + or spaces) for https://wa.me/ links. */
    whatsappNumber: envWhatsApp.replace(/[^\d]/g, '') || defaultWhatsAppNumber,
    /** Human-readable WhatsApp number shown on Contact & Footer. */
    whatsappDisplay: envWhatsApp ? envWhatsApp : defaultWhatsAppDisplay,
    /**
     * Opening hours — populate only with verified restaurant timings.
     * Include `daysOfWeek` (0=Sun..6=Sat), `openTime` ("11:00"), and `closeTime` ("22:30")
     * to automatically enable the live IST Open/Closed indicator badge.
     */
    openingHours: [] as OpeningHourEntry[],
    /** Verified Instagram profile URL — leave empty until supplied by owner. */
    instagramUrl: envInstagram,
    /** Verified Google Business Profile review link — leave empty until supplied by owner. */
    googleReviewUrl: envGoogleReview,
    /** Optional static menu PDF URL (e.g., '/menu.pdf' once uploaded to public/). */
    menuPdfUrl: envMenuPdf,
    email: '',
  },
  maps: {
    embedUrl:
      envMapsEmbed || `https://www.google.com/maps?q=${mapsQuery}&output=embed`,
    directionsUrl:
      envMapsDirections || `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`,
    hasOwnerPin: Boolean(envMapsEmbed || envMapsDirections),
  },
  seo: {
    siteUrl: envSiteUrl,
    defaultTitle: 'Narayani Pizza House & Cafe | Mangalwedha, Solapur',
    defaultDescription:
      'Discover pizzas, burgers, sandwiches, fries and cafe beverages at Narayani Pizza House & Cafe, Old Water Tank, Shivaji Nagar, Mangalwedha, Solapur, Maharashtra – 413305.',
  },
  /**
   * Transparency flags:
   * Flip each to `false` (or `true` for verified offers) only after the restaurant owner
   * confirms final menu prices, live promotional offers, and authentic food photography.
   */
  verification: {
    hasPlaceholderPrices: true,
    hasPlaceholderOffers: true,
    hasIllustrativeImages: true,
  },
  navLinks: [
    { label: 'Home', labelKey: 'nav.home', to: '/' },
    { label: 'Menu', labelKey: 'nav.menu', to: '/menu' },
    { label: 'Offers', labelKey: 'nav.offers', to: '/offers' },
    { label: 'About Us', labelKey: 'nav.about', to: '/about' },
    { label: 'Gallery', labelKey: 'nav.gallery', to: '/gallery' },
    { label: 'Contact', labelKey: 'nav.contact', to: '/contact' },
  ],
} as const;

export function hasConfiguredPhone(): boolean {
  return siteConfig.contact.phone.replace(/[^\d]/g, '').length >= 10;
}

export function hasConfiguredWhatsApp(): boolean {
  return siteConfig.contact.whatsappNumber.length >= 10;
}

export function hasConfiguredInstagram(): boolean {
  return /^https?:\/\/(www\.)?instagram\.com\/.+/i.test(siteConfig.contact.instagramUrl);
}

export function hasConfiguredGoogleReview(): boolean {
  return /^https?:\/\/.+/i.test(siteConfig.contact.googleReviewUrl);
}

export function hasConfiguredMenuPdf(): boolean {
  return Boolean(siteConfig.contact.menuPdfUrl.trim());
}
