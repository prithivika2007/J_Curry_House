"use client";

import { useEffect, useState, useRef, useMemo } from "react";
import { useRouter } from "next/navigation";
import type { Order, OrderStatus } from "@/types/order";
import { ADMIN_ACCOUNTS, AdminScope, BRANCH_NAMES } from "@/lib/adminAccounts";


type TabKey = "new" | "in_progress" | "done";
function getWhatsAppUpdateUrl(order: Order) {
  const branchLabel = BRANCH_NAMES[order.branchId] || "J Curry House";
  const shortId = order.id.toUpperCase();

  let statusLine = `Your order #${shortId} from ${branchLabel} has been accepted and is being prepared fresh!`;
  if (order.status === "ready") {
    statusLine =
      order.type === "takeaway"
        ? `Vanakkam ${order.customer.name}! Your J Curry House order #${shortId} is READY FOR PICKUP at ${branchLabel}.`
        : `Vanakkam ${order.customer.name}! Your J Curry House order #${shortId} is packed and ready for dispatch from ${branchLabel}.`;
  } else if (order.status === "out_for_delivery") {
    statusLine = `Vanakkam ${order.customer.name}! Your J Curry House order #${shortId} is OUT FOR DELIVERY from ${branchLabel}.`;
  } else if (order.status === "completed") {
    statusLine = `Thank you for ordering from J Curry House (${branchLabel})! Hope you enjoyed your meal.`;
  }

  const cleanPhone = order.customer.phone.replace(/\D/g, "");
  return `https://wa.me/91${cleanPhone}?text=${encodeURIComponent(statusLine)}`;
}
export default function AdminOrdersPage() {
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [session, setSession] = useState<{ role: "owner" | "branch"; branchId: AdminScope } | null>(
    null
  );
  const [ownerFilterBranch, setOwnerFilterBranch] = useState<AdminScope>("all");
  const [tab, setTab] = useState<TabKey>("new");
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [loading, setLoading] = useState(true);
  const prevNewCountRef = useRef<number | null>(null);

  const playBeep = () => {
    try {
      const ctx = new (window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.value = 880;
      gain.gain.value = 0.25;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    } catch {
      // ignore audio block
    }
  };

  const fetchOrders = async (branchFilter: AdminScope) => {
    const query = branchFilter !== "all" ? `?branchId=${encodeURIComponent(branchFilter)}` : "";
    const res = await fetch(`/api/admin/orders${query}`, { cache: "no-store" });
    if (res.status === 401) {
      router.push("/admin/login");
      return;
    }
    if (!res.ok) return;

    const data = await res.json();
    setSession(data.session);
    const list: Order[] = data.orders || [];
    setOrders(list);
    setLoading(false);

    const newCount = list.filter((o) => o.status === "pending").length;
    if (
      soundEnabled &&
      prevNewCountRef.current !== null &&
      newCount > prevNewCountRef.current
    ) {
      playBeep();
    }
    prevNewCountRef.current = newCount;
  };

  useEffect(() => {
    fetchOrders(ownerFilterBranch);
    const id = setInterval(() => fetchOrders(ownerFilterBranch), 5000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ownerFilterBranch, soundEnabled]);

  const updateStatus = async (orderId: string, status: OrderStatus) => {
    await fetch(`/api/admin/orders/${orderId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    fetchOrders(ownerFilterBranch);
  };

  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
  };

  const newOrders = orders.filter((o) => o.status === "pending");
  const inProgressOrders = orders.filter((o) =>
    ["accepted", "preparing", "ready", "out_for_delivery"].includes(o.status)
  );
  const doneOrders = orders.filter((o) =>
    ["completed", "rejected", "cancelled"].includes(o.status)
  );

  const visibleOrders =
    tab === "new" ? newOrders : tab === "in_progress" ? inProgressOrders : doneOrders;

  // Today's metrics & active kitchen prep batch tally
  const { todayCount, todayRevenue, activeDishSummary } = useMemo(() => {
    const todayStr = new Date().toDateString();
    const validToday = orders.filter(
      (o) =>
        new Date(o.createdAt).toDateString() === todayStr &&
        o.status !== "rejected" &&
        o.status !== "cancelled"
    );

    const revenue = validToday.reduce((sum, o) => sum + o.total, 0);

    const dishCounts: Record<string, number> = {};
    [...newOrders, ...inProgressOrders].forEach((o) => {
      o.items.forEach((line) => {
        dishCounts[line.name] = (dishCounts[line.name] || 0) + line.qty;
      });
    });

    const summary = Object.entries(dishCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);

    return {
      todayCount: validToday.length,
      todayRevenue: revenue,
      activeDishSummary: summary,
    };
  }, [orders, newOrders, inProgressOrders]);

  const activeBranchTitle =
    session?.role === "branch"
      ? BRANCH_NAMES[session.branchId] || session.branchId
      : ownerFilterBranch === "all"
      ? "All Branches (Owner View)"
      : BRANCH_NAMES[ownerFilterBranch] || ownerFilterBranch;

  return (
    <div className="min-h-screen bg-[#FFFDF7] text-stone-900">
      {/* Top Bar */}
      <header className="bg-[#C81010] text-white border-b-4 border-[#FFDF00] px-4 sm:px-6 py-4">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src="/Logo.png"
              alt="J Curry House"
              className="w-11 h-11 rounded-xl object-cover bg-[#FFDF00] border-2 border-white"
            />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg sm:text-xl font-extrabold text-[#FFDF00]">
                  J Curry House Kitchen
                </h1>
                <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-white text-[#C81010]">
                  {activeBranchTitle}
                </span>
              </div>
              <p className="text-xs text-white/85">
                {session?.role === "owner"
                  ? "Super Admin • Multi-Branch Live Monitor"
                  : "Branch Kitchen • Takeaway & Delivery Orders"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {session?.role === "owner" && (
              <select
                value={ownerFilterBranch}
                onChange={(e) => setOwnerFilterBranch(e.target.value as AdminScope)}
                className="px-3 py-2 rounded-xl bg-white text-stone-900 text-xs font-extrabold border-2 border-[#FFDF00] outline-none"
              >
                {ADMIN_ACCOUNTS.map((acc) => (
                  <option key={acc.id} value={acc.id}>
                    {acc.label}
                  </option>
                ))}
              </select>
            )}

            <button
              onClick={() => {
                setSoundEnabled((prev) => {
                  const next = !prev;
                  if (next) playBeep();
                  return next;
                });
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-extrabold cursor-pointer transition ${
                soundEnabled
                  ? "bg-emerald-500 text-white"
                  : "bg-[#FFDF00] text-stone-900 hover:bg-[#FFE838]"
              }`}
            >
              {soundEnabled ? "Sound On" : "Enable sound"}
            </button>

            <button
              onClick={logout}
              className="px-3.5 py-2 rounded-xl bg-stone-900 hover:bg-black text-white text-xs font-extrabold cursor-pointer"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Daily Summary Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-4 border-2 border-[#FDE047] shadow-sm">
            <p className="text-xs font-bold text-stone-500 uppercase">Today&apos;s Orders</p>
            <p className="text-2xl font-extrabold text-stone-900 mt-1">{todayCount}</p>
          </div>

          <div className="bg-white rounded-2xl p-4 border-2 border-[#FDE047] shadow-sm">
            <p className="text-xs font-bold text-stone-500 uppercase">Today&apos;s Sales</p>
            <p className="text-2xl font-extrabold text-[#C81010] mt-1">₹{todayRevenue}</p>
          </div>

          <div className="col-span-2 bg-[#FFF7DF] rounded-2xl p-4 border-2 border-[#FDE047] shadow-sm">
            <p className="text-xs font-extrabold text-[#991B1B] uppercase">
              Active Kitchen Prep Queue
            </p>
            {activeDishSummary.length === 0 ? (
              <p className="text-xs text-stone-500 mt-1.5">No pending dishes to cook right now.</p>
            ) : (
              <div className="flex flex-wrap gap-1.5 mt-2">
                {activeDishSummary.map(([dishName, qty]) => (
                  <span
                    key={dishName}
                    className="text-xs font-extrabold bg-white border border-[#C81010]/30 text-stone-900 px-2.5 py-1 rounded-full"
                  >
                    {qty}× {dishName}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Status Tabs */}
        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={() => setTab("new")}
            className={`py-3 px-4 rounded-2xl text-sm font-extrabold transition cursor-pointer ${
              tab === "new"
                ? "bg-[#C81010] text-white shadow-md"
                : "bg-white text-stone-700 border border-stone-200"
            }`}
          >
            New ({newOrders.length})
          </button>
          <button
            onClick={() => setTab("in_progress")}
            className={`py-3 px-4 rounded-2xl text-sm font-extrabold transition cursor-pointer ${
              tab === "in_progress"
                ? "bg-[#C81010] text-white shadow-md"
                : "bg-white text-stone-700 border border-stone-200"
            }`}
          >
            In progress ({inProgressOrders.length})
          </button>
          <button
            onClick={() => setTab("done")}
            className={`py-3 px-4 rounded-2xl text-sm font-extrabold transition cursor-pointer ${
              tab === "done"
                ? "bg-[#C81010] text-white shadow-md"
                : "bg-white text-stone-700 border border-stone-200"
            }`}
          >
            Done ({doneOrders.length})
          </button>
        </div>

        {/* Orders List */}
        {loading ? (
          <p className="text-center text-stone-500 py-16 text-sm">Loading orders...</p>
        ) : visibleOrders.length === 0 ? (
          <p className="text-center text-stone-500 py-16 text-sm">No orders here</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {visibleOrders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-2xl border-2 border-stone-200 p-5 shadow-sm flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  {/* Top Meta */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-extrabold text-base text-stone-900">
                          #{order.id.slice(-6).toUpperCase()}
                        </span>
                        <span
                          className={`text-[11px] font-extrabold uppercase px-2.5 py-0.5 rounded-full ${
                            order.type === "delivery"
                              ? "bg-amber-100 text-amber-900"
                              : "bg-emerald-100 text-emerald-800"
                          }`}
                        >
                          {order.type}
                        </span>
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-700">
                          {BRANCH_NAMES[order.branchId] || order.branchId}
                        </span>
                      </div>
                      <p className="text-xs text-stone-500 mt-1">
                        {new Date(order.createdAt).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}{" "}
                        • <span className="uppercase font-bold">{order.status.replace(/_/g, " ")}</span>
                      </p>
                    </div>

                    <span className="text-lg font-extrabold text-[#C81010]">₹{order.total}</span>
                  </div>

                  {/* Customer Info */}
                  <div className="bg-stone-50 rounded-xl p-3 text-xs space-y-1">
                    <p className="font-bold text-stone-900">
                      {order.customer.name} •{" "}
                      <a href={`tel:${order.customer.phone}`} className="text-[#C81010] underline">
                        {order.customer.phone}
                      </a>
                    </p>
                    {order.customer.address && (
                      <p className="text-stone-700">Address: {order.customer.address}</p>
                    )}
                    {order.customer.notes && (
                      <p className="text-amber-800 font-semibold">Note: {order.customer.notes}</p>
                    )}
                  </div>

                  {/* Items */}
                  <ul className="divide-y divide-stone-100 text-sm">
                    {order.items.map((line) => (
                      <li key={line.id} className="py-1.5 flex justify-between font-medium">
                        <span>
                          <strong>{line.qty}×</strong> {line.name}
                        </span>
                        <span className="text-stone-600">₹{line.unitPrice * line.qty}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="pt-3 border-t border-stone-100 flex flex-wrap items-center gap-2">
                  {order.status === "pending" && (
                    <>
                      <button
                        onClick={() => updateStatus(order.id, "accepted")}
                        className="flex-1 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer"
                      >
                        Accept Order
                      </button>
                      <button
                        onClick={() => updateStatus(order.id, "rejected")}
                        className="py-2.5 px-3 rounded-xl bg-red-100 hover:bg-red-200 text-red-700 text-xs font-extrabold cursor-pointer"
                      >
                        Reject
                      </button>
                    </>
                  )}

                  {order.status === "accepted" && (
                    <button
                      onClick={() => updateStatus(order.id, "preparing")}
                      className="flex-1 py-2.5 px-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-stone-900 text-xs font-extrabold cursor-pointer"
                    >
                      Start Preparing
                    </button>
                  )}

                  {order.status === "preparing" && (
                    <button
                      onClick={() => updateStatus(order.id, "ready")}
                      className="flex-1 py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold cursor-pointer"
                    >
                      Mark Ready
                    </button>
                  )}

                  {order.status === "ready" && order.type === "delivery" && (
                    <button
                      onClick={() => updateStatus(order.id, "out_for_delivery")}
                      className="flex-1 py-2.5 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-extrabold cursor-pointer"
                    >
                      Out for Delivery
                    </button>
                  )}

                  {(order.status === "ready" || order.status === "out_for_delivery") && (
                    <button
                      onClick={() => updateStatus(order.id, "completed")}
                      className="flex-1 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer"
                    >
                      Complete Order
                    </button>
                  )}

                  <button
                    onClick={() => window.print()}
                    className="py-2.5 px-3 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-bold cursor-pointer"
                  >
                    Print
                  </button>
                  <a
        href={getWhatsAppUpdateUrl(order)}
        target="_blank"
        rel="noopener noreferrer"
        className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer"
      >
        WhatsApp
      </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}