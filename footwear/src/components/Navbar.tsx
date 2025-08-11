"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";

export default function Navbar() {
  const { itemsCount } = useCart();
  return (
    <header className="border-b border-black/10 bg-background sticky top-0 z-40">
      <nav className="container flex items-center h-16 justify-between">
        <Link href="/" className="text-xl font-semibold text-brand">
          Sole & Ember
        </Link>
        <div className="flex items-center gap-6">
          <Link href="/products" className="hover:underline">
            Shop
          </Link>
          <Link href="/cart" className="relative">
            Cart
            <span className="ml-2 inline-flex items-center justify-center text-xs rounded-full bg-accent text-accent-foreground px-2 py-0.5">
              {itemsCount}
            </span>
          </Link>
        </div>
      </nav>
    </header>
  );
}