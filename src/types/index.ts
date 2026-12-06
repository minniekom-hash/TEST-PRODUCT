export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  image: string;
  badge: string;
  description: string;
  features?: string[];
}

export interface CartItem extends Product {
  qty: number;
}

export interface PromoCode {
  code: string;
  type: 'percentage' | 'free_shipping';
  value: number;
}