import { NextResponse } from "next/server";
import { listOrders } from "@/lib/orderStore";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const phone = (searchParams.get("phone") || "").replace(/\D/g, "");

  if (!/^[6-9]\d{9}$/.test(phone)) {
    return NextResponse.json(
      { error: "Enter a valid 10-digit phone number" },
      { status: 400 }
    );
  }

  const matches = (await listOrders())
    .filter((o) => o.customer.phone === phone && o.paymentStatus === "paid")
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5)
    .map((order) => ({
      id: order.id,
      createdAt: order.createdAt,
      status: order.status,
      type: order.type,
      branchId: order.branchId,
      items: order.items,
      total: order.total,
      paymentStatus: order.paymentStatus,
    }));

  return NextResponse.json({ orders: matches });
}