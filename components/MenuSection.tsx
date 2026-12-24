"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Flame, Plus, Sparkles, Leaf } from "lucide-react";
import type { MenuItem } from "@/data/restaurantData";
import { useContent } from "@/context/ContentContext";
import { useLanguage } from "@/context/LanguageContext";

interface MenuSectionProps {
  onAddToCart: (item: MenuItem) => void;
}

const CATEGORY_LIST = [
  { key: "All", en: "All", ta: "அனைத்தும்" },
  { key: "Signature", en: "Signature", ta: "சிறப்பு உணவுகள்" },
  { key: "Non-Veg Kulambu", en: "Non-Veg Kulambu", ta: "அசைவ குழம்பு" },
  { key: "Veg Kulambu & Sides", en: "Veg Kulambu & Sides", ta: "சைவ குழம்பு வகைகள்" },
  { key: "Dry & Fry", en: "Dry & Fry", ta: "வறுவல் வகைகள்" },
  { key: "Gravy & Masala", en: "Gravy & Masala", ta: "கிரேவி & மசாலா" },
  { key: "Meals & Combos", en: "Meals & Combos", ta: "சாப்பாடு வகைகள்" },
  { key: "Tiffin & Rice", en: "Tiffin & Rice", ta: "டிபன் & சாதம்" },
] as const;

export default function MenuSection({ onAddToCart }: MenuSectionProps) {
    const { MENU_ITEMS } = useContent();
  const { lang, t } = useLanguage();
  const taClass = lang === "ta" ? "font-tamil" : "";
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [vegOnly, setVegOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const todaysSpecials = useMemo(() => MENU_ITEMS.filter((item) => item.isTodaySpecial), []);

  const filteredMenu = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCat = selectedCategory === "All" || item.category === selectedCategory;
      const matchesVeg = !vegOnly || item.isVeg;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.nameTa.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.descriptionTa.toLowerCase().includes(q);
      return matchesCat && matchesVeg && matchesSearch;
    });
  }, [selectedCategory, vegOnly, searchQuery]);

  return (
    <section id="menu" className="py-20 bg-[#FFF7DF] border-y-2 border-[#FDE047]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* TODAY'S SPECIAL */}
        <div id="special" className="scroll-mt-28">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className={taClass}>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-white bg-[#C81010] px-3.5 py-1.5 rounded-full mb-2 shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-[#FFDF00]" />{" "}
                {t("Today's Special", "இன்றைய சிறப்பு")}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#1C1917]">
                {t("Today's ", "இன்றைய ")}
                <span className="text-[#C81010]">{t("Specials", "சிறப்பு உணவுகள்")}</span>
              </h2>
            </div>
            <p className={`text-sm text-[#57534E] max-w-md ${taClass}`}>
              {t(
                "Freshly prepared dishes available for takeaway and delivery.",
                "பார்சல் மற்றும் டெலிவரிக்கு கிடைக்கும் இன்றைய புதிய உணவுகள்."
              )}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {todaysSpecials.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -5 }}
                className="rounded-2xl bg-white border-2 border-[#FDE047] hover:border-[#C81010] p-3.5 flex flex-col justify-between shadow-md transition"
              >
                <div>
                  <div className="relative h-32 rounded-xl overflow-hidden mb-3">
                    <img
                      src={item.image}
                      alt={t(item.name, item.nameTa)}
                      className="w-full h-full object-cover"
                    />
                    <span
                      className={`absolute top-2 left-2 text-[10px] font-extrabold uppercase bg-[#FFDF00] text-[#1C1917] px-2.5 py-0.5 rounded-full shadow ${taClass}`}
                    >
                      {t("Today Special", "இன்றைய சிறப்பு")}
                    </span>
                  </div>
                  <h3 className={`font-bold text-sm text-[#1C1917] line-clamp-1 ${taClass}`}>
                    {t(item.name, item.nameTa)}
                  </h3>
                </div>

                <div className="mt-3 pt-2.5 border-t border-stone-100 flex items-center justify-between">
                  <span className="font-extrabold text-base text-[#C81010]">₹{item.directPrice}</span>
                  <button
                    onClick={() => onAddToCart(item)}
                    className={`text-xs font-extrabold bg-[#C81010] hover:bg-[#FFDF00] text-white hover:text-[#1C1917] px-3 py-1.5 rounded-full transition cursor-pointer ${taClass}`}
                  >
                    {t("+ Add", "+ சேர்")}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* DAILY MENU */}
        <div>
          <div className={`text-center max-w-2xl mx-auto mb-10 space-y-2 ${taClass}`}>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#1C1917]">
              {t("Daily ", "தினசரி ")}
              <span className="text-[#C81010]">{t("Menu", "மெனு")}</span>
            </h2>
            <p className="text-sm text-[#57534E]">
              {t(
                "Fresh homestyle dishes across all our branches.",
                "எங்கள் அனைத்து கிளைகளிலும் கிடைக்கும் தினசரி உணவுகள்."
              )}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-stone-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t("Search dishes...", "உணவுகளை தேடுங்கள்...")}
                className={`w-full pl-11 pr-4 py-3 rounded-full bg-white border-2 border-[#FDE047] focus:border-[#C81010] outline-none text-sm text-[#1C1917] placeholder:text-stone-400 shadow-sm ${taClass}`}
              />
            </div>

            <button
              onClick={() => setVegOnly(!vegOnly)}
              className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs font-extrabold border-2 transition cursor-pointer ${taClass} ${
                vegOnly
                  ? "bg-emerald-600 border-emerald-600 text-white shadow"
                  : "bg-white border-stone-200 text-[#1C1917] hover:border-emerald-600"
              }`}
            >
              <Leaf className={`w-4 h-4 ${vegOnly ? "text-white" : "text-emerald-600"}`} />
              {vegOnly ? t("Veg Only", "சைவம் மட்டும்") : t("Filter: Veg Only", "சைவம் மட்டும்")}
            </button>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8">
            {CATEGORY_LIST.map((cat) => {
              const active = selectedCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`whitespace-nowrap px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold transition cursor-pointer ${taClass} ${
                    active
                      ? "bg-[#C81010] text-[#FFDF00] shadow-md"
                      : "bg-white text-[#1C1917] hover:bg-[#FFDF00]/40 border border-stone-200"
                  }`}
                >
                  {t(cat.en, cat.ta)}
                </button>
              );
            })}
          </div>

          <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredMenu.map((item) => (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  className="group rounded-2xl bg-white border-2 border-stone-100 hover:border-[#C81010] p-4 flex gap-4 shadow-sm hover:shadow-lg transition-all"
                >
                  <div className="relative w-28 h-28 rounded-xl overflow-hidden shrink-0">
                    <img
                      src={item.image}
                      alt={t(item.name, item.nameTa)}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <span
                      className={`absolute top-1.5 left-1.5 w-4 h-4 rounded-sm bg-white flex items-center justify-center border ${
                        item.isVeg ? "border-emerald-600" : "border-red-600"
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          item.isVeg ? "bg-emerald-600" : "bg-red-600"
                        }`}
                      />
                    </span>
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div className={taClass}>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-bold text-base text-[#1C1917] leading-snug">
                          {t(item.name, item.nameTa)}
                        </h3>
                        {item.spiceLevel === "Spicy" && (
                          <span className="text-[10px] text-orange-600 flex items-center gap-0.5 font-bold shrink-0">
                            <Flame className="w-3 h-3" /> {t("Spicy", "காரம்")}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#57534E] line-clamp-2 mt-1">
                        {t(item.description, item.descriptionTa)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-3 pt-2 border-t border-stone-100">
                      <span className="text-lg font-extrabold text-[#C81010]">
                        ₹{item.directPrice}
                      </span>

                      <motion.button
                        whileTap={{ scale: 0.92 }}
                        onClick={() => onAddToCart(item)}
                        className={`inline-flex items-center gap-1 bg-[#FFDF00] hover:bg-[#C81010] text-[#1C1917] hover:text-white text-xs font-extrabold px-3.5 py-1.5 rounded-full transition cursor-pointer ${taClass}`}
                      >
                        <Plus className="w-3.5 h-3.5" /> {t("Add", "சேர்")}
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}