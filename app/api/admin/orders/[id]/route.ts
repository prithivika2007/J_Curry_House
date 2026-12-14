import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/adminAuth";
import { updateOrderStatus } from "@/lib/orderStore";
import type { OrderStatus } from "@/types/order";

const VALID: OrderStatus[] = [
  "pending", "accepted", "preparing", "ready",
  "out_for_delivery", "completed", "rejected", "cancelled",
];

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  const { status } = await req.json();
  if (!VALID.includes(status)) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }
  const order = await updateOrderStatus(id, status);
  if (!order) return NextResponse.json({ error: "Order not found" }, { status: 404 });
  return NextResponse.json({ order });
}