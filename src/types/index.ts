export type AppLanguage = 'en' | 'mr';

export type MenuCategoryId =
  | 'pizza'
  | 'burgers'
  | 'sandwiches'
  | 'fries'
  | 'beverages'
  | 'combos';

export type DietaryType = 'veg' | 'non-veg' | 'beverage';

export type SpiceLevel = 'mild' | 'spicy';

export interface MenuOption {
  id: string;
  label: string;
  /** Additional INR cost on top of the base item price (0 for included default). */
  priceDelta: number;
  isPlaceholder?: boolean;
}

export interface Category {
  id: MenuCategoryId;
  name: string;
  shortLabel: string;
  description: string;
  image: string;
  imageAlt: string;
  isConfigured: boolean;
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategoryId;
  description: string;
  /** Sample placeholder amount in INR until verified menu pricing is supplied by the owner. */
  price: number;
  isPricePlaceholder: boolean;
  sizeNote?: string;
  dietary: DietaryType;
  spiceLevel?: SpiceLevel;
  isBestseller: boolean;
  isFeatured: boolean;
  isAvailable: boolean;
  isIllustrativeImage: boolean;
  image: string;
  imageAlt: string;
  tags?: string[];
  /** Optional customization choices (sizes, crusts, add-ons). */
  sizes?: MenuOption[];
  crusts?: MenuOption[];
  addons?: MenuOption[];
}

export type OfferAudience = 'featured' | 'combo' | 'family' | 'student' | 'seasonal';

export interface OfferItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  audience: OfferAudience;
  badgeText: string;
  includedItems: string[];
  image: string;
  imageAlt: string;
  /** Never claim unverified active discounts; flip to true only after owner confirms live offer. */
  isVerifiedActive: boolean;
  statusNote: string;
  linkedCategory?: MenuCategoryId;
}

export interface CustomerReview {
  id: string;
  authorName: string;
  rating: number;
  comment: string;
  dateLabel?: string;
  source?: string;
  isVerified: boolean;
}

export type GalleryCategoryId =
  | 'all'
  | 'pizza'
  | 'burgers'
  | 'sandwiches'
  | 'beverages'
  | 'ambience'
  | 'moments';

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategoryId, 'all'>;
  image: string;
  imageAlt: string;
  isIllustrative: boolean;
}

export interface CartItemRecord {
  /** Unique composite key distinguishing item customizations. */
  cartKey: string;
  /** Base product ID from src/data/menu.ts. */
  id: string;
  name: string;
  price: number;
  isPricePlaceholder: boolean;
  image: string;
  dietary: DietaryType;
  sizeNote?: string;
  selectedOptions?: {
    size?: string;
    crust?: string;
    addons?: string[];
  };
  quantity: number;
}

export interface LastOrderSnapshot {
  savedAt: string;
  items: CartItemRecord[];
  subtotal: number;
}

export type OrderPreference = 'pickup' | 'delivery';

export interface CheckoutFormData {
  customerName: string;
  phoneNumber: string;
  orderPreference: OrderPreference;
  deliveryAddress: string;
  tableNumber: string;
  specialInstructions: string;
}

export interface PartyEnquiryFormData {
  contactName: string;
  phoneNumber: string;
  occasion: string;
  guestCount: string;
  preferredDate: string;
  notes: string;
}

export interface OpeningHourEntry {
  days: string;
  hours: string;
  /** Optional 24-hour IST times for live open/closed badge (e.g., 11:00 and 22:30). */
  daysOfWeek?: number[]; // 0 = Sun ... 6 = Sat
  openTime?: string; // "HH:MM"
  closeTime?: string; // "HH:MM"
}

export interface SeasonalBannerConfig {
  enabled: boolean;
  badge: string;
  message: string;
  ctaLabel: string;
  ctaTo: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  questionMr?: string;
  answerMr?: string;
}
