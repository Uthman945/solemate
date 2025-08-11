import { NextResponse } from "next/server";
import type { Order } from "@/types";

export async function POST(req: Request) {
  const body = await req.json();
  const { items, subtotalCents, customer } = body;
  const shippingCents = 990;
  const order: Order = {
    id: `ord_${Math.random().toString(36).slice(2, 10)}`,
    createdAt: new Date().toISOString(),
    items,
    subtotalCents,
    shippingCents,
    totalCents: subtotalCents + shippingCents,
    customer,
  };
  return NextResponse.json(order);
}