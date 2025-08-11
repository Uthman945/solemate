import Link from "next/link";
import Image from "next/image";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";

export default function Home() {
  const featured = products.filter((p) => p.featured);

  return (
    <div className="space-y-12">
      <section className="grid lg:grid-cols-2 gap-8 items-center">
        <div className="space-y-6">
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">
            Move lighter. Grip stronger. Look sharper.
          </h1>
          <p className="text-foreground/70 text-lg">
            Meet Sole & Ember — performance-driven footwear crafted for daily miles, weekend trails,
            and city tempo. Designed to move with you.
          </p>
          <div className="flex gap-4">
            <Link href="/products" className="bg-accent text-accent-foreground px-5 py-3 rounded-md font-medium">
              Shop collection
            </Link>
            <a href="#featured" className="px-5 py-3 rounded-md border border-black/10">Featured</a>
          </div>
        </div>
        <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-muted">
          <Image src="/hero.svg" alt="Sole & Ember footwear" fill className="object-cover" />
        </div>
      </section>

      <section id="featured" className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Featured</h2>
          <Link href="/products" className="text-sm underline">View all</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
