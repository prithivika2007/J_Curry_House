import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/adminAuth";
import { listOrders } from "@/lib/orderStore";

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  // only paid orders reach the kitchen
  const orders = (await listOrders()).filter((o) => o.paymentStatus === "paid");
  return NextResponse.json({ orders });
}