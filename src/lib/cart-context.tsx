"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, type ReactNode } from "react";
import type { ProductId, Size } from "@/content/types";
import { getProduct } from "@/content/products";
import { sizeLabel } from "./format";

export const FREE_SHIPPING_THRESHOLD = 45;
const STORAGE_KEY = "kodo-cart-v1";

export interface CartItem {
  key: string;
  productId: ProductId;
  size: Size;
  qty: number;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  announcement: string;
  /** increments on every add — handy hook for the badge bump / fly-to-bag animation */
  addTick: number;
  hydrated: boolean;
}

type Action =
  | { type: "add"; productId: ProductId; size: Size; qty?: number }
  | { type: "remove"; key: string }
  | { type: "setQty"; key: string; qty: number }
  | { type: "open" }
  | { type: "close" }
  | { type: "hydrate"; items: CartItem[] }
  | { type: "clearAnnouncement" };

const MAX_QTY = 9;

function itemKey(productId: ProductId, size: Size) {
  return `${productId}__${size}`;
}

function reducer(state: CartState, action: Action): CartState {
  switch (action.type) {
    case "add": {
      const key = itemKey(action.productId, action.size);
      const qty = action.qty ?? 1;
      const exists = state.items.find((i) => i.key === key);
      const items = exists
        ? state.items.map((i) => (i.key === key ? { ...i, qty: Math.min(MAX_QTY, i.qty + qty) } : i))
        : [...state.items, { key, productId: action.productId, size: action.size, qty }];
      const p = getProduct(action.productId);
      return {
        ...state,
        items,
        addTick: state.addTick + 1,
        announcement: `${p.name} (${sizeLabel[action.size]}) added to your bag.`,
      };
    }
    case "remove": {
      const item = state.items.find((i) => i.key === action.key);
      return {
        ...state,
        items: state.items.filter((i) => i.key !== action.key),
        announcement: item ? `${getProduct(item.productId).name} removed from your bag.` : state.announcement,
      };
    }
    case "setQty": {
      if (action.qty < 1) return reducer(state, { type: "remove", key: action.key });
      const qty = Math.min(MAX_QTY, action.qty);
      return { ...state, items: state.items.map((i) => (i.key === action.key ? { ...i, qty } : i)) };
    }
    case "open":
      return { ...state, isOpen: true };
    case "close":
      return { ...state, isOpen: false };
    case "hydrate":
      return { ...state, items: action.items, hydrated: true };
    case "clearAnnouncement":
      return { ...state, announcement: "" };
  }
}

export function unitPrice(item: Pick<CartItem, "productId" | "size">): number {
  return getProduct(item.productId).prices[item.size];
}

interface CartContextValue {
  items: CartItem[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  addTick: number;
  add(productId: ProductId, size: Size, qty?: number): void;
  remove(key: string): void;
  setQty(key: string, qty: number): void;
  open(): void;
  close(): void;
}

const CartContext = createContext<CartContextValue | null>(null);

function isCartItem(v: unknown): v is CartItem {
  if (!v || typeof v !== "object") return false;
  const o = v as Record<string, unknown>;
  return typeof o.productId === "string" && (o.size === "250g" || o.size === "1kg") && typeof o.qty === "number";
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, {
    items: [],
    isOpen: false,
    announcement: "",
    addTick: 0,
    hydrated: false,
  });

  // restore from localStorage after mount (never during render → no hydration mismatch)
  useEffect(() => {
    let items: CartItem[] = [];
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          items = parsed.filter(isCartItem).flatMap((i) => {
            try {
              getProduct(i.productId).prices[i.size].toFixed(0);
              return [{ ...i, key: itemKey(i.productId, i.size), qty: Math.max(1, Math.min(MAX_QTY, i.qty)) }];
            } catch {
              return [];
            }
          });
        }
      }
    } catch {
      /* storage blocked — start empty */
    }
    dispatch({ type: "hydrate", items });
  }, []);

  useEffect(() => {
    if (!state.hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    } catch {
      /* ignore */
    }
  }, [state.items, state.hydrated]);

  const announceTimer = useRef<number | undefined>(undefined);
  useEffect(() => {
    if (!state.announcement) return;
    window.clearTimeout(announceTimer.current);
    announceTimer.current = window.setTimeout(() => dispatch({ type: "clearAnnouncement" }), 4000);
    return () => window.clearTimeout(announceTimer.current);
  }, [state.announcement]);

  const add = useCallback((productId: ProductId, size: Size, qty?: number) => dispatch({ type: "add", productId, size, qty }), []);
  const remove = useCallback((key: string) => dispatch({ type: "remove", key }), []);
  const setQty = useCallback((key: string, qty: number) => dispatch({ type: "setQty", key, qty }), []);
  const open = useCallback(() => dispatch({ type: "open" }), []);
  const close = useCallback(() => dispatch({ type: "close" }), []);

  const value = useMemo<CartContextValue>(() => {
    const count = state.items.reduce((n, i) => n + i.qty, 0);
    const subtotal = state.items.reduce((n, i) => n + i.qty * unitPrice(i), 0);
    return { items: state.items, count, subtotal, isOpen: state.isOpen, addTick: state.addTick, add, remove, setQty, open, close };
  }, [state.items, state.isOpen, state.addTick, add, remove, setQty, open, close]);

  return (
    <CartContext.Provider value={value}>
      {children}
      <p className="sr-only" aria-live="polite" role="status">
        {state.announcement}
      </p>
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
