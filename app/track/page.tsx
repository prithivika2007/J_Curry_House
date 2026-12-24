"use client";

import React, { useEffect, useState, useCallback, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  CheckCircle2,
  ChefHat,
  Clock,
  PackageCheck,
  Truck,
  Phone,
  Search,
  ArrowLeft,
  XCircle,
} from "lucide-react";
import { useContent } from "@/context/ContentContext";
import { useLanguage } from "@/context/LanguageContext";
import type { OrderStatus, OrderType } from "@/types/order";

interface PublicOrder {
  id: string;
  createdAt: string;
  status: OrderStatus;
  type: OrderType;
  branchId: string;
  items: { id: string; name: string; unitPrice: number; qty: number }[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  paymentStatus: string;
}

const TAKEAWAY_STEPS: {
  key: OrderStatus[];
  enTitle: string;
  taTitle: string;
  enSub: string;
  taSub: string;
  icon: React.ElementType;
}[] = [
  {
    key: ["pending", "accepted"],
    enTitle: "Order Confirmed",
    taTitle: "ஆர்டர் உறுதி செய்யப்பட்டது",
    enSub: "Received by the branch kitchen",
    taSub: "கிளை சமையலறைக்கு ஆர்டர் வந்துவிட்டது",
    icon: Clock,
  },
  {
    key: ["preparing"],
    enTitle: "Preparing Fresh",
    taTitle: "சுவையாக சமைக்கப்படுகிறது",
    enSub: "Chef is cooking your dishes",
    taSub: "உங்கள் உணவுகள் தயாரிக்கப்படுகின்றன",
    icon: ChefHat,
  },
  {
    key: ["ready"],
    enTitle: "Ready for Pickup",
    taTitle: "பார்சல் தயார்",
    enSub: "Packed and waiting at the counter",
    taSub: "கவுண்டரில் பார்சல் தயாராக உள்ளது",
    icon: PackageCheck,
  },
  {
    key: ["completed"],
    enTitle: "Picked Up",
    taTitle: "பெற்றுக்கொள்ளப்பட்டது",
    enSub: "Enjoy your homestyle meal!",
    taSub: "வீட்டு சுவை உணவை மகிழுங்கள்!",
    icon: CheckCircle2,
  },
];

const DELIVERY_STEPS: {
  key: OrderStatus[];
  enTitle: string;
  taTitle: string;
  enSub: string;
  taSub: string;
  icon: React.ElementType;
}[] = [
  {
    key: ["pending", "accepted"],
    enTitle: "Order Confirmed",
    taTitle: "ஆர்டர் உறுதி செய்யப்பட்டது",
    enSub: "Received by the branch kitchen",
    taSub: "கிளை சமையலறைக்கு ஆர்டர் வந்துவிட்டது",
    icon: Clock,
  },
  {
    key: ["preparing"],
    enTitle: "Preparing Fresh",
    taTitle: "சுவையாக சமைக்கப்படுகிறது",
    enSub: "Chef is cooking & packing your order",
    taSub: "உணவு சமைக்கப்பட்டு பேக் செய்யப்படுகிறது",
    icon: ChefHat,
  },
  {
    key: ["ready", "out_for_delivery"],
    enTitle: "Out for Delivery",
    taTitle: "டெலிவரிக்கு புறப்பட்டது",
    enSub: "On the way to your location",
    taSub: "உங்கள் முகவரிக்கு வந்துகொண்டிருக்கிறது",
    icon: Truck,
  },
  {
    key: ["completed"],
    enTitle: "Delivered",
    taTitle: "டெலிவரி செய்யப்பட்டது",
    enSub: "Enjoy your homestyle meal!",
    taSub: "வீட்டு சுவை உணவை மகிழுங்கள்!",
    icon: CheckCircle2,
  },
];

function getStepIndex(status: OrderStatus, type: OrderType): number {
  const steps = type === "delivery" ? DELIVERY_STEPS : TAKEAWAY_STEPS;
  if (status === "completed") return steps.length - 1;
  if (status === "out_for_delivery" || status === "ready") {
    return type === "delivery" ? 2 : 2;
  }
  if (status === "preparing") return 1;
  return 0;
}

function TrackerContent() {
  const { BRANCHES } = useContent();
  const searchParams = useSearchParams();
  const initialId = searchParams.get("orderId") || "";
  const { lang, t } = useLanguage();
  const taClass = lang === "ta" ? "font-tamil" : "";

  const [orderIdInput, setOrderIdInput] = useState(initialId);
  const [phoneInput, setPhoneInput] = useState("");
  const [lookupMode, setLookupMode] = useState<"id" | "phone">("id");
  const [order, setOrder] = useState<PublicOrder | null>(null);
  const [phoneMatches, setPhoneMatches] = useState<PublicOrder[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const loadOrderById = useCallback(async (idToFetch: string, silent = false) => {
    const clean = idToFetch.trim().toUpperCase();
    if (!clean) return;
    if (!silent) {
      setLoading(true);
      setError("");
    }
    try {
      const res = await fetch(`/api/orders/${encodeURIComponent(clean)}`, {
        cache: "no-store",
      });
      const data = await res.json();
      if (!res.ok) {
        if (!silent) {
          setOrder(null);
          setError(data.error || t("Order not found", "ஆர்டர் கிடைக்கவில்லை"));
        }
        return;
      }
      setOrder(data.order);
      setError("");
    } catch {
      if (!silent) setError(t("Network error", "நெட்வொர்க் பிழை"));
    } finally {
      if (!silent) setLoading(false);
    }
  }, [t]);

  useEffect(() => {
    const saved =
      initialId || (typeof window !== "undefined" ? localStorage.getItem("jch_active_order") || "" : "");
    if (saved) {
      setOrderIdInput(saved);
      loadOrderById(saved);
    }
  }, [initialId, loadOrderById]);

  useEffect(() => {
    if (!order || ["completed", "rejected", "cancelled"].includes(order.status)) return;
    const timer = setInterval(() => {
      loadOrderById(order.id, true);
    }, 5000);
    return () => clearInterval(timer);
  }, [order, loadOrderById]);

  const handlePhoneLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setPhoneMatches([]);
    if (!/^[6-9]\d{9}$/.test(phoneInput)) {
      setError(t("Enter a valid 10-digit phone number", "சரியான 10 இலக்க தொலைபேசி எண்ணை உள்ளிடவும்"));
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`/api/orders/lookup?phone=${encodeURIComponent(phoneInput)}`, {
        cache: "no-store",
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Lookup failed");
        return;
      }
      if (!data.orders?.length) {
        setError(t("No paid orders found for this number", "இந்த எண்ணுக்கு ஆர்டர்கள் ஏதும் இல்லை"));
        return;
      }
      setPhoneMatches(data.orders);
      setOrder(data.orders[0]);
      setOrderIdInput(data.orders[0].id);
    } catch {
      setError(t("Network error", "நெட்வொர்க் பிழை"));
    } finally {
      setLoading(false);
    }
  };

  const branch = order ? BRANCHES.find((b) => b.id === order.branchId) || BRANCHES[0] : null;
  const steps = order?.type === "delivery" ? DELIVERY_STEPS : TAKEAWAY_STEPS;
  const currentStep = order ? getStepIndex(order.status, order.type) : 0;
  const isCancelled = order && ["rejected", "cancelled"].includes(order.status);

  return (
    <div className={`min-h-screen bg-[#FFFDF7] text-[#1C1917] ${taClass}`}>
      <header className="bg-[#C81010] text-white border-b-4 border-[#FFDF00] px-4 py-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-extrabold text-[#FFDF00] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            {t("Back to Menu", "மெனுவுக்கு திரும்பு")}
          </Link>
          <span className="font-display font-bold text-lg text-[#FFDF00]">
            {t("Live Order Tracker", "நேரடி ஆர்டர் கண்காணிப்பு")}
          </span>
          <span className="text-[11px] bg-white/15 px-2.5 py-1 rounded-full font-bold">
            {t("Auto-updates every 5s", "5 வினாடிக்கு ஒருமுறை புதுப்பிக்கப்படும்")}
          </span>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8 space-y-6">
        {/* Search Box */}
        <div className="bg-white rounded-3xl p-5 border-2 border-[#FDE047] shadow-sm space-y-4">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setLookupMode("id")}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer ${
                lookupMode === "id"
                  ? "bg-[#C81010] text-[#FFDF00]"
                  : "bg-stone-100 text-stone-700"
              }`}
            >
              {t("Track by Order ID", "ஆர்டர் எண் மூலம்")}
            </button>
            <button
              type="button"
              onClick={() => setLookupMode("phone")}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer ${
                lookupMode === "phone"
                  ? "bg-[#C81010] text-[#FFDF00]"
                  : "bg-stone-100 text-stone-700"
              }`}
            >
              {t("Find by Phone", "போன் நம்பர் மூலம்")}
            </button>
          </div>

          {lookupMode === "id" ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                loadOrderById(orderIdInput);
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={orderIdInput}
                onChange={(e) => setOrderIdInput(e.target.value)}
                placeholder="JC-XXXXXX"
                className="flex-1 border-2 border-stone-200 rounded-xl px-3.5 py-2.5 text-sm font-bold uppercase outline-none focus:border-[#C81010]"
              />
              <button
                type="submit"
                disabled={loading}
                className="px-5 py-2.5 rounded-xl bg-[#C81010] text-[#FFDF00] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Search className="w-4 h-4" />
                {t("Track", "கண்காணி")}
              </button>
            </form>
          ) : (
            <form onSubmit={handlePhoneLookup} className="flex gap-2">
              <input
                type="tel"
                inputMode="numeric"
                maxLength={10}
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value.replace(/\D/g, ""))}
                placeholder={t("10-digit mobile number", "10 இலக்க மொபைல் எண்")}
                className="flex-1 border-2 border-stone-200 rounded-xl px-3.5 py-2.5 text-sm font-bold outline-none focus:border-[#C81010]"
              />
              <button
                type="submit"
                disabled={loading}
                className="px-5 py-2.5 rounded-xl bg-[#C81010] text-[#FFDF00] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Search className="w-4 h-4" />
                {t("Find", "தேடு")}
              </button>
            </form>
          )}

          {error && <p className="text-xs font-bold text-red-600">{error}</p>}

          {phoneMatches.length > 1 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {phoneMatches.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setOrder(m)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border cursor-pointer ${
                    order?.id === m.id
                      ? "bg-[#FFF7DF] border-[#C81010] text-[#C81010]"
                      : "bg-stone-50 border-stone-200"
                  }`}
                >
                  #{m.id} • ₹{m.total}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Tracker Card */}
        {order && (
          <div className="bg-white rounded-3xl p-6 border-2 border-[#FDE047] shadow-md space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-100 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-extrabold text-[#1C1917]">#{order.id}</h1>
                  <span className="text-xs font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-[#FFF7DF] text-[#991B1B] border border-[#FDE047]">
                    {order.type === "delivery"
                      ? t("Delivery", "டெலிவரி")
                      : t("Takeaway", "பார்சல்")}
                  </span>
                </div>
                {branch && (
                  <p className="text-xs font-semibold text-stone-600 mt-1">
                    {t(branch.name, branch.nameTa)}
                  </p>
                )}
              </div>

              <div className="text-right">
                <p className="text-xl font-extrabold text-[#C81010]">₹{order.total}</p>
                {branch?.phones && (
                  <a
                    href={`tel:${branch.phones}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#991B1B] underline mt-1"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    {t("Call Branch", "கிளையை அழைக்க")}
                  </a>
                )}
              </div>
            </div>

            {isCancelled ? (
              <div className="rounded-2xl bg-red-50 border border-red-200 p-4 flex items-center gap-3 text-red-700">
                <XCircle className="w-6 h-6 shrink-0" />
                <div>
                  <p className="font-extrabold text-sm">
                    {t("Order Cancelled / Rejected", "ஆர்டர் ரத்து செய்யப்பட்டது")}
                  </p>
                  <p className="text-xs">
                    {t(
                      "Please call the selected branch for assistance.",
                      "உதவிக்கு தேர்ந்தெடுக்கப்பட்ட கிளையை தொடர்பு கொள்ளவும்."
                    )}
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Progress Bar */}
                <div className="w-full bg-stone-100 h-2.5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#C81010] transition-all duration-500"
                    style={{
                      width: `${Math.round(((currentStep + 1) / steps.length) * 100)}%`,
                    }}
                  />
                </div>

                <div className="grid sm:grid-cols-4 gap-3">
                  {steps.map((step, idx) => {
                    const Icon = step.icon;
                    const done = idx <= currentStep;
                    const active = idx === currentStep && order.status !== "completed";
                    return (
                      <div
                        key={step.enTitle}
                        className={`rounded-2xl p-3.5 border-2 transition ${
                          active
                            ? "bg-[#FFF7DF] border-[#C81010] shadow-sm"
                            : done
                            ? "bg-emerald-50/60 border-emerald-500"
                            : "bg-stone-50 border-stone-200 opacity-60"
                        }`}
                      >
                        <Icon
                          className={`w-5 h-5 mb-2 ${
                            active
                              ? "text-[#C81010]"
                              : done
                              ? "text-emerald-600"
                              : "text-stone-400"
                          }`}
                        />
                        <p className="text-xs font-extrabold text-[#1C1917]">
                          {t(step.enTitle, step.taTitle)}
                        </p>
                        <p className="text-[11px] text-stone-600 mt-0.5">
                          {t(step.enSub, step.taSub)}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Order Items */}
            <div className="border-t border-stone-100 pt-4 space-y-2">
              <p className="text-xs font-extrabold uppercase tracking-wider text-stone-500">
                {t("Items Ordered", "ஆர்டர் செய்யப்பட்ட உணவுகள்")}
              </p>
              <ul className="divide-y divide-stone-100 text-sm">
                {order.items.map((item) => (
                  <li key={item.id} className="py-2 flex justify-between font-medium">
                    <span>
                      <strong>{item.qty}×</strong> {item.name}
                    </span>
                    <span className="font-bold text-stone-700">₹{item.unitPrice * item.qty}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm">Loading tracker...</div>}>
      <TrackerContent />
    </Suspense>
  );
}