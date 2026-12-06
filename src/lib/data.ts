import { Product } from '@/types';

export const products: Product[] = [
  {
    id: 1,
    name: 'Crispy Coconut Rolls (Original)',
    category: 'Signature Rolls',
    price: 12.99,
    originalPrice: 15.99,
    image: 'https://images.unsplash.com/photo-1621263764928-dce2e37f2b85?w=400&h=400&fit=crop&crop=center',
    badge: 'Best Seller',
    description: 'Our classic crispy coconut rolls made from 100% fresh Thai coconut meat. Light, crunchy, and naturally sweet with no added preservatives.',
    features: ['Gluten-free', 'Vegan', 'No added sugar', 'Non-GMO']
  },
  {
    id: 2,
    name: 'Crispy Coconut Rolls (Taro)',
    category: 'Signature Rolls',
    price: 13.99,
    originalPrice: 16.99,
    image: 'https://images.unsplash.com/photo-1586985289071-5df3426a2565?w=400&h=400&fit=crop&crop=center',
    badge: 'New',
    description: 'A delightful twist on our classic rolls - infused with premium purple taro for a unique flavor and beautiful natural color.',
    features: ['Gluten-free', 'Vegan', 'Natural color', 'Rich in fiber']
  },
  {
    id: 3,
    name: 'Coconut Chips Set',
    category: 'Healthy Snacks',
    price: 18.99,
    originalPrice: 22.99,
    image: 'https://images.unsplash.com/photo-1599788741834-5c3e2a3b8b5b?w=400&h=400&fit=crop&crop=center',
    badge: 'Value Pack',
    description: 'Three delicious flavors in one set: Original, Sea Salt, and Chili Lime. Perfect for snacking, topping, or gifting.',
    features: ['3 flavors included', 'Keto-friendly', 'High fiber', 'Resealable bags']
  },
  {
    id: 4,
    name: 'Kunna Coconut Cups',
    category: 'Premium Desserts',
    price: 24.99,
    originalPrice: 29.99,
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=400&fit=crop&crop=center',
    badge: 'Premium',
    description: 'Traditional Thai coconut custard cups steamed in real coconut shells. Creamy, aromatic, and authentically delicious.',
    features: ['Authentic recipe', 'Steamed in coconut', 'No artificial colors', 'Ready to eat']
  },
  {
    id: 5,
    name: 'Kunna Coconut Waffles',
    category: 'Premium Desserts',
    price: 19.99,
    originalPrice: 23.99,
    image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=400&h=400&fit=crop&crop=center',
    badge: 'Popular',
    description: 'Crispy on the outside, soft on the inside. Made with fresh coconut milk and a hint of pandan for that authentic Thai flavor.',
    features: ['Fresh coconut milk', 'Pandan infused', 'Crispy texture', 'Individually wrapped']
  },
  {
    id: 6,
    name: 'MUJA Gift Collection',
    category: 'Gift Sets',
    price: 49.99,
    originalPrice: 59.99,
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=400&h=400&fit=crop&crop=center',
    badge: 'Gift Ready',
    description: 'Curated selection of our best products in a beautiful gift box. Perfect for any occasion - birthdays, holidays, or corporate gifts.',
    features: ['5 products included', 'Premium packaging', 'Custom message card', 'Free shipping']
  }
];

export const recommendedProducts: Product[] = [
  {
    id: 7,
    name: 'Coconut Water Powder',
    category: 'Drinks',
    price: 9.99,
    image: 'https://images.unsplash.com/photo-1553530666-ba11a7d3a357?w=400&h=400&fit=crop&crop=center',
    badge: 'New',
    description: 'Instant coconut water powder - just add water for fresh coconut taste anywhere.'
  },
  {
    id: 8,
    name: 'Coconut Sugar',
    category: 'Pantry',
    price: 7.99,
    image: 'https://images.unsplash.com/photo-1584030373213-2b1b4b3b8b5b?w=400&h=400&fit=crop&crop=center',
    badge: 'Organic',
    description: 'Natural low-glycemic sweetener from coconut blossoms. Perfect for baking and beverages.'
  },
  {
    id: 9,
    name: 'Coconut Oil (Cold Pressed)',
    category: 'Pantry',
    price: 15.99,
    image: 'https://images.unsplash.com/photo-1474939534516-2d2f4b3b8b5b?w=400&h=400&fit=crop&crop=center',
    badge: 'Premium',
    description: '100% pure cold-pressed coconut oil. Perfect for cooking, baking, and beauty routines.'
  },
  {
    id: 10,
    name: 'Coconut Flour',
    category: 'Baking',
    price: 8.99,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=400&fit=crop&crop=center',
    badge: 'Gluten-Free',
    description: 'High-fiber, low-carb flour alternative. Perfect for keto and gluten-free baking.'
  }
];

export const features = [
  {
    icon: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>',
    title: 'Premium Quality',
    text: 'Hand-selected coconuts from sustainable Thai farms, ensuring the highest quality in every bite.'
  },
  {
    icon: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M8 14s1.5 2 4 2 4-2 4-2"></path><line x1="9" y1="9" x2="9.01" y2="9"></line><line x1="15" y1="9" x2="15.01" y2="9"></line></svg>',
    title: '100% Natural',
    text: 'No artificial preservatives, colors, or flavors. Just pure coconut goodness from nature.'
  },
  {
    icon: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>',
    title: 'Fast Shipping',
    text: 'Worldwide delivery with temperature-controlled packaging to ensure freshness upon arrival.'
  },
  {
    icon: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>',
    title: 'Sustainable',
    text: 'Eco-friendly packaging and fair trade practices supporting local Thai farming communities.'
  }
];

export const testimonials = [
  { text: 'Absolutely delicious! The coconut rolls are my new favorite snack. You can taste the freshness and quality in every bite.', author: 'Sarah M.', location: 'Sydney, Australia', stars: 5 },
  { text: 'The Kunna coconut cups brought back childhood memories. Authentic taste, perfect texture. Will definitely order again!', author: 'James K.', location: 'Bangkok, Thailand', stars: 5 },
  { text: 'Gifted the collection to my clients and they loved it. Beautiful packaging, amazing products. Great service too!', author: 'Emily R.', location: 'London, UK', stars: 5 },
  { text: 'Finally found coconut chips that aren\'t overly sweet. The chili lime flavor is incredible. Healthy snacking made delicious!', author: 'David L.', location: 'Los Angeles, USA', stars: 5 },
  { text: 'As someone with gluten intolerance, it\'s hard to find good snacks. MUJA products are a game changer - safe and tasty!', author: 'Maria S.', location: 'Toronto, Canada', stars: 5 }
];

export const PROMO_CODES: Record<string, { type: 'percentage' | 'free_shipping'; value: number }> = {
  'WELCOME10': { type: 'percentage', value: 0.1 },
  'MUJA20': { type: 'percentage', value: 0.2 },
  'FREESHIP': { type: 'free_shipping', value: 0 }
};

export const FREE_SHIPPING_THRESHOLD = 500; // THB
export const SHIPPING_COST = 50; // THB