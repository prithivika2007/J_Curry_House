import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { ORDER_CONFIG as C } from "@/data/orderConfig";
import { findItem } from "@/lib/catalog";
import { createOrder } from "@/lib/orderStore";
import type { Order } from "@/types/order";

const fail = (msg: string, status = 400) =>
  NextResponse.json({ error: msg }, { status });

export async function POST(req: Request) {
  let body: any;
  try {
    body = await req.json();
  } catch {
    return fail("Invalid request");
  }

  const { type, branchId, customer, items, paymentMethod } = body;

  if (type !== "takeaway" && type !== "delivery") return fail("Invalid order type");
  if (!branchId) return fail("Select a branch");
  if (!C.paymentMethods.includes(paymentMethod)) return fail("Invalid payment method");
  if (!customer?.name?.trim()) return fail("Name is required");
  if (!/^[6-9]\d{9}$/.test(customer?.phone ?? "")) return fail("Enter a valid 10-digit phone number");
  if (type === "delivery" && !customer?.address?.trim()) return fail("Address is required for delivery");
  if (!Array.isArray(items) || items.length === 0) return fail("Your bag is empty");

  let subtotal = 0;
  const lines = [];
  for (const line of items) {
    const found = findItem(line.id);
    if (!found) return fail(`Item not found: ${line.id}`);
    const qty = Math.min(Math.max(parseInt(line.qty) || 1, 1), 50);
    lines.push({ id: found.id, name: found.name, unitPrice: found.price, qty });
    subtotal += found.price * qty;
  }

  if (subtotal < C.minOrderValue) return fail(`Minimum order is ₹${C.minOrderValue}`);

  const deliveryFee =
    type === "delivery" && subtotal < C.delivery.freeAbove ? C.delivery.fee : 0;

  const order: Order = {
    id: "JC-" + randomUUID().slice(0, 6).toUpperCase(),
    createdAt: new Date().toISOString(),
    status: "pending",
    type,
    branchId,
    customer: {
      name: customer.name.trim(),
      phone: customer.phone,
      address: customer.address?.trim(),
      notes: customer.notes?.trim(),
    },
    items: lines,
    subtotal,
    deliveryFee,
    total: subtotal + deliveryFee,
    paymentMethod,
    paymentStatus: "unpaid",
  };

  await createOrder(order);
  return NextResponse.json({ orderId: order.id, total: order.total }, { status: 201 });
}