"use client";

import React from "react";
import { motion } from "framer-motion";
import { Flame, Plus, Award } from "lucide-react";
import type { MenuItem } from "@/data/restaurantData";
import { useContent } from "@/context/ContentContext";
import { useLanguage } from "@/context/LanguageContext";

interface SignatureSectionProps {
  onAddToCart: (item: MenuItem) => void;
}

export default function SignatureSection({ onAddToCart }: SignatureSectionProps) {
    const { MENU_ITEMS } = useContent();
  const { lang, t } = useLanguage();
  const taClass = lang === "ta" ? "font-tamil" : "";
  const signatures = MENU_ITEMS.filter((item) => item.isSignature);

  const spiceLabel = (level: MenuItem["spiceLevel"]) => {
    if (lang !== "ta") return level;
    if (level === "Spicy") return "காரம்";
    if (level === "Medium") return "மிதமான காரம்";
    return "குறைந்த காரம்";
  };

  return (
    <section id="signature" className="py-20 bg-[#FFFDF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`text-center max-w-3xl mx-auto mb-14 space-y-3 ${taClass}`}
        >
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#FFDF00] text-[#991B1B] text-xs font-extrabold uppercase tracking-wider shadow-sm">
            <Award className="w-3.5 h-3.5" /> {t("Signature Dishes", "சிறப்பு உணவுகள்")}
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#1C1917]">
            {t("Famous for ", "பிரபலமான ")}
            <span className="text-[#C81010]">
              {t("Crab & Prawns", "நண்டு மற்றும் இறால்")}
            </span>
          </h2>
          <p className="text-sm sm:text-base text-[#57534E]">
            {t(
              "Freshly cooked signature crab and prawns dishes prepared with traditional spices.",
              "பாரம்பரிய மசாலாக்களுடன் சுவையாக சமைக்கப்படும் சிறப்பு நண்டு மற்றும் இறால் உணவுகள்."
            )}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {signatures.map((dish, idx) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              whileHover={{ y: -8 }}
              className="group relative rounded-3xl overflow-hidden bg-white border-2 border-[#FDE047] hover:border-[#C81010] shadow-lg hover:shadow-2xl transition-all flex flex-col"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={dish.image}
                  alt={t(dish.name, dish.nameTa)}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

                <div className={`absolute top-3.5 left-3.5 flex items-center gap-2 ${taClass}`}>
                  <span className="px-3 py-1 rounded-full bg-[#C81010] text-white text-xs font-extrabold shadow">
                    {t("Signature", "சிறப்பு")}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[#FFDF00] text-[#1C1917] text-xs font-extrabold flex items-center gap-1">
                    <Flame className="w-3 h-3 text-[#C81010]" /> {spiceLabel(dish.spiceLevel)}
                  </span>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div className={taClass}>
                  <h3 className="font-display text-2xl font-bold text-[#1C1917]">
                    {t(dish.name, dish.nameTa)}
                  </h3>
                  <p className="text-sm text-[#57534E] mt-2.5 leading-relaxed">
                    {t(dish.description, dish.descriptionTa)}
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-200 flex items-center justify-between">
                  <span className="text-2xl font-extrabold text-[#C81010]">₹{dish.directPrice}</span>

                  <motion.button
                    whileTap={{ scale: 0.94 }}
                    onClick={() => onAddToCart(dish)}
                    className={`inline-flex items-center gap-1.5 bg-[#C81010] hover:bg-[#A30D0D] text-[#FFDF00] font-extrabold text-sm px-4 py-2.5 rounded-full shadow-md cursor-pointer ${taClass}`}
                  >
                    <Plus className="w-4 h-4 stroke-[2.5]" />
                    {t("Add to Bag", "சேர்க்கவும்")}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}