import Link from "next/link";
import Image from "next/image";
import { Product } from "@/types";
import { formatCents } from "@/lib/format";

export default function ProductCard({ product }: { product: Product }) {
  const image = product.images[0] ?? "/placeholder.png";
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group rounded-lg overflow-hidden border border-black/10 hover:shadow-md transition-shadow bg-white"
    >
      <div className="relative aspect-square bg-muted">
        <Image src={image} alt={product.name} fill className="object-cover" />
      </div>
      <div className="p-4 flex items-center justify-between">
        <div>
          <h3 className="font-medium group-hover:underline">{product.name}</h3>
          <p className="text-sm text-foreground/70">{product.colors[0]}</p>
        </div>
        <span className="text-brand font-semibold">{formatCents(product.priceCents)}</span>
      </div>
    </Link>
  );
}