export type OrderType = "takeaway" | "delivery";
export type PaymentMethod = "cod" | "online";
export type OrderStatus =
  | "pending" | "accepted" | "preparing" | "ready"
  | "out_for_delivery" | "completed" | "rejected" | "cancelled";

export interface OrderLine {
  id: string;
  name: string;
  unitPrice: number;
  qty: number;
}

export interface Order {
  id: string;
  createdAt: string;
  status: OrderStatus;
  type: OrderType;
  branchId: string;
  customer: { name: string; phone: string; address?: string; notes?: string };
  items: OrderLine[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: "unpaid" | "paid";
}