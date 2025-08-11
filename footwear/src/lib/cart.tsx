"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Cart, CartItem, Product } from "@/types";
import { loadFromLocalStorage, saveToLocalStorage } from "@/lib/storage";

const CART_KEY = "footwear_cart_v1";

type CartContextValue = {
  cart: Cart;
  itemsCount: number;
  subtotalCents: number;
  addItem: (product: Product, options: { size: string; color: string; quantity?: number }) => void;
  updateItemQuantity: (productId: string, size: string, color: string, quantity: number) => void;
  removeItem: (productId: string, size: string, color: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Cart>(() => loadFromLocalStorage<Cart>(CART_KEY, { items: [] }));

  useEffect(() => {
    saveToLocalStorage(CART_KEY, cart);
  }, [cart]);

  const addItem = (product: Product, options: { size: string; color: string; quantity?: number }) => {
    const quantity = Math.max(1, options.quantity ?? 1);
    setCart((prev) => {
      const existingIndex = prev.items.findIndex(
        (i) => i.productId === product.id && i.size === options.size && i.color === options.color
      );
      let nextItems: CartItem[];
      if (existingIndex >= 0) {
        nextItems = [...prev.items];
        nextItems[existingIndex] = {
          ...nextItems[existingIndex],
          quantity: nextItems[existingIndex].quantity + quantity,
        };
      } else {
        const newItem: CartItem = {
          productId: product.id,
          name: product.name,
          slug: product.slug,
          priceCents: product.priceCents,
          image: product.images[0] ?? "/placeholder.png",
          size: options.size,
          color: options.color,
          quantity,
        };
        nextItems = [...prev.items, newItem];
      }
      return { items: nextItems };
    });
  };

  const updateItemQuantity = (
    productId: string,
    size: string,
    color: string,
    quantity: number
  ) => {
    setCart((prev) => {
      const nextItems = prev.items
        .map((i) =>
          i.productId === productId && i.size === size && i.color === color
            ? { ...i, quantity }
            : i
        )
        .filter((i) => i.quantity > 0);
      return { items: nextItems };
    });
  };

  const removeItem = (productId: string, size: string, color: string) => {
    setCart((prev) => ({
      items: prev.items.filter(
        (i) => !(i.productId === productId && i.size === size && i.color === color)
      ),
    }));
  };

  const clearCart = () => setCart({ items: [] });

  const subtotalCents = useMemo(
    () => cart.items.reduce((sum, i) => sum + i.priceCents * i.quantity, 0),
    [cart]
  );

  const value: CartContextValue = {
    cart,
    itemsCount: cart.items.reduce((sum, i) => sum + i.quantity, 0),
    subtotalCents,
    addItem,
    updateItemQuantity,
    removeItem,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}