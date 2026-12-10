export type MenuCategoryId =
  | 'signature-coffees'
  | 'cold-brews-matcha'
  | 'artisanal-bakes'
  | 'all-day-brunch';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategoryId;
  priceInr: number;
  description: string;
  notes: string;
  image: string;
  imageAlt: string;
  badge?: string;
  dietary?: string;
}

export interface SeatingVibe {
  id: string;
  label: string;
  detail: string;
}

export interface SampleReview {
  id: string;
  author: string;
  visitContext: string;
  quote: string;
  favoriteOrder: string;
}

export const CAFE_CONFIG = {
  brandName: 'Veranda Brews',
  demoTagline: 'Demo Showcase',
  subhead: 'Specialty Coffee, Slow-Fermented Sourdough & All-Day Kitchen',
  neighborhood: 'Indiranagar, 12th Main',
  city: 'Bengaluru',
  fullAddress: '100 Feet Road, 12th Main, Indiranagar, Bengaluru',
  hoursSummary: 'Open Today • 8:00 AM – 11:00 PM',
  openHoursDetail: [
    { days: 'Mon – Thu', time: '8:00 AM – 10:30 PM' },
    { days: 'Fri – Sun', time: '8:00 AM – 11:00 PM' },
  ],
  // Demo cafe's own WhatsApp number (used for customer menu orders & table reservations)
  whatsappNumber: '919800000000',
  instagramUrl: 'https://instagram.com',
  swiggyUrl: 'https://www.swiggy.com',
  zomatoUrl: 'https://www.zomato.com',
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=12th+Main+Indiranagar+Bengaluru',
};

// Your agency / creator contact details for "Customize This Showcase for Your Cafe" inquiries
export const AGENCY_CONTACT = {
  whatsappNumber: '917247093411',
  displayPhone: '+91 72470 93411',
  email: 'nandinii.gangrade@gmail.com',
};

export const MENU_CATEGORIES: { id: MenuCategoryId; label: string; count: number }[] = [
  { id: 'signature-coffees', label: 'Signature Coffees', count: 4 },
  { id: 'cold-brews-matcha', label: 'Cold Brews & Matcha', count: 4 },
  { id: 'artisanal-bakes', label: 'Artisanal Bakes', count: 4 },
  { id: 'all-day-brunch', label: 'All-Day Brunch', count: 4 },
];

export const MENU_ITEMS: MenuItem[] = [
  // Signature Coffees
  {
    id: 'chikmagalur-v60',
    name: 'Chikmagalur Estate V60 Pour-Over',
    category: 'signature-coffees',
    priceInr: 280,
    description:
      'Washed Ratnagiri single-estate lot hand-brewed to order with clean acidity and cocoa finish.',
    notes: 'Roasted Fig • Dark Cacao • Bergamot',
    image: '/images/photo-m61713103.jpg',
    imageAlt: 'Pour-over filter coffee dripping into a glass server on a precision scale',
    badge: 'Roaster Pick',
    dietary: 'Single Origin',
  },
  {
    id: 'velvet-cortado',
    name: 'Veranda Velvet Cortado',
    category: 'signature-coffees',
    priceInr: 240,
    description:
      'Double ristretto pulled at 9 bars with equal parts silky textured farm milk in stoneware.',
    notes: 'Toasted Hazelnut • Caramel • Silky Body',
    image: '/images/photo-m61716670.jpg',
    imageAlt: 'Double espresso running into a ceramic cup at the espresso bar',
    dietary: 'Oat Milk Option',
  },
  {
    id: 'jaggery-cinnamon-latte',
    name: 'Palm Jaggery & Ceylon Latte',
    category: 'signature-coffees',
    priceInr: 290,
    description:
      'House espresso folded with unrefined palm jaggery reduction and freshly grated Ceylon cinnamon.',
    notes: 'Warm Spice • Molasses • Espresso',
    image: '/images/photo-m61713362.jpg',
    imageAlt: 'Steamed milk poured gently into a latte cup',
    badge: 'House Favorite',
    dietary: 'Refined-Sugar Free',
  },
  {
    id: 'espresso-flight',
    name: 'Two-Origin Espresso Tasting',
    category: 'signature-coffees',
    priceInr: 360,
    description:
      'Side-by-side double espresso and piccolo pairing comparing natural and washed Malabar harvests.',
    notes: 'Stone Fruit • Honey • Dark Chocolate',
    image: '/images/photo-m28146075-960.jpg',
    imageAlt: 'Fresh espresso extracting into a small tasting glass',
    dietary: 'Barista Guided',
  },

  // Cold Brews & Matcha
  {
    id: 'ceremonial-uji-matcha',
    name: 'Iced Ceremonial Uji Matcha',
    category: 'cold-brews-matcha',
    priceInr: 340,
    description:
      'First-harvest stone-ground Kyoto green tea hand-whisked with bamboo chasen over barista oat milk.',
    notes: 'Umami • Sweet Cream • Clean Finish',
    image: '/images/matcha-coldbrew.jpg',
    imageAlt: 'Iced ceremonial matcha latte over oat milk beside cold brew coffee on a linen table',
    badge: 'Best Seller',
    dietary: 'Dairy-Free Oat',
  },
  {
    id: 'valencia-cold-brew',
    name: 'Valencia Orange 18-Hr Cold Brew',
    category: 'cold-brews-matcha',
    priceInr: 290,
    description:
      'Slow-steeped Araku Valley coarse grind poured over crystal ice with charred Valencia orange peel.',
    notes: 'Zesty Citrus • Cacao Nib • Crisp',
    image: '/images/photo-m61715560.jpg',
    imageAlt: 'Chilled black coffee served on a sunlit terrace table',
    dietary: 'Zero Sugar',
  },
  {
    id: 'cascara-espresso-tonic',
    name: 'Botanical Espresso Tonic',
    category: 'cold-brews-matcha',
    priceInr: 310,
    description:
      'Bright Ethiopian espresso floated over house quinine tonic, rosemary sprig, and dried grapefruit.',
    notes: 'Floral • Botanical • Effervescent',
    image: '/images/photo-m61714648-500.jpg',
    imageAlt: 'Espresso poured gently from a pitcher over a chilled glass',
    dietary: 'Vegan',
  },
  {
    id: 'salted-maple-matcha',
    name: 'Sea-Salt Maple Cream Matcha',
    category: 'cold-brews-matcha',
    priceInr: 370,
    description:
      'Iced Uji matcha crowned with lightly whipped flaky sea-salt maple microfoam.',
    notes: 'Velvet Cream • Salted Maple • Earthy',
    image: '/images/matcha-coldbrew.jpg',
    imageAlt: 'Layered iced matcha and cold brew glasses in warm morning light',
    dietary: 'Vegetarian',
  },

  // Artisanal Bakes
  {
    id: 'cultured-butter-croissant',
    name: '48-Hr Cultured Butter Croissant',
    category: 'artisanal-bakes',
    priceInr: 220,
    description:
      'Hand-laminated French pastry dough baked in small morning batches for crisp honeycomb layers.',
    notes: 'Cultured Butter • Honeyed Crumb',
    image: '/images/photo-f50763712-960.jpg',
    imageAlt: 'Flaky golden laminated croissant freshly baked',
    badge: 'Baked at 7 AM',
    dietary: 'Vegetarian',
  },
  {
    id: 'caraway-country-sourdough',
    name: 'Warm Country Rye & Caraway Loaf',
    category: 'artisanal-bakes',
    priceInr: 380,
    description:
      'Stone-hearth fermented 36-hour sourdough loaf served sliced warm with whipped herb butter.',
    notes: 'Toasted Caraway • Tangy Crust',
    image: '/images/photo-m33603672-1200.webp',
    imageAlt: 'Freshly baked caraway rye sourdough loaves inside a stone hearth oven',
    dietary: 'Natural Levain',
  },
  {
    id: 'cardamom-morning-knot',
    name: 'Malabar Cardamom Morning Knot',
    category: 'artisanal-bakes',
    priceInr: 240,
    description:
      'Twisted brioche dough brushed with brown-butter glaze and freshly crushed green cardamom.',
    notes: 'Green Cardamom • Brown Butter',
    image: '/images/photo-m37164269-1200.webp',
    imageAlt: 'Artisan dough resting in woven wicker proving baskets',
    badge: 'Warm Batch',
    dietary: 'Vegetarian',
  },
  {
    id: 'espresso-burnt-cheesecake',
    name: 'Espresso Basque Cheesecake',
    category: 'artisanal-bakes',
    priceInr: 350,
    description:
      'Caramelized crust with a molten cream-cheese center infused with single-origin espresso.',
    notes: 'Torched Caramel • Dark Roast Cream',
    image: '/images/photo-c166-960.jpg',
    imageAlt: 'Spiced cafe coffee paired with pastry in morning window light',
    dietary: 'Eggless Option',
  },

  // All-Day Brunch
  {
    id: 'whipped-ricotta-tartine',
    name: 'Heirloom Tomato & Ricotta Tartine',
    category: 'all-day-brunch',
    priceInr: 440,
    description:
      'Charred country sourdough layered with whipped lemon ricotta, blistered tomatoes, poached egg & basil oil.',
    notes: 'Charred Levain • Herb Oil • Bright Acid',
    image: '/images/brunch-tartine.jpg',
    imageAlt: 'Sourdough tartine topped with whipped ricotta, roasted tomatoes, and poached egg',
    badge: 'Chef Signature',
    dietary: 'High Protein',
  },
  {
    id: 'truffle-mushroom-brioche',
    name: 'Forest Mushroom & Gruyère Melt',
    category: 'all-day-brunch',
    priceInr: 460,
    description:
      'Thyme-roasted cremini and oyster mushrooms with aged Gruyère and caramelized shallots on house brioche.',
    notes: 'Thyme • Aged Gruyère • Umami',
    image: '/images/photo-m11317510-1200.webp',
    imageAlt: 'Stone hearth bakery oven with wooden baker peel and warm crust finish',
    dietary: 'Vegetarian',
  },
  {
    id: 'avocado-dukkah-toast',
    name: 'Smashed Avocado & Spiced Dukkah',
    category: 'all-day-brunch',
    priceInr: 420,
    description:
      'Seeded sourdough topped with lime-dressed avocado, toasted hazelnut dukkah, and pickled radish.',
    notes: 'Toasted Sesame • Cumin • Crisp Greens',
    image: '/images/brunch-tartine.jpg',
    imageAlt: 'Artisanal sourdough brunch plate with fresh herbs on ceramic stoneware',
    dietary: 'Vegan',
  },
  {
    id: 'granola-fig-bowl',
    name: 'Roasted Fig & Yogurt Granola Bowl',
    category: 'all-day-brunch',
    priceInr: 360,
    description:
      'House-toasted oat and almond clusters over strained Greek yogurt, wildflower honey, and fresh figs.',
    notes: 'Wild Honey • Toasted Oats • Fresh Fig',
    image: '/images/photo-m189498721.jpg',
    imageAlt: 'Fresh morning service tray carried along the wooden cafe bar',
    dietary: 'Gluten-Free Option',
  },
];

export const SIGNATURE_SHOWCASE_HIGHLIGHTS = [
  {
    step: '01',
    title: 'Single-Estate Chikmagalur Harvest',
    detail: '1,350m elevation shade-grown Arabica roasted in 12kg small batches every Tuesday morning.',
  },
  {
    step: '02',
    title: '93°C Precision Pour & 36-Hr Ferment',
    detail: 'Paired with naturally leavened sourdough pastries laminated with cultured Normandy-style butter.',
  },
  {
    step: '03',
    title: 'Zero Platform Markup Direct Ordering',
    detail: 'Guests scan, customize, and order straight to your cafe WhatsApp — saving 25–30% per ticket.',
  },
];

export const SEATING_VIBES: SeatingVibe[] = [
  {
    id: 'Indoor Cozy Nook',
    label: 'Indoor Cozy Nook',
    detail: 'Warm oak booths beside the espresso bar',
  },
  {
    id: 'Outdoor Patio',
    label: 'Outdoor Patio',
    detail: 'Sunlit shaded veranda surrounded by greens',
  },
  {
    id: 'Work-Friendly Corner',
    label: 'Work-Friendly Corner',
    detail: 'Quiet long table with power outlets & 300Mbps Wi-Fi',
  },
];

export const TIME_SLOTS = [
  '8:30 AM',
  '10:00 AM',
  '12:30 PM',
  '2:00 PM',
  '4:30 PM',
  '6:30 PM',
  '8:30 PM',
];

export const GALLERY_SHOTS = [
  {
    id: 'interior',
    src: '/images/veranda-interior.jpg',
    alt: 'Sunlit limewash veranda cafe interior with oak espresso bar and tall arched windows',
    aspect: 'aspect-[4/5]',
    speed: -24,
  },
  {
    id: 'roaster',
    src: '/images/photo-m147143963.jpg',
    alt: 'Freshly roasted specialty coffee beans cooling in the drum tray',
    aspect: 'aspect-[4/3]',
    speed: 20,
  },
  {
    id: 'tamping',
    src: '/images/photo-m187311853-1200.webp',
    alt: 'Barista hands tamping freshly ground espresso into a portafilter',
    aspect: 'aspect-square',
    speed: -16,
  },
  {
    id: 'beans-trier',
    src: '/images/photo-m147143894-1200.webp',
    alt: 'Coffee sample trier pulled from the roasting drum showing mid-roast beans',
    aspect: 'aspect-[4/3]',
    speed: 28,
  },
];

export const SAMPLE_REVIEWS: SampleReview[] = [
  {
    id: 'rev-1',
    author: 'Aarav Menon',
    visitContext: 'Sample Demo Review • Morning Regular',
    quote:
      'The Ratnagiri V60 has remarkable clarity, and being able to reorder our usual table brunch straight on WhatsApp without hunting through delivery apps saves us ten minutes every Sunday.',
    favoriteOrder: 'Chikmagalur V60 + Cultured Butter Croissant',
  },
  {
    id: 'rev-2',
    author: 'Meera Deshmukh',
    visitContext: 'Sample Demo Review • Patio Brunch',
    quote:
      'Warm sunlight on the veranda, zero rushed turnover, and the whipped ricotta tartine actually arrives crackling crisp. This site layout feels just like walking into the space.',
    favoriteOrder: 'Iced Uji Matcha + Heirloom Tomato Tartine',
  },
  {
    id: 'rev-3',
    author: 'Rohan Kulkarni',
    visitContext: 'Sample Demo Review • Remote Work Session',
    quote:
      'Reserved the work-friendly corner in two taps before leaving home. Fast Wi-Fi, calm acoustic playlist, and espresso that tastes consistent from 9 AM to evening.',
    favoriteOrder: 'Veranda Velvet Cortado + Cardamom Knot',
  },
];
