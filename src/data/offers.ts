import type { OfferItem } from '../types';

/**
 * Editable promotional & combo showcase cards.
 *
 * IMPORTANT:
 * - No unverified discounts, percentages, or coupon codes are advertised as active offers.
 * - Set `isVerifiedActive: true` only after the owner confirms an actual live promotion.
 */
export const offersData: OfferItem[] = [
  {
    id: 'offer-featured-cafe-pairing',
    title: 'The Classic Cafe Pairing',
    subtitle: 'Featured Concept · Confirm Availability',
    description:
      'A balanced meal idea pairing one signature oven-baked pizza with a chilled beverage from our cafe counter.',
    audience: 'featured',
    badgeText: 'Sample Combo Format',
    includedItems: [
      '1 Classic Pizza selection (ask in-store for available sizes)',
      '1 Chilled beverage or mint lime cooler',
      'Optional side upgrade to salted French fries',
    ],
    image: '/images/offers/combo-cafe.jpg',
    imageAlt: 'Illustrative cafe table scene showing pizza and chilled coffee',
    isVerifiedActive: false,
    statusNote: 'Preview template only — contact the cafe to confirm current combo availability and pricing.',
    linkedCategory: 'combos',
  },
  {
    id: 'offer-combo-duo-evening',
    title: 'Evening Duo Table',
    subtitle: 'Combo Format · Two Guests',
    description:
      'Designed for relaxed evenings in Shivaji Nagar: pair crispy burgers or a toasted sandwich with shareable spiced fries.',
    audience: 'combo',
    badgeText: 'Pending Store Confirmation',
    includedItems: [
      'Choice of 2 Veg or Grilled Paneer burgers',
      '1 Sharing bowl of Loaded Peri-Peri Fries',
      '2 Refreshing chilled coolers',
    ],
    image: '/images/menu/burger-paneer.jpg',
    imageAlt: 'Illustrative grilled paneer burger plated on stoneware',
    isVerifiedActive: false,
    statusNote: 'Placeholder combo showcase — no discount rate is active until verified by the owner.',
    linkedCategory: 'burgers',
  },
  {
    id: 'offer-family-table-spread',
    title: 'Family Pizza Gathering',
    subtitle: 'Family Meal Format',
    description:
      'A generous table concept built around shareable cheesy pizzas, toasted sandwiches, and crispy golden fries for family visits.',
    audience: 'family',
    badgeText: 'Sample Family Format',
    includedItems: [
      '2 Oven-baked vegetarian pizzas (varieties confirmed in-store)',
      '1 Toasted Veg Club Sandwich platter',
      '1 Sharing order of Classic Salted Fries',
    ],
    image: '/images/offers/combo-share.jpg',
    imageAlt: 'Illustrative cheesy pizza slice being lifted for sharing',
    isVerifiedActive: false,
    statusNote: 'Final family meal bundles and prices will be published here once confirmed by Narayani.',
    linkedCategory: 'pizza',
  },
  {
    id: 'offer-student-hangout',
    title: 'Friends & Student Hangout',
    subtitle: 'Student Promotion Placeholder',
    description:
      'Reserved space for a student-friendly snack bundle featuring crisp fries, burgers, or a quick toasted sandwich break.',
    audience: 'student',
    badgeText: 'Coming Soon',
    includedItems: [
      'Eligible items and timings to be finalized by the cafe',
      'Dine-in / takeaway terms to be published after confirmation',
      'Valid student ID conditions, if any, confirmed directly at counter',
    ],
    image: '/images/menu/fries-peri-peri.jpg',
    imageAlt: 'Illustrative loaded peri-peri fries bowl for casual sharing',
    isVerifiedActive: false,
    statusNote: 'No active student discount is currently advertised on this page.',
    linkedCategory: 'fries',
  },
  {
    id: 'offer-seasonal-specials',
    title: 'Seasonal Cafe Specials',
    subtitle: 'Seasonal Banner Slot',
    description:
      'A dedicated banner slot for upcoming festive menus, weekend gatherings, and seasonal beverages in Mangalwedha.',
    audience: 'seasonal',
    badgeText: 'To Be Announced',
    includedItems: [
      'Festive and weekend menu announcements',
      'Limited-time beverage additions',
      'Custom group or celebration table enquiries',
    ],
    image: '/images/hero/cafe-story.jpg',
    imageAlt: 'Illustrative warm pizza cafe interior with booths and oven glow',
    isVerifiedActive: false,
    statusNote: 'Follow in-store updates or verified social channels once launched.',
    linkedCategory: 'beverages',
  },
];
