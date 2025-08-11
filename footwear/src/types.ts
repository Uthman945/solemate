export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  priceCents: number;
  images: string[];
  colors: string[];
  sizes: string[];
  tags: string[];
  featured?: boolean;
  stock: number;
};

export type CartItem = {
  productId: string;
  name: string;
  slug: string;
  priceCents: number;
  image: string;
  size: string;
  color: string;
  quantity: number;
};

export type Cart = {
  items: CartItem[];
};

export type Order = {
  id: string;
  createdAt: string;
  items: CartItem[];
  subtotalCents: number;
  shippingCents: number;
  totalCents: number;
  customer: {
    name: string;
    email: string;
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
};