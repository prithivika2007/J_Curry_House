"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Flame, UtensilsCrossed } from "lucide-react";
import { BRAND_INFO } from "@/data/restaurantData";
import { useLanguage } from "@/context/LanguageContext";

interface HeroSectionProps {
  onOrderNow: () => void;
}

export default function HeroSection({ onOrderNow }: HeroSectionProps) {
  const { lang, t } = useLanguage();
  const taClass = lang === "ta" ? "font-tamil" : "";

  return (
    <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-gradient-to-br from-[#D91616] via-[#B91C1C] to-[#8F1111] text-white border-b-4 border-[#FFDF00]">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full bg-[#FFDF00]/20 blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(#FFDF00_0.7px,transparent_0.7px)] [background-size:28px_28px] opacity-15" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`inline-flex flex-wrap items-center gap-2 px-4 py-2 rounded-full bg-[#FFDF00] text-[#1C1917] shadow-lg ${taClass}`}
            >
              <Sparkles className="w-4 h-4 text-[#B91C1C] shrink-0" />
              <span className="text-xs sm:text-sm font-extrabold">
                {t(
                  "No Dine-In • Takeaway & Delivery Available",
                  "உணவகத்தில் அமர்ந்து உண்ண வசதி இல்லை • பார்சல் மற்றும் டெலிவரி உண்டு"
                )}
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="space-y-2"
            >
              <p className={`text-lg sm:text-xl font-bold text-[#FFDF00] ${taClass}`}>
                {t(BRAND_INFO.city, BRAND_INFO.cityTa)}
              </p>
              <h1 className={`font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight text-white ${taClass}`}>
                {t("Curry That ", "வீட்டு சுவையில் ")}
                <span className="text-[#FFDF00]">
                  {t("Feels Like Home.", "குழம்பு வகைகள்.")}
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className={`text-base sm:text-lg text-white/90 max-w-2xl leading-relaxed ${taClass}`}
            >
              {t(
                "Famous for Signature Crab Masala and Prawns Thokku along with daily homestyle curries, meals, and tiffin across our branches.",
                "சிறப்பு நண்டு மசாலா மற்றும் இறால் தொக்குடன், தினசரி வீட்டு சுவை குழம்புகள், சாப்பாடு மற்றும் டிபன் வகைகள் எங்கள் கிளைகளில் கிடைக்கும்."
              )}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onOrderNow}
                className={`inline-flex items-center gap-2.5 bg-[#FFDF00] hover:bg-[#FFE838] text-[#1C1917] font-extrabold text-base px-7 py-4 rounded-full shadow-xl cursor-pointer ${taClass}`}
              >
                <UtensilsCrossed className="w-5 h-5 text-[#B91C1C]" />
                {t("Order Takeaway / Delivery", "பார்சல் / டெலிவரி ஆர்டர்")}
                <ArrowRight className="w-5 h-5 text-[#B91C1C]" />
              </motion.button>

              <a
                href="#menu"
                className={`inline-flex items-center gap-2 px-7 py-4 rounded-full border-2 border-white/70 hover:border-[#FFDF00] text-white hover:text-[#FFDF00] font-bold text-base transition bg-black/15 ${taClass}`}
              >
                {t("Explore Daily Menu", "தினசரி மெனு")}
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
              className={`grid grid-cols-3 gap-4 pt-6 border-t border-white/25 max-w-xl ${taClass}`}
            >
              <div>
                <p className="text-xl sm:text-2xl font-extrabold text-[#FFDF00]">3</p>
                <p className="text-xs text-white/85">
                  {t("Branches in Trichy", "திருச்சியில் 3 கிளைகள்")}
                </p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-extrabold text-[#FFDF00]">5% OFF</p>
                <p className="text-xs text-white/85">
                  {t("Above ₹400 in WhatsApp Group", "₹400 மேல் வாட்ஸ்அப் குழுவில்")}
                </p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-extrabold text-[#FFDF00]">100%</p>
                <p className="text-xs text-white/85">
                  {t("Homestyle Recipes", "வீட்டு மசாலா சுவை")}
                </p>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative mx-auto max-w-md"
            >
              <div className="relative rounded-3xl overflow-hidden border-4 border-[#FFDF00] bg-white shadow-2xl">
                <div className="relative h-80 sm:h-96 overflow-hidden">
                  <motion.img
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                    src="https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=80"
                    alt={t("Signature Crab Masala", "சிறப்பு நண்டு மசாலா")}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                  <div className="absolute top-4 left-4 bg-[#FFDF00] border-2 border-white p-1.5 rounded-2xl flex items-center gap-2.5 shadow-lg pr-3.5">
                    <img
                      src="/logo.png"
                      alt={t(BRAND_INFO.name, BRAND_INFO.nameTa)}
                      className="w-11 h-11 rounded-xl object-cover"
                    />
                    <div className={taClass}>
                      <p className="text-[10px] uppercase tracking-wider font-extrabold text-[#B91C1C]">
                        {t("Signature Dishes", "சிறப்பு உணவுகள்")}
                      </p>
                      <p className="text-xs font-extrabold text-[#1C1917]">
                        {t("Crab & Prawns", "நண்டு & இறால்")}
                      </p>
                    </div>
                  </div>

                  <div className="absolute top-4 right-4 bg-[#C81010] border-2 border-[#FFDF00] px-3 py-1.5 rounded-xl text-right shadow-lg">
                    <span className="text-base font-extrabold text-[#FFDF00]">₹130</span>
                  </div>

                  <div className={`absolute bottom-4 inset-x-4 ${taClass}`}>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#FFDF00] mb-1">
                      <Flame className="w-3.5 h-3.5" /> {t("Chef Special", "சிறப்பு சுவை")}
                    </span>
                    <h3 className="font-display text-2xl font-bold text-white">
                      {t("Crab Masala & Prawns Thokku", "நண்டு மசாலா & இறால் தொக்கு")}
                    </h3>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}