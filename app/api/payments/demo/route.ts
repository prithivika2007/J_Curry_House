import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { getOrder, setPaymentResult } from "@/lib/orderStore";
import type { PayMethod } from "@/types/order";

const METHODS: PayMethod[] = ["upi", "card", "netbanking", "wallet"];
const fail = (msg: string, status = 400) =>
  NextResponse.json({ error: msg }, { status });

export async function POST(req: Request) {
  // Demo payments only work when you switch them on in .env.local
  if (process.env.ALLOW_DEMO_PAYMENTS !== "true") {
    return fail("Demo payments are disabled", 403);
  }

  const { orderId, method, outcome } = await req.json().catch(() => ({}));
  if (!METHODS.includes(method)) return fail("Invalid payment method");
  if (outcome !== "success" && outcome !== "fail") return fail("Invalid outcome");

  const order = await getOrder(String(orderId ?? ""));
  if (!order) return fail("Order not found", 404);
  if (order.paymentStatus === "paid") return fail("Order already paid");

  const ok = outcome === "success";
  await setPaymentResult(
    order.id,
    ok ? "paid" : "failed",
    method,
    ok ? "DEMO-" + randomUUID().slice(0, 8).toUpperCase() : undefined
  );
  return NextResponse.json({ ok: true, paymentStatus: ok ? "paid" : "failed" });
}