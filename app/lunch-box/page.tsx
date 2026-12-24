"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, Clock, CheckCircle2, Leaf, Flame, Truck, Store } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useContent } from "@/context/ContentContext";
import { useLanguage } from "@/context/LanguageContext";

export default function LunchBoxPage() {
  const { LUNCH_BOX_PLANS, BRANCHES } = useContent();
  const { lang, t } = useLanguage();
  const taClass = lang === "ta" ? "font-tamil" : "";

  const [selectedPlanId, setSelectedPlanId] = useState(LUNCH_BOX_PLANS[1].id);
  const [quantity, setQuantity] = useState(1);
  const [mode, setMode] = useState<"Takeaway" | "Delivery">("Delivery");
  const [branchId, setBranchId] = useState(BRANCHES[0].id);
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [addressOrTime, setAddressOrTime] = useState("");
  const [booked, setBooked] = useState(false);

  const selectedPlan =
    LUNCH_BOX_PLANS.find((p) => p.id === selectedPlanId) || LUNCH_BOX_PLANS[1];

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    setBooked(true);
  };

  return (
    <div className={`min-h-screen bg-[#FFFDF7] text-[#1C1917] flex flex-col ${taClass}`}>
      <Navbar />

      <section className="pt-32 pb-16 bg-gradient-to-br from-[#D91616] to-[#991B1B] text-white border-b-4 border-[#FFDF00]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#FFDF00] text-[#1C1917] text-xs font-extrabold uppercase tracking-wider">
            <Briefcase className="w-3.5 h-3.5 text-[#C81010]" />{" "}
            {t("Lunch Box Pre-Orders", "லஞ்ச் பாக்ஸ் முன்பதிவு")}
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold">
            {t("Lunch Box ", "மதிய உணவு ")}
            <span className="text-[#FFDF00]">{t("Pre-Orders", "முன்பதிவு")}</span>
          </h1>
          <p className="text-sm sm:text-base text-white/90 max-w-2xl mx-auto">
            {t(
              "Pre-order your lunch box in advance for takeaway or delivery.",
              "பார்சல் அல்லது டெலிவரிக்கு உங்கள் மதிய உணவு பாக்ஸை முன்கூட்டியே முன்பதிவு செய்யுங்கள்."
            )}
          </p>
        </div>
      </section>

      <main className="flex-1 py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-16">
        <div className="grid md:grid-cols-3 gap-7">
          {LUNCH_BOX_PLANS.map((plan, idx) => {
            const active = plan.id === selectedPlanId;
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className={`rounded-3xl p-7 border-3 flex flex-col justify-between shadow-md transition ${
                  active ? "bg-[#FFF7DF] border-[#C81010]" : "bg-white border-[#FDE047]"
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1 text-[11px] font-extrabold px-3 py-1 rounded-full ${
                        plan.isVeg ? "bg-emerald-100 text-emerald-800" : "bg-[#C81010] text-white"
                      }`}
                    >
                      {plan.isVeg ? (
                        <>
                          <Leaf className="w-3 h-3" /> {t("Veg", "சைவம்")}
                        </>
                      ) : (
                        <>
                          <Flame className="w-3 h-3 text-[#FFDF00]" /> {t("Non-Veg", "அசைவம்")}
                        </>
                      )}
                    </span>
                    <span className="text-2xl font-extrabold text-[#C81010]">₹{plan.price}</span>
                  </div>

                  <h2 className="font-display text-2xl font-extrabold">
                    {t(plan.name, plan.nameTa)}
                  </h2>

                  <div className="text-xs font-bold bg-stone-100 rounded-xl p-3 space-y-1">
                    <p className="flex items-center gap-1.5 text-[#C81010]">
                      <Clock className="w-3.5 h-3.5" /> {t(plan.cutOffTime, plan.cutOffTimeTa)}
                    </p>
                    <p className="text-stone-600">
                      {t(plan.deliveryWindow, plan.deliveryWindowTa)}
                    </p>
                  </div>

                  <ul className="space-y-2 pt-2 border-t border-stone-200">
                    {(lang === "ta" ? plan.itemsTa : plan.items).map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs font-semibold text-stone-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedPlanId(plan.id)}
                  className={`mt-6 w-full py-3 rounded-full font-extrabold text-xs transition cursor-pointer ${
                    active
                      ? "bg-[#C81010] text-[#FFDF00]"
                      : "bg-[#FFDF00] hover:bg-[#C81010] text-[#1C1917] hover:text-white"
                  }`}
                >
                  {active
                    ? t("Selected Box", "தேர்ந்தெடுக்கப்பட்டது")
                    : t("Pre-Order Box", "முன்பதிவு செய்ய")}
                </button>
              </motion.div>
            );
          })}
        </div>

        <div className="max-w-2xl mx-auto rounded-3xl bg-white border-4 border-[#FFDF00] p-8 sm:p-10 shadow-xl">
          <h2 className="font-display text-3xl font-extrabold text-center mb-6">
            {t("Pre-Order Lunch Box", "லஞ்ச் பாக்ஸ் முன்பதிவு")}
          </h2>

          {booked ? (
            <div className="text-center py-8 space-y-4">
              <CheckCircle2 className="w-16 h-16 text-emerald-600 mx-auto" />
              <h3 className="font-display text-2xl font-extrabold">
                {t("Lunch Box Pre-Ordered", "முன்பதிவு பதிவு செய்யப்பட்டது")}
              </h3>
              <button
                onClick={() => setBooked(false)}
                className="px-6 py-3 rounded-full bg-[#C81010] text-[#FFDF00] font-extrabold text-xs cursor-pointer"
              >
                {t("Order Another", "மீண்டும் ஆர்டர் செய்")}
              </button>
            </div>
          ) : (
            <form onSubmit={handleBook} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setMode("Takeaway")}
                  className={`flex items-center justify-center gap-1.5 py-3 rounded-xl text-xs font-extrabold border-2 cursor-pointer ${
                    mode === "Takeaway"
                      ? "bg-[#C81010] text-[#FFDF00] border-[#C81010]"
                      : "bg-white border-stone-200"
                  }`}
                >
                  <Store className="w-4 h-4" /> {t("Takeaway", "பார்சல்")}
                </button>
                <button
                  type="button"
                  onClick={() => setMode("Delivery")}
                  className={`flex items-center justify-center gap-1.5 py-3 rounded-xl text-xs font-extrabold border-2 cursor-pointer ${
                    mode === "Delivery"
                      ? "bg-[#C81010] text-[#FFDF00] border-[#C81010]"
                      : "bg-white border-stone-200"
                  }`}
                >
                  <Truck className="w-4 h-4" /> {t("Delivery", "டெலிவரி")}
                </button>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-extrabold uppercase mb-1">
                    {t("Lunch Box", "லஞ்ச் பாக்ஸ்")}
                  </label>
                  <input
                    type="text"
                    readOnly
                    value={t(selectedPlan.name, selectedPlan.nameTa)}
                    className="w-full px-4 py-3 rounded-xl border-2 border-[#FDE047] bg-[#FFF7DF] font-bold text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold uppercase mb-1">
                    {t("Quantity", "எண்ணிக்கை")}
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={50}
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="w-full px-4 py-3 rounded-xl border-2 border-stone-200 text-sm font-bold"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-extrabold uppercase mb-1">
                    {t("Name *", "பெயர் *")}
                  </label>
                  <input
                    required
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border-2 border-stone-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold uppercase mb-1">
                    {t("Phone *", "தொலைபேசி எண் *")}
                  </label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border-2 border-stone-200 text-sm"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-extrabold uppercase mb-1">
                    {t("Branch", "கிளை")}
                  </label>
                  <select
                    value={branchId}
                    onChange={(e) => setBranchId(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border-2 border-stone-200 text-sm bg-white"
                  >
                    {BRANCHES.map((b) => (
                      <option key={b.id} value={b.id}>
                        {t(b.name, b.nameTa)}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-extrabold uppercase mb-1">
                    {mode === "Delivery"
                      ? t("Delivery Address *", "டெலிவரி முகவரி *")
                      : t("Pickup Time *", "நேரம் *")}
                  </label>
                  <input
                    required
                    type="text"
                    value={addressOrTime}
                    onChange={(e) => setAddressOrTime(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border-2 border-stone-200 text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-full bg-[#C81010] hover:bg-[#A30D0D] text-[#FFDF00] font-extrabold text-sm shadow-lg transition cursor-pointer"
              >
                {t("Pre-Order Now", "முன்பதிவு செய்")} →
              </button>
            </form>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}