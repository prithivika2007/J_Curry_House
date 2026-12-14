"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { BRANCHES } from "@/data/restaurantData";
import type { Order, OrderStatus } from "@/types/order";

const TABS = [
  { key: "new", label: "New", statuses: ["pending"] },
  { key: "active", label: "In progress", statuses: ["accepted", "preparing", "ready", "out_for_delivery"] },
  { key: "done", label: "Done", statuses: ["completed", "rejected", "cancelled"] },
] as const;

function nextAction(o: Order): { label: string; status: OrderStatus } | null {
  switch (o.status) {
    case "pending": return { label: "Accept", status: "accepted" };
    case "accepted": return { label: "Start preparing", status: "preparing" };
    case "preparing": return { label: "Mark ready", status: "ready" };
    case "ready":
      return o.type === "delivery"
        ? { label: "Out for delivery", status: "out_for_delivery" }
        : { label: "Picked up", status: "completed" };
    case "out_for_delivery": return { label: "Delivered", status: "completed" };
    default: return null;
  }
}

function beep() {
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const Ctx = window.AudioContext || (window as any).webkitAudioContext;
    const ctx = new Ctx();
    [0, 0.25, 0.5].forEach((delay) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.value = 880;
      gain.gain.value = 0.2;
      osc.start(ctx.currentTime + delay);
      osc.stop(ctx.currentTime + delay + 0.15);
    });
  } catch {}
}

export default function AdminOrders() {
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [tab, setTab] = useState<(typeof TABS)[number]["key"]>("new");
  const [soundOn, setSoundOn] = useState(false);
  const seen = useRef<Set<string> | null>(null);
  const soundRef = useRef(false);

  useEffect(() => {
    soundRef.current = soundOn;
  }, [soundOn]);

  const load = useCallback(async () => {
    const res = await fetch("/api/admin/orders", { cache: "no-store" });
    if (res.status === 401) return router.push("/admin/login");
    const data = await res.json();
    const list: Order[] = data.orders;

    if (seen.current === null) {
      seen.current = new Set(list.map((o) => o.id));
    } else {
      const fresh = list.filter((o) => !seen.current!.has(o.id));
      if (fresh.length && soundRef.current) beep();
      fresh.forEach((o) => seen.current!.add(o.id));
    }
    setOrders(list);
  }, [router]);

  useEffect(() => {
    load();
    const timer = setInterval(load, 5000);
    return () => clearInterval(timer);
  }, [load]);

  const setStatus = async (id: string, status: OrderStatus) => {
    await fetch(`/api/admin/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    load();
  };

  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
  };

  const inTab = (key: string) =>
    orders.filter((o) =>
      (TABS.find((x) => x.key === key)!.statuses as readonly string[]).includes(o.status)
    );
  const visible = inTab(tab);

  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto bg-stone-100 text-stone-900">
      <div className="max-w-3xl mx-auto p-4 space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold">J Curry House Orders</h1>
          <div className="flex gap-2">
            <button
              onClick={() => { setSoundOn(true); beep(); }}
              className={`px-3 py-1.5 rounded-lg text-sm font-semibold ${soundOn ? "bg-emerald-600 text-white" : "bg-yellow-400 text-stone-900"}`}
            >
              {soundOn ? "Sound on" : "Enable sound"}
            </button>
            <button onClick={logout} className="px-3 py-1.5 rounded-lg text-sm font-semibold bg-stone-800 text-white">
              Logout
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {TABS.map((x) => (
            <button
              key={x.key}
              onClick={() => setTab(x.key)}
              className={`py-2 rounded-xl text-sm font-bold ${tab === x.key ? "bg-red-700 text-white" : "bg-white"}`}
            >
              {x.label} ({inTab(x.key).length})
            </button>
          ))}
        </div>

        {visible.length === 0 && (
          <p className="text-center text-stone-500 py-12">No orders here</p>
        )}

        {visible.map((o) => {
          const action = nextAction(o);
          const branch = BRANCHES.find((b) => b.id === o.branchId);
          return (
            <div key={o.id} className="bg-white rounded-2xl shadow p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-extrabold text-lg">{o.id}</p>
                  <p className="text-xs text-stone-500">
                    {new Date(o.createdAt).toLocaleTimeString()} · {branch?.name ?? o.branchId}
                  </p>
                </div>
                <div className="text-right">
                  <span className={`text-xs font-bold px-2 py-1 rounded-full ${o.type === "delivery" ? "bg-blue-100 text-blue-800" : "bg-amber-100 text-amber-800"}`}>
                    {o.type.toUpperCase()}
                  </span>
                  <p className="text-xs font-bold text-emerald-700 mt-1">
                    PAID ₹{o.total}{o.paymentMethod ? ` · ${o.paymentMethod.toUpperCase()}` : ""}
                  </p>
                </div>
              </div>

              <ul className="text-sm divide-y">
                {o.items.map((l) => (
                  <li key={l.id} className="flex justify-between py-1">
                    <span>{l.qty} × {l.name}</span>
                    <span>₹{l.unitPrice * l.qty}</span>
                  </li>
                ))}
                {o.deliveryFee > 0 && (
                  <li className="flex justify-between py-1 text-stone-500">
                    <span>Delivery fee</span><span>₹{o.deliveryFee}</span>
                  </li>
                )}
              </ul>

              <div className="text-sm space-y-0.5">
                <p><b>{o.customer.name}</b> · <a className="text-blue-700 underline" href={`tel:${o.customer.phone}`}>{o.customer.phone}</a></p>
                {o.type === "delivery" && <p>📍 {o.customer.address}</p>}
                {o.customer.notes && <p className="italic text-stone-600">Note: {o.customer.notes}</p>}
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase text-stone-500">{o.status.replace(/_/g, " ")}</span>
                <div className="flex gap-2">
                  {o.status === "pending" && (
                    <button
                      onClick={() => confirm("Reject this order? The customer has already paid, so it must be refunded.") && setStatus(o.id, "rejected")}
                      className="px-3 py-2 rounded-lg text-sm font-bold bg-stone-200"
                    >
                      Reject
                    </button>
                  )}
                  {action && (
                    <button
                      onClick={() => setStatus(o.id, action.status)}
                      className="px-4 py-2 rounded-lg text-sm font-bold bg-red-700 text-white"
                    >
                      {action.label}
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}