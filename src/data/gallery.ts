import type { GalleryCategoryId, GalleryItem } from '../types';

export interface GalleryFilterOption {
  id: GalleryCategoryId;
  label: string;
}

export const galleryCategories: GalleryFilterOption[] = [
  { id: 'all', label: 'All' },
  { id: 'pizza', label: 'Pizza' },
  { id: 'burgers', label: 'Burgers' },
  { id: 'sandwiches', label: 'Sandwiches' },
  { id: 'beverages', label: 'Beverages' },
  { id: 'ambience', label: 'Cafe Ambience' },
  { id: 'moments', label: 'Special Moments' },
];

/**
 * Photography gallery catalogue.
 * All images currently bundled are illustrative editorial photographs matching
 * Narayani's brand palette. Replace each file in public/images/ with authentic
 * restaurant photographs supplied by the owner when ready.
 */
export const galleryItems: GalleryItem[] = [
  {
    id: 'gal-hero-margherita',
    title: 'Signature Margherita Bake',
    caption: 'Freshly baked crust, tomato sauce, mozzarella, and sweet basil.',
    category: 'pizza',
    image: '/images/hero/hero-pizza.jpg',
    imageAlt: 'Blistered Margherita pizza steaming on a dark wood serving board',
    isIllustrative: true,
  },
  {
    id: 'gal-classic-margherita',
    title: 'Hand-Tossed Margherita',
    caption: 'Prepared for crisp edges and a soft, airy centre.',
    category: 'pizza',
    image: '/images/menu/pizza-margherita.jpg',
    imageAlt: 'Classic Margherita pizza plated over warm cream linen',
    isIllustrative: true,
  },
  {
    id: 'gal-golden-corn',
    title: 'Golden Corn & Cheese',
    caption: 'Sweet golden corn layered beneath bubbling melted cheese.',
    category: 'pizza',
    image: '/images/menu/pizza-cheese-corn.jpg',
    imageAlt: 'Golden Corn and Cheese pizza resting on a wooden peel',
    isIllustrative: true,
  },
  {
    id: 'gal-oven-craft',
    title: 'Warm From the Deck Oven',
    caption: 'Rich aroma and golden blistering straight from the bake.',
    category: 'moments',
    image: '/images/gallery/gallery-oven.jpg',
    imageAlt: 'Pizza baking inside a warm glowing stone deck oven',
    isIllustrative: true,
  },
  {
    id: 'gal-cheese-pull',
    title: 'The First Slice Pull',
    caption: 'Warm, shareable slices crafted for friends and family tables.',
    category: 'moments',
    image: '/images/gallery/gallery-cheese-pull.jpg',
    imageAlt: 'Hand lifting a warm vegetarian pizza slice with melted mozzarella pull',
    isIllustrative: true,
  },
  {
    id: 'gal-cafe-interior',
    title: 'Warm Cafe Hospitality',
    caption: 'An illustrative mood of cream plaster, walnut wood, and warm lighting.',
    category: 'ambience',
    image: '/images/hero/cafe-story.jpg',
    imageAlt: 'Warm modern pizza cafe interior with crimson booths and glowing oven',
    isIllustrative: true,
  },
  {
    id: 'gal-table-corner',
    title: 'Afternoon Table Corner',
    caption: 'Pizza paired with a chilled glass of cafe coffee in natural light.',
    category: 'ambience',
    image: '/images/gallery/gallery-table.jpg',
    imageAlt: 'Sunlit cafe table with a pizza slice, iced cold coffee, and rosemary vase',
    isIllustrative: true,
  },
  {
    id: 'gal-crispy-burger',
    title: 'Crispy Classic Veg Burger',
    caption: 'Crunchy golden patty layered with crisp lettuce and creamy sauce.',
    category: 'burgers',
    image: '/images/menu/burger-crispy.jpg',
    imageAlt: 'Crispy vegetable burger stacked inside a glossy sesame brioche bun',
    isIllustrative: true,
  },
  {
    id: 'gal-paneer-burger',
    title: 'Grilled Paneer Burger',
    caption: 'Smoky grilled paneer paired with melted cheddar and crisp slaw.',
    category: 'burgers',
    image: '/images/menu/burger-paneer.jpg',
    imageAlt: 'Grilled paneer burger with melted cheddar and purple cabbage slaw',
    isIllustrative: true,
  },
  {
    id: 'gal-club-sandwich',
    title: 'Toasted Veg Club Sandwich',
    caption: 'Butter-toasted layers packed with crisp vegetables and green chutney.',
    category: 'sandwiches',
    image: '/images/menu/sandwich-grilled.jpg',
    imageAlt: 'Three-layer toasted club grilled sandwich cut diagonally on oak board',
    isIllustrative: true,
  },
  {
    id: 'gal-classic-fries',
    title: 'Classic Salted Fries',
    caption: 'Crisp golden potato fries paired beside rich tomato ketchup.',
    category: 'moments',
    image: '/images/menu/fries-classic.jpg',
    imageAlt: 'Bowl of golden classic salted French fries beside tomato ketchup',
    isIllustrative: true,
  },
  {
    id: 'gal-peri-peri-fries',
    title: 'Loaded Peri-Peri Fries',
    caption: 'Spiced sharing bowl drizzled with cheese sauce and jalapeños.',
    category: 'moments',
    image: '/images/menu/fries-peri-peri.jpg',
    imageAlt: 'Loaded peri-peri spiced French fries with cheese drizzle and jalapeños',
    isIllustrative: true,
  },
  {
    id: 'gal-virgin-mojito',
    title: 'Virgin Mint Lime Mojito',
    caption: 'Sparkling crushed-ice cooler brightened with fresh mint and lime.',
    category: 'beverages',
    image: '/images/menu/bev-mojito.jpg',
    imageAlt: 'Tall glass of sparkling virgin mint lime mojito cooler',
    isIllustrative: true,
  },
];
