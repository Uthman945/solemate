"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart";
import { formatCents } from "@/lib/format";

export default function CheckoutPage() {
  const { cart, subtotalCents, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const customer = Object.fromEntries(formData.entries());
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: cart.items, subtotalCents, customer }),
      });
      const data = await res.json();
      setOrderId(data.id);
      clearCart();
    } finally {
      setLoading(false);
    }
  }

  if (orderId) {
    return (
      <div className="space-y-4">
        <h1 className="text-3xl font-semibold">Thank you!</h1>
        <p className="text-foreground/70">Your order <span className="font-mono">{orderId}</span> has been placed.</p>
      </div>
    );
  }

  return (
    <div className="grid lg:grid-cols-[1fr_360px] gap-8 items-start">
      <form className="space-y-4" onSubmit={handleSubmit}>
        <h1 className="text-3xl font-semibold">Checkout</h1>
        <div className="grid sm:grid-cols-2 gap-4">
          <label className="block">
            <span className="text-sm">Name</span>
            <input className="mt-1 w-full border border-black/10 rounded-md px-3 py-2" name="name" required />
          </label>
          <label className="block">
            <span className="text-sm">Email</span>
            <input type="email" className="mt-1 w-full border border-black/10 rounded-md px-3 py-2" name="email" required />
          </label>
        </div>
        <label className="block">
          <span className="text-sm">Address line 1</span>
          <input className="mt-1 w-full border border-black/10 rounded-md px-3 py-2" name="addressLine1" required />
        </label>
        <label className="block">
          <span className="text-sm">Address line 2</span>
          <input className="mt-1 w-full border border-black/10 rounded-md px-3 py-2" name="addressLine2" />
        </label>
        <div className="grid sm:grid-cols-3 gap-4">
          <label className="block">
            <span className="text-sm">City</span>
            <input className="mt-1 w-full border border-black/10 rounded-md px-3 py-2" name="city" required />
          </label>
          <label className="block">
            <span className="text-sm">State</span>
            <input className="mt-1 w-full border border-black/10 rounded-md px-3 py-2" name="state" required />
          </label>
          <label className="block">
            <span className="text-sm">Postal Code</span>
            <input className="mt-1 w-full border border-black/10 rounded-md px-3 py-2" name="postalCode" required />
          </label>
        </div>
        <label className="block">
          <span className="text-sm">Country</span>
          <input className="mt-1 w-full border border-black/10 rounded-md px-3 py-2" name="country" required />
        </label>
        <button type="submit" disabled={loading} className="bg-brand text-white px-5 py-3 rounded-md">{loading ? "Placing order..." : "Place order"}</button>
      </form>

      <aside className="border border-black/10 rounded-lg p-4 space-y-2">
        <h2 className="text-xl font-semibold">Order Summary</h2>
        <div className="flex items-center justify-between">
          <span>Subtotal</span>
          <span className="font-medium">{formatCents(subtotalCents)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Shipping</span>
          <span className="font-medium">Calculated at checkout</span>
        </div>
      </aside>
    </div>
  );
}