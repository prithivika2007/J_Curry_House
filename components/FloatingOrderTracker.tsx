"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ChefHat, PackageCheck, Truck, Clock, ArrowRight, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { OrderStatus, OrderType } from "@/types/order";

interface ActiveOrderSummary {
  id: string;
  status: OrderStatus;
  type: OrderType;
}

const FINISHED_STATUSES: OrderStatus[] = ["completed", "rejected", "cancelled"];

export default function FloatingOrderTracker() {
  const { lang, t } = useLanguage();
  const taClass = lang === "ta" ? "font-tamil" : "";

  const [activeOrder, setActiveOrder] = useState<ActiveOrderSummary | null>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const checkActiveOrder = async () => {
      if (typeof window === "undefined") return;
      const savedId = localStorage.getItem("jch_active_order");
      if (!savedId) {
        if (isMounted) setActiveOrder(null);
        return;
      }

      try {
        const res = await fetch(`/api/orders/${encodeURIComponent(savedId)}`, {
          cache: "no-store",
        });
        if (!res.ok) {
          if (res.status === 404) {
            localStorage.removeItem("jch_active_order");
          }
          if (isMounted) setActiveOrder(null);
          return;
        }

        const data = await res.json();
        const order = data.order;
        if (!order || FINISHED_STATUSES.includes(order.status)) {
          localStorage.removeItem("jch_active_order");
          if (isMounted) setActiveOrder(null);
          return;
        }

        if (isMounted) {
          setActiveOrder({
            id: order.id,
            status: order.status,
            type: order.type,
          });
        }
      } catch {
        // Ignore network errors during background poll
      }
    };

    checkActiveOrder();
    const timer = setInterval(checkActiveOrder, 8000);
    return () => {
      isMounted = false;
      clearInterval(timer);
    };
  }, []);

  if (!activeOrder || dismissed) return null;

  const getStatusLabel = () => {
    switch (activeOrder.status) {
      case "pending":
      case "accepted":
        return {
          text: t("Order Confirmed", "ஆர்டர் உறுதி செய்யப்பட்டது"),
          Icon: Clock,
        };
      case "preparing":
        return {
          text: t("Preparing Your Curry", "சுவையாக சமைக்கப்படுகிறது"),
          Icon: ChefHat,
        };
      case "ready":
        return {
          text:
            activeOrder.type === "takeaway"
              ? t("Ready for Pickup!", "பார்சல் தயார்!")
              : t("Packed & Ready", "பார்சல் தயாராக உள்ளது"),
          Icon: PackageCheck,
        };
      case "out_for_delivery":
        return {
          text: t("Out for Delivery!", "டெலிவரிக்கு புறப்பட்டது!"),
          Icon: Truck,
        };
      default:
        return {
          text: t("Live Order Active", "நேரடி ஆர்டர்"),
          Icon: ChefHat,
        };
    }
  };

  const { text, Icon } = getStatusLabel();

  return (
    <div
      className={`fixed bottom-5 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-md ${taClass}`}
    >
      <div className="bg-[#C81010] text-white border-2 border-[#FFDF00] rounded-full px-4 py-2.5 shadow-2xl flex items-center justify-between gap-3">
        <Link
          href={`/track?orderId=${encodeURIComponent(activeOrder.id)}`}
          className="flex items-center gap-3 flex-1 min-w-0"
        >
          <span className="w-9 h-9 rounded-full bg-[#FFDF00] text-[#C81010] flex items-center justify-center shrink-0 animate-pulse">
            <Icon className="w-5 h-5" />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#FFDF00]">
              #{activeOrder.id} • {t("Live Status", "நேரடி நிலை")}
            </p>
            <p className="text-xs sm:text-sm font-bold text-white truncate">{text}</p>
          </div>
          <span className="ml-auto inline-flex items-center gap-1 bg-white text-[#C81010] text-xs font-extrabold px-3 py-1.5 rounded-full shrink-0">
            {t("Track", "பார்")}
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Hide tracker banner"
          className="p-1 text-white/75 hover:text-white cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}