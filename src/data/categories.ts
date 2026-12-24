import type { Category } from '../types';

/**
 * Configurable menu categories.
 * Add or remove entries here as the owner confirms final menu sections.
 */
export const categories: Category[] = [
  {
    id: 'pizza',
    name: 'Pizza',
    shortLabel: 'Pizza',
    description: 'Oven-baked crusts topped with rich tomato sauce, cheese, and fresh toppings.',
    image: '/images/menu/pizza-margherita.jpg',
    imageAlt: 'Illustrative photograph of an oven-baked Margherita pizza with fresh basil',
    isConfigured: true,
  },
  {
    id: 'burgers',
    name: 'Burgers',
    shortLabel: 'Burgers',
    description: 'Toasted brioche buns stacked with crisp patties, slaw, and house sauces.',
    image: '/images/menu/burger-crispy.jpg',
    imageAlt: 'Illustrative photograph of a crispy vegetarian burger in a sesame brioche bun',
    isConfigured: true,
  },
  {
    id: 'sandwiches',
    name: 'Sandwiches',
    shortLabel: 'Sandwiches',
    description: 'Butter-toasted layered sandwiches served warm with melted cheese and crisp veggies.',
    image: '/images/menu/sandwich-grilled.jpg',
    imageAlt: 'Illustrative photograph of a diagonally cut toasted club grilled sandwich',
    isConfigured: true,
  },
  {
    id: 'fries',
    name: 'French Fries',
    shortLabel: 'Fries',
    description: 'Golden crisp fries — classic sea-salted or spiced and finished with cheese.',
    image: '/images/menu/fries-peri-peri.jpg',
    imageAlt: 'Illustrative photograph of peri-peri seasoned French fries with cheese drizzle',
    isConfigured: true,
  },
  {
    id: 'beverages',
    name: 'Beverages',
    shortLabel: 'Beverages',
    description: 'Chilled mocktails and refreshing cafe coolers crafted to pair with your plate.',
    image: '/images/menu/bev-mojito.jpg',
    imageAlt: 'Illustrative photograph of a tall glass of sparkling mint lime mojito',
    isConfigured: true,
  },
  {
    id: 'combos',
    name: 'Combos',
    shortLabel: 'Combos',
    description: 'Shareable table pairings designed for solo cravings, duos, and family evenings.',
    image: '/images/offers/combo-cafe.jpg',
    imageAlt: 'Illustrative photograph of a cafe table pairing with pizza and iced coffee',
    isConfigured: true,
  },
];
