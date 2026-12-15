import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/adminAuth";
import { listOrders } from "@/lib/orderStore";

export async function GET(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const requestedBranch = searchParams.get("branchId");

  // Only paid orders reach the kitchen
  let orders = (await listOrders()).filter((o) => o.paymentStatus === "paid");

  if (session.role === "branch") {
    // Branch staff can ONLY see their own branch's orders
    orders = orders.filter((o) => o.branchId === session.branchId);
  } else if (requestedBranch && requestedBranch !== "all") {
    // Owner can filter by a specific branch or view all
    orders = orders.filter((o) => o.branchId === requestedBranch);
  }

  return NextResponse.json({
    session: { role: session.role, branchId: session.branchId },
    orders,
  });
}