"use client";

import Image from "next/image";
import { useState } from "react";
import { Product } from "@/types";
import { formatCents } from "@/lib/format";
import QuantityInput from "@/components/QuantityInput";
import { useCart } from "@/lib/cart";

export default function ProductDetails({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [size, setSize] = useState(product.sizes[0]);
  const [color, setColor] = useState(product.colors[0]);
  const [qty, setQty] = useState(1);

  const image = product.images[0] ?? "/placeholder.png";

  return (
    <div className="grid lg:grid-cols-2 gap-8 items-start">
      <div className="relative aspect-square rounded-lg overflow-hidden bg-muted">
        <Image src={image} alt={product.name} fill className="object-cover" />
      </div>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-semibold">{product.name}</h1>
          <p className="text-foreground/70">{formatCents(product.priceCents)}</p>
        </div>
        <p className="text-foreground/80">{product.description}</p>

        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-medium mb-2">Color</h3>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={`px-3 py-1.5 rounded-md border text-sm ${
                    color === c ? "bg-accent text-accent-foreground" : "border-black/10"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-medium mb-2">Size</h3>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`px-3 py-1.5 rounded-md border text-sm ${
                    size === s ? "bg-accent text-accent-foreground" : "border-black/10"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <QuantityInput value={qty} onChange={setQty} />
          <button
            className="bg-brand text-white px-5 py-3 rounded-md"
            onClick={() => addItem(product, { size, color, quantity: qty })}
          >
            Add to cart
          </button>
        </div>

        <div className="text-sm text-foreground/70">In stock: {product.stock}</div>
      </div>
    </div>
  );
}