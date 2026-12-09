'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { effectiveUnitPricePaise, type BulkDiscountTier } from '@/lib/shop/money';

export type CartItem = {
  productId: number;
  slug: string;
  name: string;
  imageUrl: string;
  pricePaise: number;
  currency: string;
  quantity: number;
  stock: number | null;
  selectedOptions?: Record<string, string>;
  bulkDiscounts?: BulkDiscountTier[];
};

type CartContextValue = {
  items: CartItem[];
  count: number;
  subtotalPaise: number;
  addItem: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void;
  setQuantity: (productId: number, selectedOptions: Record<string, string> | undefined, quantity: number) => void;
  removeItem: (productId: number, selectedOptions?: Record<string, string>) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = 'gi-shop-cart';

/** Identifies one cart line — same product with different chosen options are separate lines. */
export function cartLineKey(item: { productId: number; selectedOptions?: Record<string, string> }): string {
  const options = item.selectedOptions ?? {};
  const optionsPart = Object.entries(options)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => `${k}:${v}`)
    .join('|');
  return `${item.productId}::${optionsPart}`;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}

export default function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync of persisted cart state after mount, not a cascading-render loop
      if (raw) setItems(JSON.parse(raw));
    } catch {
      // ignore corrupt/unavailable storage — cart just starts empty
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, hydrated]);

  const addItem = useCallback((item: Omit<CartItem, 'quantity'>, quantity: number = 1) => {
    setItems((current) => {
      const key = cartLineKey(item);
      const existing = current.find((i) => cartLineKey(i) === key);
      const cap = item.stock === null ? Infinity : item.stock;
      if (existing) {
        const nextQty = Math.min(existing.quantity + quantity, cap);
        return current.map((i) => (cartLineKey(i) === key ? { ...i, quantity: nextQty } : i));
      }
      return [...current, { ...item, quantity: Math.min(quantity, cap) }];
    });
  }, []);

  const setQuantity = useCallback((productId: number, selectedOptions: Record<string, string> | undefined, quantity: number) => {
    const key = cartLineKey({ productId, selectedOptions });
    setItems((current) =>
      current
        .map((i) => {
          if (cartLineKey(i) !== key) return i;
          const cap = i.stock === null ? Infinity : i.stock;
          return { ...i, quantity: Math.max(1, Math.min(quantity, cap)) };
        })
        .filter((i) => i.quantity > 0),
    );
  }, []);

  const removeItem = useCallback((productId: number, selectedOptions?: Record<string, string>) => {
    const key = cartLineKey({ productId, selectedOptions });
    setItems((current) => current.filter((i) => cartLineKey(i) !== key));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const count = useMemo(() => items.reduce((sum, i) => sum + i.quantity, 0), [items]);
  const subtotalPaise = useMemo(
    () => items.reduce((sum, i) => sum + effectiveUnitPricePaise(i.pricePaise, i.quantity, i.bulkDiscounts ?? []) * i.quantity, 0),
    [items],
  );

  const value = useMemo(
    () => ({ items, count, subtotalPaise, addItem, setQuantity, removeItem, clear }),
    [items, count, subtotalPaise, addItem, setQuantity, removeItem, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
