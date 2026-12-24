"use client";

import React from "react";
import { useContent } from "@/context/ContentContext";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { BRAND_INFO } = useContent();
  const { lang, t } = useLanguage();
  const taClass = lang === "ta" ? "font-tamil" : "";

  return (
    <footer className={`bg-[#991B1B] border-t-4 border-[#FFDF00] py-12 text-white ${taClass}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img
            src="/logo.png"
            alt={t(BRAND_INFO.name, BRAND_INFO.nameTa)}
            className="w-14 h-14 rounded-2xl object-cover border-2 border-[#FFDF00] bg-[#FFDF00]"
          />
          <div>
            <p className="font-display text-2xl font-extrabold text-[#FFDF00]">
              {t(BRAND_INFO.name, BRAND_INFO.nameTa)}
            </p>
            <p className="text-xs text-white/85 mt-1">
              {t(BRAND_INFO.tagline, BRAND_INFO.taglineTa)} •{" "}
              {t(
                "No Dine-In • Takeaway & Delivery",
                "உணவகத்தில் அமர்ந்து உண்ண வசதி இல்லை • பார்சல் மற்றும் டெலிவரி"
              )}
            </p>
          </div>
        </div>

        <div className="text-xs text-white/80 space-y-1 sm:text-right">
          <p>
            © {new Date().getFullYear()} {t(BRAND_INFO.name, BRAND_INFO.nameTa)}
          </p>
        </div>
      </div>
    </footer>
  );
}