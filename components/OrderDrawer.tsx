"use client";


import { motion, AnimatePresence } from "framer-motion";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  findNearestBranch,
  geocodeLocation,
  searchLocationSuggestions,
  type LocationSuggestion,
} from "@/lib/branchDistance";
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  MapPin,
  CheckCircle2,
  Truck,
  Store,
  Loader2,
  Smartphone,
  CreditCard,
  Landmark,
  Wallet,
  ArrowLeft,
  LocateFixed,
  Search,
  type LucideIcon,
} from "lucide-react";
import type { MenuItem } from "@/data/restaurantData";
import { useContent } from "@/context/ContentContext";
import { useLanguage } from "@/context/LanguageContext";
import type { PayMethod } from "@/types/order";

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

interface OrderDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  selectedBranchId: string;
  onSelectBranch: (id: string) => void;
  onUpdateQty: (id: string, delta: number) => void;
  onClearCart: () => void;
}

const PAY_METHODS: { id: PayMethod; icon: LucideIcon; en: string; ta: string; sub: string }[] = [
  { id: "upi", icon: Smartphone, en: "UPI", ta: "UPI", sub: "GPay, PhonePe, Paytm, BHIM" },
  { id: "card", icon: CreditCard, en: "Credit / Debit Card", ta: "கிரெடிட் / டெபிட் கார்டு", sub: "Visa, Mastercard, RuPay" },
  { id: "netbanking", icon: Landmark, en: "Net Banking", ta: "நெட் பேங்கிங்", sub: "All major banks" },
  { id: "wallet", icon: Wallet, en: "Wallets", ta: "வாலெட்", sub: "Paytm, PhonePe, Amazon Pay" },
];

export default function OrderDrawer({
  isOpen,
  onClose,
  cart,
  selectedBranchId,
  onSelectBranch,
  onUpdateQty,
  onClearCart,
}: OrderDrawerProps) {
    const { BRANCHES, ORDER_SETTINGS } = useContent();
  const { lang, t } = useLanguage();
  const router = useRouter();
  const taClass = lang === "ta" ? "font-tamil" : "";

  const [orderType, setOrderType] = useState<"Takeaway" | "Delivery">("Takeaway");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [locating, setLocating] = useState(false);
const [locationMsg, setLocationMsg] = useState("");
const [locationInput, setLocationInput] = useState("");
const [suggestions, setSuggestions] = useState<LocationSuggestion[]>([]);
const [loadingSuggestions, setLoadingSuggestions] = useState(false);
React.useEffect(() => {
  const trimmed = locationInput.trim();
  if (trimmed.length < 2) {
    setSuggestions([]);
    return;
  }

  let cancelled = false;
  const timer = setTimeout(async () => {
    setLoadingSuggestions(true);
    try {
      const results = await searchLocationSuggestions(trimmed);
      if (!cancelled) setSuggestions(results);
    } catch {
      if (!cancelled) setSuggestions([]);
    } finally {
      if (!cancelled) setLoadingSuggestions(false);
    }
  }, 450);

  return () => {
    cancelled = true;
    clearTimeout(timer);
  };
}, [locationInput]);
const [branchDistances, setBranchDistances] = useState<Record<string, number>>({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  // order created, waiting for payment
  const [pending, setPending] = useState<{ orderId: string; total: number } | null>(null);
  const [payMethod, setPayMethod] = useState<PayMethod>("upi");
  // paid and done
  const [placedOrder, setPlacedOrder] = useState<{ orderId: string; total: number } | null>(null);

  const subtotal = cart.reduce((sum, entry) => sum + entry.item.directPrice * entry.quantity, 0);
  const deliveryFee =
    orderType === "Delivery" && subtotal < ORDER_SETTINGS.freeDeliveryAbove
      ? ORDER_SETTINGS.deliveryFee
      : 0;
  const total = subtotal + deliveryFee;
  const selectedBranch = BRANCHES.find((b) => b.id === selectedBranchId) || BRANCHES[0];

  const handleClose = () => {
    setPlacedOrder(null);
    setPending(null);
    setError("");
    onClose();
  };

  const handleProceed = async () => {
    setError("");
    if (!customerName.trim())
      return setError(t("Enter your name", "உங்கள் பெயரை உள்ளிடவும்"));
    if (!/^[6-9]\d{9}$/.test(phone))
      return setError(t("Enter a valid 10-digit phone number", "சரியான 10 இலக்க தொலைபேசி எண்ணை உள்ளிடவும்"));
    if (orderType === "Delivery" && !deliveryAddress.trim())
      return setError(t("Enter delivery address", "டெலிவரி முகவரியை உள்ளிடவும்"));
    if (subtotal < ORDER_SETTINGS.minOrderValue)
      return setError(`${t("Minimum order is", "குறைந்தபட்ச ஆர்டர்")} ₹${ORDER_SETTINGS.minOrderValue}`);

    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: orderType.toLowerCase(),
          branchId: selectedBranchId,
          customer: { name: customerName, phone, address: deliveryAddress, notes },
          items: cart.map(({ item, quantity }) => ({ id: item.id, qty: quantity })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong");
        return;
      }
      setPending({ orderId: data.orderId, total: data.total });
    } catch {
      setError(t("Network error, try again", "நெட்வொர்க் பிழை, மீண்டும் முயற்சிக்கவும்"));
    } finally {
      setSubmitting(false);
    }
  };
  const applyCoordinates = (latitude: number, longitude: number, labelPrefix?: string) => {
  const { nearest, all } = findNearestBranch(latitude, longitude);
  const distMap: Record<string, number> = {};
  all.forEach((b) => {
    distMap[b.id] = b.distanceKm;
  });

  setBranchDistances(distMap);
  onSelectBranch(nearest.id);

  const matched = BRANCHES.find((b) => b.id === nearest.id);
  if (matched) {
    const prefix = labelPrefix ? `${labelPrefix} — ` : "";
    setLocationMsg(
      `${prefix}${t("Nearest branch:", "அருகிலுள்ள கிளை:")} ${t(
        matched.name,
        matched.nameTa
      )} (${nearest.distanceKm} km)`
    );
  }
};
const handleSearchLocation = async () => {
  setError("");
  setLocationMsg("");
  if (!locationInput.trim()) {
    setLocationMsg(
      t("Enter an area or landmark in Trichy", "திருச்சியில் உள்ள பகுதி அல்லது அடையாளத்தை உள்ளிடவும்")
    );
    return;
  }

  setLocating(true);
  try {
    const result = await geocodeLocation(locationInput);
    if (!result) {
      setLocationMsg(
        t(
          "Could not find that area. Try a nearby landmark or pick your branch below.",
          "அந்த இடம் கிடைக்கவில்லை. அருகிலுள்ள அடையாளத்தை முயற்சிக்கவும் அல்லது கிளையை தேர்ந்தெடுக்கவும்."
        )
      );
      return;
    }
    applyCoordinates(result.lat, result.lng, locationInput.trim());
  } catch {
    setLocationMsg(
      t("Network error while searching location", "இருப்பிடத்தை தேடுவதில் நெட்வொர்க் பிழை")
    );
  } finally {
    setLocating(false);
  }
};
  const handleFindNearestBranch = () => {
  setError("");
  setLocationMsg("");

  if (!("geolocation" in navigator)) {
    setLocationMsg(
      t(
        "Location is not supported on this browser. Please select your branch manually.",
        "இந்த உலாவியில் இருப்பிட சேவை இல்லை. கிளையை கைமுறையாக தேர்ந்தெடுக்கவும்."
      )
    );
    return;
  }

  const applyCoordinates = (latitude: number, longitude: number, labelPrefix?: string) => {
  const { nearest, all } = findNearestBranch(latitude, longitude);
  const distMap: Record<string, number> = {};
  all.forEach((b) => {
    distMap[b.id] = b.distanceKm;
  });

  

  setBranchDistances(distMap);
  onSelectBranch(nearest.id);

  const matched = BRANCHES.find((b) => b.id === nearest.id);
  if (matched) {
    const prefix = labelPrefix ? `${labelPrefix} — ` : "";
    setLocationMsg(
      `${prefix}${t("Nearest branch:", "அருகிலுள்ள கிளை:")} ${t(
        matched.name,
        matched.nameTa
      )} (${nearest.distanceKm} km)`
    );
  }
};

const handleSearchLocation = async () => {
  setError("");
  setLocationMsg("");
  if (!locationInput.trim()) {
    setLocationMsg(
      t("Enter an area or landmark in Trichy", "திருச்சியில் உள்ள பகுதி அல்லது அடையாளத்தை உள்ளிடவும்")
    );
    return;
  }

  setLocating(true);
  try {
    const result = await geocodeLocation(locationInput);
    if (!result) {
      setLocationMsg(
        t(
          "Could not find that area. Try a nearby landmark or pick your branch below.",
          "அந்த இடம் கிடைக்கவில்லை. அருகிலுள்ள அடையாளத்தை முயற்சிக்கவும் அல்லது கிளையை தேர்ந்தெடுக்கவும்."
        )
      );
      return;
    }
    applyCoordinates(result.lat, result.lng, locationInput.trim());
  } catch {
    setLocationMsg(
      t("Network error while searching location", "இருப்பிடத்தை தேடுவதில் நெட்வொர்க் பிழை")
    );
  } finally {
    setLocating(false);
  }
};

  setLocating(true);
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const { latitude, longitude } = pos.coords;
      const { nearest, all } = findNearestBranch(latitude, longitude);

      const distMap: Record<string, number> = {};
      all.forEach((b) => {
        distMap[b.id] = b.distanceKm;
      });

      setBranchDistances(distMap);
      onSelectBranch(nearest.id);

      const matched = BRANCHES.find((b) => b.id === nearest.id);
      if (matched) {
        setLocationMsg(
          `${t("Nearest branch selected:", "அருகிலுள்ள கிளை தேர்ந்தெடுக்கப்பட்டது:")} ${t(
            matched.name,
            matched.nameTa
          )} (${nearest.distanceKm} km)`
        );
      }
      setLocating(false);
    },
    () => {
      setLocating(false);
      setLocationMsg(
        t(
          "Could not access location. Please select your branch manually below.",
          "இருப்பிடத்தை அணுக முடியவில்லை. கீழே உள்ள கிளையை கைமுறையாக தேர்ந்தெடுக்கவும்."
        )
      );
    },
    { enableHighAccuracy: true, timeout: 8000 }
  );
};

  const handlePay = async (outcome: "success" | "fail") => {
    if (!pending) return;
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/payments/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId: pending.orderId, method: payMethod, outcome }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Payment failed");
        return;
      }
      if (outcome === "fail") {
        setError(
          t(
            "Payment failed. Try again or choose another method.",
            "பணம் செலுத்துதல் தோல்வி. மீண்டும் முயற்சிக்கவும்."
          )
        );
        return;
      }
      if (typeof window !== "undefined") {
        localStorage.setItem("jch_active_order", pending.orderId);
      }
      setPlacedOrder(pending);
      setPending(null);
      onClearCart();
    } catch {
      setError(t("Network error, try again", "நெட்வொர்க் பிழை, மீண்டும் முயற்சிக்கவும்"));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className={`fixed right-0 top-0 bottom-0 w-full max-w-md bg-[#FFFDF7] text-[#1C1917] border-l-4 border-[#FFDF00] z-50 flex flex-col shadow-2xl ${taClass}`}
          >
            <div className="p-5 bg-[#C81010] text-white flex items-center justify-between border-b-2 border-[#FFDF00]">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#FFDF00]" />
                <div>
                  <h3 className="font-display text-xl font-bold">
                    {t("Your Order Bag", "உங்கள் ஆர்டர் பை")}
                  </h3>
                  <p className="text-xs text-[#FFDF00] font-semibold">
                    {t("Takeaway & Delivery", "பார்சல் மற்றும் டெலிவரி")}
                  </p>
                </div>
              </div>
              <button
                onClick={handleClose}
                className="p-2 rounded-full bg-white/15 hover:bg-white/25 text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div
              className={`p-4 bg-[#FFF7DF] border-b border-stone-200 space-y-3 ${
                pending || placedOrder ? "pointer-events-none opacity-60" : ""
              }`}
            >
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setOrderType("Takeaway")}
                  className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-extrabold border-2 transition cursor-pointer ${
                    orderType === "Takeaway"
                      ? "bg-[#C81010] text-[#FFDF00] border-[#C81010]"
                      : "bg-white text-[#1C1917] border-stone-200"
                  }`}
                >
                  <Store className="w-3.5 h-3.5" /> {t("Takeaway", "பார்சல்")}
                </button>
                <button
                  type="button"
                  onClick={() => setOrderType("Delivery")}
                  className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-extrabold border-2 transition cursor-pointer ${
                    orderType === "Delivery"
                      ? "bg-[#C81010] text-[#FFDF00] border-[#C81010]"
                      : "bg-white text-[#1C1917] border-stone-200"
                  }`}
                >
                  <Truck className="w-3.5 h-3.5" /> {t("Delivery", "டெலிவரி")}
                </button>
              </div>

              <div className="space-y-2">
  <div className="flex items-center justify-between gap-2">
    <label className="text-xs font-extrabold uppercase tracking-wider text-[#991B1B] flex items-center gap-1.5">
      <MapPin className="w-3.5 h-3.5" /> {t("Select Branch", "கிளையை தேர்ந்தெடுக்கவும்")}
    </label>

    <button
      type="button"
      onClick={handleFindNearestBranch}
      disabled={locating}
      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#C81010] hover:bg-[#A30D0D] text-[#FFDF00] text-[11px] font-extrabold cursor-pointer disabled:opacity-60 transition"
    >
      {locating ? (
        <Loader2 className="w-3 h-3 animate-spin" />
      ) : (
        <LocateFixed className="w-3 h-3" />
      )}
      {locating
        ? t("Finding...", "தேடுகிறது...")
        : t("Use my location", "என் இருப்பிடம்")}
    </button>
  </div>

  <p className="text-[11px] font-semibold text-[#57534E]">
    {t(
      "Tap 'Use my location' or enter your area below to pick from suggestions and find the nearest branch.",
      "அருகிலுள்ள கிளையை அறிய 'என் இருப்பிடம்' அழுத்தவும் அல்லது கீழே பகுதியை உள்ளிட்டு பரிந்துரையை தேர்ந்தெடுக்கவும்."
    )}
  </p>

  {/* Enter location + dropdown suggestions */}
  <div className="relative">
    <div className="flex gap-1.5">
      <input
        type="text"
        value={locationInput}
        onChange={(e) => setLocationInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            setSuggestions([]);
            handleSearchLocation();
          }
        }}
        placeholder={t(
          "Enter your area (e.g. Srirangam, Woraiyur)...",
          "உங்கள் பகுதியை உள்ளிடவும்..."
        )}
        className="flex-1 bg-white border-2 border-stone-200 rounded-xl px-3 py-2 text-xs text-[#1C1917] placeholder:text-stone-400 outline-none focus:border-[#C81010]"
      />
      <button
        type="button"
        onClick={() => {
          setSuggestions([]);
          handleSearchLocation();
        }}
        disabled={locating}
        className="px-3 py-2 rounded-xl bg-stone-900 hover:bg-black text-white text-xs font-extrabold cursor-pointer disabled:opacity-60"
      >
        {loadingSuggestions ? "..." : t("Find", "தேடு")}
      </button>
    </div>

    {suggestions.length > 0 && (
      <div className="mt-1 bg-white border-2 border-[#FDE047] rounded-xl shadow-lg max-h-44 overflow-y-auto divide-y divide-stone-100">
        {suggestions.map((place, idx) => (
          <button
            key={`${place.lat}-${place.lng}-${idx}`}
            type="button"
            onClick={() => {
              const shortLabel = place.displayName.split(",")[0]?.trim() || locationInput;
              setLocationInput(shortLabel);
              setSuggestions([]);
              applyCoordinates(place.lat, place.lng, shortLabel);
            }}
            className="w-full text-left px-3 py-2 text-xs hover:bg-[#FFF7DF] transition cursor-pointer"
          >
            <p className="font-bold text-[#1C1917] line-clamp-1">
              {place.displayName.split(",")[0]}
            </p>
            <p className="text-[10px] text-stone-500 line-clamp-1">
              {place.displayName}
            </p>
          </button>
        ))}
      </div>
    )}
  </div>

  {/* Manual branch dropdown */}
  <select
    value={selectedBranchId}
    onChange={(e) => {
      onSelectBranch(e.target.value);
      setLocationMsg("");
    }}
    className="w-full bg-white border-2 border-[#FDE047] rounded-xl px-3.5 py-2.5 text-sm font-semibold text-[#1C1917] outline-none focus:border-[#C81010]"
  >
    {BRANCHES.map((b) => {
      const km = branchDistances[b.id];
      return (
        <option key={b.id} value={b.id}>
          {t(b.name, b.nameTa)}
          {km !== undefined ? ` (${km} km)` : ""}
        </option>
      );
    })}
  </select>

  {locationMsg && (
    <p className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-2.5 py-1.5">
      {locationMsg}
    </p>
  )}
</div>

              {orderType === "Delivery" && (
                <input
                  type="text"
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  placeholder={t("Enter delivery address...", "டெலிவரி முகவரியை உள்ளிடவும்...")}
                  className="w-full bg-white border-2 border-stone-200 rounded-xl px-3.5 py-2 text-xs text-[#1C1917] placeholder:text-stone-400 outline-none focus:border-[#C81010]"
                />
              )}
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {placedOrder ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-3 py-12">
                  <CheckCircle2 className="w-16 h-16 text-emerald-600" />
                  <h4 className="font-display text-2xl font-bold text-[#1C1917]">
                    {t("Order Placed!", "ஆர்டர் செய்யப்பட்டது!")}
                  </h4>
                  <p className="text-sm font-extrabold text-[#C81010]">
                    {t("Order ID", "ஆர்டர் எண்")}: {placedOrder.orderId}
                  </p>
                  <p className="text-sm text-[#57534E] max-w-xs">
                    {t(selectedBranch.name, selectedBranch.nameTa)} · ₹{placedOrder.total}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 mt-3">
                    <button
                      onClick={() => {
                        const id = placedOrder.orderId;
                        handleClose();
                        router.push(`/track?orderId=${encodeURIComponent(id)}`);
                      }}
                      className="px-6 py-3 rounded-full bg-[#C81010] text-[#FFDF00] font-extrabold text-sm cursor-pointer shadow-md"
                    >
                      {t("Track Live Order", "நேரடி ஆர்டரை கண்காணிக்க")}
                    </button>
                    <button
                      onClick={handleClose}
                      className="px-5 py-3 rounded-full bg-stone-200 text-stone-800 font-bold text-sm cursor-pointer"
                    >
                      {t("Done", "முடிந்தது")}
                    </button>
                  </div>
                </div>
              ) : pending ? (
                <div className="space-y-3">
                  <button
                    onClick={() => {
                      setPending(null);
                      setError("");
                    }}
                    className="flex items-center gap-1.5 text-xs font-bold text-[#991B1B] cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> {t("Back to bag", "பைக்கு திரும்பு")}
                  </button>

                  <div className="rounded-xl bg-amber-100 border border-amber-300 px-3 py-2 text-[11px] font-bold text-amber-900">
                    DEMO MODE: no real money is charged
                  </div>

                  <h4 className="font-display text-lg font-bold">
                    {t("Choose payment method", "பணம் செலுத்தும் முறையை தேர்ந்தெடுக்கவும்")}
                  </h4>

                  {PAY_METHODS.map((m) => {
                    const Icon = m.icon;
                    const active = payMethod === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setPayMethod(m.id)}
                        className={`w-full flex items-center gap-3 p-3.5 rounded-2xl border-2 text-left transition cursor-pointer ${
                          active ? "border-[#C81010] bg-[#FFF7DF]" : "border-stone-200 bg-white"
                        }`}
                      >
                        <Icon className={`w-5 h-5 ${active ? "text-[#C81010]" : "text-stone-500"}`} />
                        <div>
                          <p className="text-sm font-extrabold">{t(m.en, m.ta)}</p>
                          <p className="text-[11px] text-stone-500">{m.sub}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-3 py-12">
                  <ShoppingBag className="w-12 h-12 text-stone-300" />
                  <p className="font-bold text-[#1C1917]">
                    {t("Your bag is empty", "உங்கள் பை காலியாக உள்ளது")}
                  </p>
                </div>
              ) : (
                cart.map(({ item, quantity }) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-white border border-stone-200 shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={t(item.name, item.nameTa)}
                        className="w-14 h-14 rounded-xl object-cover"
                      />
                      <div>
                        <h4 className="font-bold text-sm text-[#1C1917]">
                          {t(item.name, item.nameTa)}
                        </h4>
                        <p className="text-xs font-extrabold text-[#C81010] mt-0.5">
                          ₹{item.directPrice * quantity}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 bg-[#FFF7DF] rounded-full px-2 py-1 border border-[#FDE047]">
                      <button
                        onClick={() => onUpdateQty(item.id, -1)}
                        className="p-1 text-[#1C1917] hover:text-[#C81010] cursor-pointer"
                      >
                        {quantity === 1 ? (
                          <Trash2 className="w-3.5 h-3.5 text-red-600" />
                        ) : (
                          <Minus className="w-3.5 h-3.5" />
                        )}
                      </button>
                      <span className="text-xs font-extrabold w-4 text-center">{quantity}</span>
                      <button
                        onClick={() => onUpdateQty(item.id, 1)}
                        className="p-1 text-[#1C1917] hover:text-[#C81010] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer: details + totals (before payment) */}
            {cart.length > 0 && !pending && !placedOrder && (
              <div className="p-5 border-t border-stone-200 bg-[#FFF7DF] space-y-3 max-h-[60vh] overflow-y-auto">
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={t("Your name", "உங்கள் பெயர்")}
                    className="w-full bg-white border-2 border-stone-200 rounded-xl px-3 py-2 text-xs outline-none focus:border-[#C81010]"
                  />
                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                    placeholder={t("Phone number", "தொலைபேசி எண்")}
                    className="w-full bg-white border-2 border-stone-200 rounded-xl px-3 py-2 text-xs outline-none focus:border-[#C81010]"
                  />
                </div>

                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t("Notes (optional)", "குறிப்புகள் (விருப்பம்)")}
                  className="w-full bg-white border-2 border-stone-200 rounded-xl px-3 py-2 text-xs outline-none focus:border-[#C81010]"
                />

                <div className="space-y-1 text-sm font-semibold text-[#57534E]">
                  <div className="flex justify-between">
                    <span>{t("Subtotal", "கூட்டுத்தொகை")}</span>
                    <span>₹{subtotal}</span>
                  </div>
                  {orderType === "Delivery" && (
                    <div className="flex justify-between">
                      <span>{t("Delivery fee", "டெலிவரி கட்டணம்")}</span>
                      <span>{deliveryFee === 0 ? t("Free", "இலவசம்") : `₹${deliveryFee}`}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between text-base font-extrabold text-[#1C1917] pt-1">
                    <span>{t("Total", "மொத்தம்")}</span>
                    <span className="text-2xl text-[#C81010]">₹{total}</span>
                  </div>
                </div>

                {error && <p className="text-xs font-bold text-red-600">{error}</p>}

                <button
                  onClick={handleProceed}
                  disabled={submitting}
                  className="w-full py-4 rounded-full bg-[#C81010] hover:bg-[#A30D0D] disabled:opacity-60 text-[#FFDF00] font-extrabold text-sm shadow-lg transition cursor-pointer"
                >
                  {submitting ? (
                    <Loader2 className="w-4 h-4 animate-spin mx-auto" />
                  ) : (
                    <>{t("Proceed to Pay", "பணம் செலுத்த தொடரவும்")} ₹{total} →</>
                  )}
                </button>
              </div>
            )}

            {/* Footer: pay buttons (payment step) */}
            {pending && !placedOrder && (
              <div className="p-5 border-t border-stone-200 bg-[#FFF7DF] space-y-3">
                <div className="flex items-center justify-between text-base font-extrabold">
                  <span>{t("Total", "மொத்தம்")}</span>
                  <span className="text-2xl text-[#C81010]">₹{pending.total}</span>
                </div>

                {error && <p className="text-xs font-bold text-red-600">{error}</p>}

                <button
                  onClick={() => handlePay("success")}
                  disabled={submitting}
                  className="w-full py-4 rounded-full bg-[#C81010] hover:bg-[#A30D0D] disabled:opacity-60 text-[#FFDF00] font-extrabold text-sm shadow-lg transition cursor-pointer"
                >
                  {submitting ? (
                    <Loader2 className="w-4 h-4 animate-spin mx-auto" />
                  ) : (
                    <>{t("Pay", "செலுத்து")} ₹{pending.total}</>
                  )}
                </button>
                <button
                  onClick={() => handlePay("fail")}
                  disabled={submitting}
                  className="w-full text-[11px] font-bold text-stone-500 underline cursor-pointer"
                >
                  Demo: simulate failed payment
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

