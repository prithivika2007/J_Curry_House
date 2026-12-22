import { supabaseAdmin as db } from "@/lib/supabaseAdmin";
import type { Order, OrderStatus, PayMethod, PaymentStatus } from "@/types/order";

type Row = {
  id: string;
  created_at: string;
  status: OrderStatus;
  type: Order["type"];
  branch_id: string;
  customer_name: string;
  customer_phone: string;
  customer_address: string | null;
  customer_notes: string | null;
  items: Order["items"];
  subtotal: number;
  delivery_fee: number;
  total: number;
  payment_status: PaymentStatus;
  payment_method: PayMethod | null;
  payment_ref: string | null;
};

const fromRow = (r: Row): Order => ({
  id: r.id,
  createdAt: r.created_at,
  status: r.status,
  type: r.type,
  branchId: r.branch_id,
  customer: {
    name: r.customer_name,
    phone: r.customer_phone,
    address: r.customer_address ?? undefined,
    notes: r.customer_notes ?? undefined,
  },
  items: r.items,
  subtotal: r.subtotal,
  deliveryFee: r.delivery_fee,
  total: r.total,
  paymentStatus: r.payment_status,
  paymentMethod: r.payment_method ?? undefined,
  paymentRef: r.payment_ref ?? undefined,
});

export async function listOrders() {
  const { data, error } = await db
    .from("orders")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data as Row[]).map(fromRow);
}

export async function getOrder(id: string) {
  const { data, error } = await db
    .from("orders")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  return data ? fromRow(data as Row) : null;
}

export async function createOrder(o: Order) {
  const { error } = await db.from("orders").insert({
    id: o.id,
    created_at: o.createdAt,
    status: o.status,
    type: o.type,
    branch_id: o.branchId,
    customer_name: o.customer.name,
    customer_phone: o.customer.phone,
    customer_address: o.customer.address ?? null,
    customer_notes: o.customer.notes ?? null,
    items: o.items,
    subtotal: o.subtotal,
    delivery_fee: o.deliveryFee,
    total: o.total,
    payment_status: o.paymentStatus,
  });
  if (error) throw error;
  return o;
}

export async function updateOrderStatus(id: string, status: OrderStatus) {
  const { data, error } = await db
    .from("orders")
    .update({ status })
    .eq("id", id)
    .select("*")
    .maybeSingle();
  if (error) throw error;
  return data ? fromRow(data as Row) : null;
}

export async function setPaymentResult(
  id: string,
  result: Exclude<PaymentStatus, "unpaid">,
  method: PayMethod,
  ref?: string
) {
  const { data, error } = await db
    .from("orders")
    .update({
      payment_status: result,
      payment_method: method,
      ...(ref ? { payment_ref: ref } : {}),
    })
    .eq("id", id)
    .select("*")
    .maybeSingle();
  if (error) throw error;
  return data ? fromRow(data as Row) : null;
}