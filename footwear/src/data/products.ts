import { Product } from "@/types";

export const products: Product[] = [
  {
    id: "fw-001",
    slug: "aurora-runner",
    name: "Aurora Runner",
    description:
      "Lightweight performance runner with breathable knit and responsive foam for daily miles.",
    priceCents: 12900,
    images: ["/products/aurora-1.svg", "/products/aurora-2.svg"],
    colors: ["Black", "White", "Electric Blue"],
    sizes: ["7", "8", "9", "10", "11", "12"],
    tags: ["running", "men", "lightweight"],
    featured: true,
    stock: 42,
  },
  {
    id: "fw-002",
    slug: "nova-trail",
    name: "Nova Trail",
    description:
      "All-terrain trail shoe with rock plate and sticky rubber for confident grip.",
    priceCents: 14900,
    images: ["/products/nova-1.svg", "/products/nova-2.svg"],
    colors: ["Forest", "Sand"],
    sizes: ["6", "7", "8", "9", "10", "11"],
    tags: ["trail", "unisex", "outdoor"],
    featured: true,
    stock: 25,
  },
  {
    id: "fw-003",
    slug: "city-glide",
    name: "City Glide",
    description:
      "Sleek leather sneaker for everyday wear with cushioned insole for all-day comfort.",
    priceCents: 9900,
    images: ["/products/city-1.svg", "/products/city-2.svg"],
    colors: ["White", "Tan", "Navy"],
    sizes: ["5", "6", "7", "8", "9", "10"],
    tags: ["lifestyle", "women"],
    stock: 60,
  },
  {
    id: "fw-004",
    slug: "studio-flex",
    name: "Studio Flex",
    description:
      "Minimal training shoe with wide toe box and flexible sole for natural movement.",
    priceCents: 10900,
    images: ["/products/studio-1.svg", "/products/studio-2.svg"],
    colors: ["Charcoal", "Rose"],
    sizes: ["6", "7", "8", "9", "10", "11"],
    tags: ["training", "gym"],
    stock: 33,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}