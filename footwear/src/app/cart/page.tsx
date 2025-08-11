"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/lib/cart";
import { formatCents } from "@/lib/format";
import QuantityInput from "@/components/QuantityInput";

export default function CartPage() {
  const { cart, subtotalCents, updateItemQuantity, removeItem, clearCart } = useCart();

  if (cart.items.length === 0) {
    return (
      <div className="space-y-6 text-center">
        <h1 className="text-3xl font-semibold">Your cart is empty</h1>
        <Link href="/products" className="underline">Continue shopping</Link>
      </div>
    );
  }

  return (
    <div className="grid lg:grid-cols-[1fr_360px] gap-8 items-start">
      <div className="space-y-4">
        <h1 className="text-3xl font-semibold">Your Cart</h1>
        <ul className="divide-y divide-black/10 border-y border-black/10">
          {cart.items.map((item) => (
            <li key={`${item.productId}-${item.size}-${item.color}`} className="py-4 flex gap-4">
              <div className="relative w-24 h-24 rounded-md overflow-hidden bg-muted flex-shrink-0">
                <Image src={item.image} alt={item.name} fill className="object-cover" />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-medium">
                      <Link href={`/products/${item.slug}`} className="hover:underline">
                        {item.name}
                      </Link>
                    </h3>
                    <div className="text-sm text-foreground/70">{item.color} — {item.size}</div>
                  </div>
                  <div className="font-medium">{formatCents(item.priceCents)}</div>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <QuantityInput
                    value={item.quantity}
                    onChange={(q) => updateItemQuantity(item.productId, item.size, item.color, q)}
                  />
                  <button
                    className="text-sm text-red-600 hover:underline"
                    onClick={() => removeItem(item.productId, item.size, item.color)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <button className="text-sm underline" onClick={clearCart}>Clear cart</button>
      </div>
      <aside className="border border-black/10 rounded-lg p-4 space-y-4">
        <h2 className="text-xl font-semibold">Summary</h2>
        <div className="flex items-center justify-between">
          <span>Subtotal</span>
          <span className="font-medium">{formatCents(subtotalCents)}</span>
        </div>
        <p className="text-sm text-foreground/70">Shipping and taxes calculated at checkout.</p>
        <Link href="/checkout" className="block text-center bg-brand text-white px-5 py-3 rounded-md">Checkout</Link>
      </aside>
    </div>
  );
}