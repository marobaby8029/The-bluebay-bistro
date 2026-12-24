export type MenuCategory = 'individual' | 'catering';
export type MenuFilterTab = 'all' | MenuCategory;
export type FulfillmentMethod = 'pickup' | 'delivery';
export type SpiceLevel = 'Mild' | 'Medium' | 'Authentic Hot';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  priceCad: number;
  servingSize: string;
  tag: string;
  description: string;
  imagePath: string;
  imageAlt: string;
  requiresAdvanceNotice?: boolean;
}

export interface CartItem {
  dishId: string;
  quantity: number;
}

export interface OrderReceipt {
  orderNumber: string;
  placedAt: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  fulfillmentMethod: FulfillmentMethod;
  deliveryAddress?: string;
  spiceLevel: SpiceLevel;
  kitchenNotes?: string;
  items: Array<{
    dishId: string;
    name: string;
    servingSize: string;
    unitPrice: number;
    quantity: number;
    lineTotal: number;
  }>;
  subtotal: number;
  deliveryFee: number;
  hst: number;
  total: number;
  hasAdvanceNoticeItems: boolean;
}

export const ONTARIO_HST_RATE = 0.13;
export const LONDON_DELIVERY_FEE = 8.0;

export const SPICE_LEVELS: Array<{
  level: SpiceLevel;
  detail: string;
}> = [
  { level: 'Mild', detail: 'Gentle warmth, family-friendly' },
  { level: 'Medium', detail: 'Balanced pepper kick' },
  { level: 'Authentic Hot', detail: 'Traditional scotch bonnet heat' },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'meatpies',
    name: 'Meatpies',
    category: 'individual',
    priceCad: 5.0,
    servingSize: 'Pastry',
    tag: 'Fresh Pastry',
    description:
      'Golden, flaky buttery pastry pockets generously stuffed with seasoned minced beef, diced potatoes, and carrots.',
    imagePath: '/assets/aistudio/IMG-20261224-WA0040_b86a93cf.jpg',
    imageAlt: 'Tray of freshly baked golden flaky Nigerian meatpies',
  },
  {
    id: 'plantain-ponmo',
    name: 'Plantain and Ponmo Sauce',
    category: 'individual',
    priceCad: 20.0,
    servingSize: 'Single Plate',
    tag: 'Signature Plate',
    description:
      'Sweet caramelized fried plantains served alongside tender braised cow skin simmered in a rich, aromatic bell pepper and habanero sauce.',
    imagePath: '/assets/aistudio/IMG-20261224-WA0048_5abc0543.jpg',
    imageAlt: 'Plated plantain served alongside rich peppered ponmo sauce',
  },
  {
    id: 'yam-egg-sauce',
    name: 'Yam and Egg Sauce',
    category: 'individual',
    priceCad: 25.0,
    servingSize: 'Single Plate',
    tag: 'Classic Comfort',
    description:
      'Fluffy boiled white yam slices paired with a savory, Nigerian-style sautéed tomato, onion, and scotch bonnet egg scramble.',
    imagePath: '/assets/aistudio/IMG-20261224-WA0041_841d2afa.jpg',
    imageAlt: 'Boiled white yam served with Nigerian sautéed tomato and pepper egg sauce',
  },
  {
    id: 'ayamase-rice',
    name: 'Ayamase Sauce and Rice',
    category: 'individual',
    priceCad: 30.0,
    servingSize: 'Single Plate',
    tag: "Chef's Special",
    description:
      'Traditional green bell pepper designer stew infused with locust beans (iru) and assorted meats, served over steamed white rice.',
    imagePath: '/assets/aistudio/IMG-20261224-WA0047_e76ca7db.jpg',
    imageAlt: 'Ayamase green pepper designer stew with assorted meats, eggs, steamed white rice, and fried plantains',
  },
  {
    id: 'plantain-snail',
    name: 'Plantain and Snail',
    category: 'individual',
    priceCad: 35.0,
    servingSize: 'Single Plate',
    tag: 'Delicacy',
    description:
      'Crispy sweet fried plantains accompanied by jumbo African land snails sautéed in a fiery, richly spiced pepper-onion reduction.',
    imagePath: '/assets/aistudio/IMG-20261224-WA0042_dd4c0796.jpg',
    imageAlt: 'Sweet fried plantains paired with spiced peppered jumbo snails and red onions',
  },
  {
    id: 'jollof-spaghetti-bowl',
    name: 'Jollof Spaghetti and Meatballs (Bowl)',
    category: 'catering',
    priceCad: 100.0,
    servingSize: 'Party Bowl',
    tag: 'Party Bowl',
    description:
      'Smoky, party-style spiced tomato spaghetti tossed with juicy, herb-seasoned beef meatballs. Ideal for group gatherings.',
    imagePath: '/assets/aistudio/IMG-20261224-WA0046_db819c86.jpg',
    imageAlt: 'Large party bowl of Nigerian Jollof spaghetti with meatballs, sweet peppers, and scallions',
    requiresAdvanceNotice: true,
  },
  {
    id: 'peppered-chicken-tray',
    name: 'Peppered Chicken (Tray)',
    category: 'catering',
    priceCad: 120.0,
    servingSize: 'Catering Tray',
    tag: 'Catering Tray',
    description:
      'Succulent, deeply seasoned chicken pieces roasted and glazed in a bold, sticky scotch bonnet and bell pepper sauce.',
    imagePath: '/assets/aistudio/IMG-20261224-WA0045_c3759dd4.jpg',
    imageAlt: 'Full catering tray of glazed peppered chicken garnished with red and green bell peppers',
    requiresAdvanceNotice: true,
  },
  {
    id: 'jollof-rice-chicken-tray',
    name: 'Jollof Rice and Chicken (Large Tray)',
    category: 'catering',
    priceCad: 130.0,
    servingSize: 'Large Tray',
    tag: 'Crowd Favorite',
    description:
      'Authentic firewood-style smoky Nigerian Jollof rice served with tender, spiced roasted chicken.',
    imagePath: '/assets/aistudio/IMG-20261224-WA0044_9d296ab4.jpg',
    imageAlt: 'Large catering tray of smoky firewood-style Nigerian Jollof rice topped with roasted chicken',
    requiresAdvanceNotice: true,
  },
  {
    id: 'asun-rice-tray',
    name: 'Asun Rice (Large Tray)',
    category: 'catering',
    priceCad: 150.0,
    servingSize: 'Large Tray',
    tag: 'Premium Tray',
    description:
      'Fragrant rice infused with smoky, charcoal-roasted peppered goat meat (Asun), caramelized onions, and habanero heat.',
    imagePath: '/assets/aistudio/IMG-20261224-WA0039_403523d2.jpg',
    imageAlt: 'Large catering tray of fragrant Asun rice packed with charcoal-roasted peppered goat meat',
    requiresAdvanceNotice: true,
  },
];

export const HERO_COLLAGE_IMAGES = [
  {
    src: '/assets/aistudio/IMG-20261224-WA0043_6e539afd.jpg',
    alt: 'Smoky Nigerian Jollof rice plated with spiced roasted chicken drumsticks and sweet fried plantain',
    caption: 'Smoky Jollof & Roasted Chicken',
  },
  {
    src: '/assets/aistudio/IMG-20261224-WA0039_403523d2.jpg',
    alt: 'Large catering tray of Asun Rice loaded with charcoal-roasted peppered goat meat',
    caption: 'Asun Rice Catering Tray',
  },
  {
    src: '/assets/aistudio/IMG-20261224-WA0047_e76ca7db.jpg',
    alt: 'Ayamase designer green pepper stew with assorted meats, white rice, and skewered plantains',
    caption: 'Ayamase Sauce & Rice',
  },
  {
    src: '/assets/aistudio/IMG-20261224-WA0040_b86a93cf.jpg',
    alt: 'Freshly baked golden Nigerian meatpies',
    caption: 'Golden Flaky Meatpies',
  },
  {
    src: '/assets/aistudio/IMG-20261224-WA0042_dd4c0796.jpg',
    alt: 'Crispy fried plantains with spiced jumbo African land snails',
    caption: 'Plantain & Peppered Snail',
  },
  {
    src: '/assets/aistudio/IMG-20261224-WA0045_c3759dd4.jpg',
    alt: 'Peppered chicken catering tray with sliced bell peppers',
    caption: 'Peppered Chicken Tray',
  },
];

export const STORY_FEATURE_IMAGE = {
  src: '/assets/aistudio/IMG-20261224-WA0043_6e539afd.jpg',
  alt: 'Signature plated smoky Nigerian Jollof rice with roasted chicken and caramelized plantains from The Bluebay Bistro',
};

export const OPERATING_HOURS = [
  { day: 'Monday', hours: 'Closed (Pre-Booked Catering Only)' },
  { day: 'Tuesday – Thursday', hours: '11:30 AM – 8:30 PM' },
  { day: 'Friday – Saturday', hours: '11:30 AM – 10:00 PM' },
  { day: 'Sunday', hours: '12:30 PM – 8:00 PM' },
];

export function formatCad(amount: number): string {
  return `$${amount.toFixed(2)}`;
}
