import { promises as fs } from "fs";
import path from "path";
import type { Order, OrderStatus, PayMethod, PaymentStatus } from "@/types/order";

const DIR = path.join(process.cwd(), ".data");
const FILE = path.join(DIR, "orders.json");

async function readAll(): Promise<Order[]> {
  try {
    return JSON.parse(await fs.readFile(FILE, "utf8"));
  } catch {
    return [];
  }
}

async function writeAll(orders: Order[]) {
  await fs.mkdir(DIR, { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(orders, null, 2));
}

export async function listOrders() {
  const all = await readAll();
  return all.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function getOrder(id: string) {
  return (await readAll()).find((o) => o.id === id) ?? null;
}

export async function createOrder(order: Order) {
  const all = await readAll();
  all.push(order);
  await writeAll(all);
  return order;
}

export async function updateOrderStatus(id: string, status: OrderStatus) {
  const all = await readAll();
  const order = all.find((o) => o.id === id);
  if (!order) return null;
  order.status = status;
  await writeAll(all);
  return order;
}

export async function setPaymentResult(
  id: string,
  result: Exclude<PaymentStatus, "unpaid">,
  method: PayMethod,
  ref?: string
) {
  const all = await readAll();
  const order = all.find((o) => o.id === id);
  if (!order) return null;
  order.paymentStatus = result;
  order.paymentMethod = method;
  if (ref) order.paymentRef = ref;
  await writeAll(all);
  return order;
}