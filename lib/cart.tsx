"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type CartItem = {
  id: string;
  productId: string;
  productName: string;
  category: string;
  mode: "individu" | "team";
  teamSize?: number;
  /** Numeric line total in IDR; null when the price is "to be announced". */
  lineTotal: number | null;
  priceLabel: { id: string; en: string };
  /** Full registration snapshot for later checkout (not rendered in the cart). */
  details?: unknown;
};

type CartValue = {
  items: CartItem[];
  count: number;
  subtotal: number;
  hasTBA: boolean;
  /** False until localStorage has been read (avoids SSR hydration flashes). */
  hydrated: boolean;
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartValue | null>(null);
const STORAGE_KEY = "brilientia-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {
      // ignore malformed storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, hydrated]);

  const addItem = (item: CartItem) => setItems((prev) => [...prev, item]);
  const removeItem = (id: string) =>
    setItems((prev) => prev.filter((i) => i.id !== id));
  const clear = () => setItems([]);

  const subtotal = items.reduce((sum, i) => sum + (i.lineTotal ?? 0), 0);
  const hasTBA = items.some((i) => i.lineTotal == null);

  return (
    <CartContext.Provider
      value={{
        items,
        count: items.length,
        subtotal,
        hasTBA,
        hydrated,
        addItem,
        removeItem,
        clear,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
