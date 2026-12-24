"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Leaf, MessageCircle, CheckCircle2, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useContent } from "@/context/ContentContext";
import { useLanguage } from "@/context/LanguageContext";

export default function SeasonalFruitsPage() {
  const { SEASONAL_FRUITS, BRAND_INFO } = useContent();
  const { lang, t } = useLanguage();
  const taClass = lang === "ta" ? "font-tamil" : "";
  const [reservedFruit, setReservedFruit] = useState<string | null>(null);

  return (
    <div className={`min-h-screen bg-[#FFFDF7] text-[#1C1917] flex flex-col ${taClass}`}>
      <Navbar />

      <section className="pt-32 pb-16 bg-gradient-to-br from-[#D91616] to-[#991B1B] text-white border-b-4 border-[#FFDF00]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#FFDF00] text-[#1C1917] text-xs font-extrabold uppercase tracking-wider">
            <Leaf className="w-3.5 h-3.5 text-emerald-700" />{" "}
            {t("Seasonal Fruits", "பருவகால பழங்கள்")}
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold">
            {t("Fresh ", "புதிய ")}
            <span className="text-[#FFDF00]">{t("Seasonal Fruits", "பருவகால பழங்கள்")}</span>
          </h1>
          <p className="text-sm sm:text-base text-white/90 max-w-2xl mx-auto">
            {t(
              "Occasional seasonal fruits available in limited batches.",
              "பருவகாலத்தில் குறிப்பிட்ட அளவில் கிடைக்கும் புதிய பழங்கள்."
            )}
          </p>
        </div>
      </section>

      <main className="flex-1 py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-14">
        {reservedFruit && (
          <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-500 p-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-sm font-bold text-emerald-900">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>{reservedFruit}</span>
            </div>
            <button
              onClick={() => setReservedFruit(null)}
              className="text-xs font-extrabold text-emerald-800 underline cursor-pointer"
            >
              {t("Close", "மூடு")}
            </button>
          </div>
        )}

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {SEASONAL_FRUITS.map((fruit, idx) => (
            <motion.div
              key={fruit.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="rounded-3xl overflow-hidden bg-white border-2 border-[#FDE047] hover:border-[#C81010] shadow-md flex flex-col justify-between transition"
            >
              <div>
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={fruit.image}
                    alt={t(fruit.name, fruit.nameTa)}
                    className="w-full h-full object-cover"
                  />
                  <span
                    className={`absolute top-3 left-3 text-[11px] font-extrabold px-3 py-1 rounded-full shadow ${
                      fruit.availability === "Available Now"
                        ? "bg-emerald-600 text-white"
                        : fruit.availability === "Pre-Book Harvest"
                        ? "bg-[#FFDF00] text-[#1C1917]"
                        : "bg-stone-800 text-white"
                    }`}
                  >
                    {t(fruit.availability, fruit.availabilityTa)}
                  </span>
                </div>

                <div className="p-5 space-y-2.5">
                  <h2 className="font-display text-xl font-extrabold leading-snug">
                    {t(fruit.name, fruit.nameTa)}
                  </h2>
                  <p className="text-[11px] font-bold text-emerald-700 flex items-center gap-1">
                    <MapPin className="w-3 h-3 shrink-0" /> {t(fruit.origin, fruit.originTa)}
                  </p>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {t(fruit.description, fruit.descriptionTa)}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
                <div>
                  <span className="text-xl font-extrabold text-[#C81010]">₹{fruit.price}</span>
                  <span className="text-[11px] text-stone-500 block">
                    {t(fruit.unit, fruit.unitTa)}
                  </span>
                </div>

                <button
                  onClick={() => setReservedFruit(t(fruit.name, fruit.nameTa))}
                  className="px-4 py-2 rounded-full bg-[#FFDF00] hover:bg-[#C81010] text-[#1C1917] hover:text-white font-extrabold text-xs transition cursor-pointer"
                >
                  {t("Reserve", "முன்பதிவு")}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="rounded-3xl bg-[#FFDF00] border-4 border-[#C81010] p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <h3 className="font-display text-2xl font-extrabold text-[#1C1917]">
            {t(
              "Join WhatsApp Community for Seasonal Fruit Updates",
              "பருவகால பழங்கள் தகவலுக்கு வாட்ஸ்அப் குழுவில் இணையுங்கள்"
            )}
          </h3>
          <a
            href={BRAND_INFO.whatsappCommunityLink}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm px-7 py-4 rounded-full shadow-lg"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            {t("Join WhatsApp", "வாட்ஸ்அப் குழு")}
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
}