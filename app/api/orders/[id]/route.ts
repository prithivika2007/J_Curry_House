import { NextResponse } from "next/server";
import { listOrders } from "@/lib/orderStore";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const cleanId = decodeURIComponent(id).trim().toUpperCase();

  const order = (await listOrders()).find((o) => o.id.toUpperCase() === cleanId);
  if (!order) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  return NextResponse.json({
    order: {
      id: order.id,
      createdAt: order.createdAt,
      status: order.status,
      type: order.type,
      branchId: order.branchId,
      items: order.items,
      subtotal: order.subtotal,
      deliveryFee: order.deliveryFee,
      total: order.total,
      paymentStatus: order.paymentStatus,
    },
  });
}