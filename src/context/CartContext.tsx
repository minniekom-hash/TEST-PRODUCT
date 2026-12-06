'use client';

import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { CartItem, Product } from '@/types';
import { products as allProducts, recommendedProducts, PROMO_CODES, FREE_SHIPPING_THRESHOLD } from '@/lib/data';

interface CartContextType {
  cart: CartItem[];
  addToCart: (productId: number, qty?: number) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, qty: number) => void;
  clearCart: () => void;
  cartCount: number;
  subtotal: number;
  total: number;
  shipping: number;
  discount: number;
  appliedPromo: string | null;
  promoType: 'percentage' | 'free_shipping' | null;
  promoValue: number;
  applyPromo: (code: string) => void;
  removePromo: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoType, setPromoType] = useState<'percentage' | 'free_shipping' | null>(null);
  const [promoValue, setPromoValue] = useState<number>(0);

  // Load cart from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedCart = localStorage.getItem('muja_cart');
      if (savedCart) {
        try {
          setCart(JSON.parse(savedCart));
        } catch {
          setCart([]);
        }
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('muja_cart', JSON.stringify(cart));
    }
  }, [cart]);

  const addToCart = useCallback((productId: number, qty = 1) => {
    const product = [...allProducts, ...recommendedProducts].find(p => p.id === productId);
    if (!product) return;

    setCart(prev => {
      const existing = prev.find(item => item.id === productId);
      if (existing) {
        return prev.map(item =>
          item.id === productId ? { ...item, qty: Math.min(item.qty + qty, 99) } : item
        );
      } else {
        return [...prev, { ...product, qty }];
      }
    });
  }, []);

  const removeFromCart = useCallback((productId: number) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId: number, qty: number) => {
    if (qty < 1) return;
    if (qty > 99) return;
    setCart(prev => prev.map(item =>
      item.id === productId ? { ...item, qty } : item
    ));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setAppliedPromo(null);
    setPromoType(null);
    setPromoValue(0);
  }, []);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = promoType === 'percentage' ? subtotal * promoValue : 0;
  const shipping = promoType === 'free_shipping' ? 0 : (subtotal - discount >= FREE_SHIPPING_THRESHOLD ? 0 : 50);
  const total = subtotal - discount + shipping;
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const applyPromo = useCallback((code: string) => {
    const upperCode = code.trim().toUpperCase();
    const promo = PROMO_CODES[upperCode];
    if (!promo) return;

    setAppliedPromo(upperCode);
    setPromoType(promo.type);
    setPromoValue(promo.value);
  }, []);

  const removePromo = useCallback(() => {
    setAppliedPromo(null);
    setPromoType(null);
    setPromoValue(0);
  }, []);

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartCount,
      subtotal,
      total,
      shipping,
      discount,
      appliedPromo,
      promoType,
      promoValue,
      applyPromo,
      removePromo
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}