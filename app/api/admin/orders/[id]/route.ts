import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/adminAuth";
import { listOrders, updateOrderStatus } from "@/lib/orderStore";
import type { OrderStatus } from "@/types/order";

const VALID: OrderStatus[] = [
  "pending",
  "accepted",
  "preparing",
  "ready",
  "out_for_delivery",
  "completed",
  "rejected",
  "cancelled",
];

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const { status } = await req.json();

  if (!VALID.includes(status)) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  if (session.role === "branch") {
    const existing = (await listOrders()).find((o) => o.id === id);
    if (!existing) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }
    if (existing.branchId !== session.branchId) {
      return NextResponse.json({ error: "Forbidden for this branch" }, { status: 403 });
    }
  }

  const order = await updateOrderStatus(id, status);
  if (!order) return NextResponse.json({ error: "Order not found" }, { status: 404 });
  return NextResponse.json({ order });
}