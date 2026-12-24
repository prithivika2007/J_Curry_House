"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Percent, MessageCircle, CheckCircle2, ExternalLink, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useContent } from "@/context/ContentContext";
import { useLanguage } from "@/context/LanguageContext";

export default function DiscountsPage() {
  const { DISCOUNT_OFFERS } = useContent();
  const { lang, t } = useLanguage();
  const taClass = lang === "ta" ? "font-tamil" : "";

  return (
    <div className={`min-h-screen bg-[#FFFDF7] text-[#1C1917] flex flex-col ${taClass}`}>
      <Navbar />

      <section className="pt-32 pb-16 bg-gradient-to-br from-[#D91616] to-[#991B1B] text-white border-b-4 border-[#FFDF00]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#FFDF00] text-[#1C1917] text-xs font-extrabold uppercase tracking-wider">
            <Percent className="w-3.5 h-3.5 text-[#C81010]" />{" "}
            {t("Discounts & Offers", "சலுகைகள் மற்றும் தள்ளுபடிகள்")}
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold">
            {t("Special ", "சிறப்பு ")}
            <span className="text-[#FFDF00]">{t("Discounts", "தள்ளுபடிகள்")}</span>
          </h1>
          <p className="text-sm sm:text-base text-white/90 max-w-2xl mx-auto">
            {t(
              "Join our WhatsApp Community for 5% off above ₹400 and hourly flash discounts.",
              "₹400-க்கு மேல் 5% தள்ளுபடி மற்றும் மணி நேர சிறப்பு சலுகைகளுக்கு வாட்ஸ்அப் குழுவில் இணையுங்கள்."
            )}
          </p>
        </div>
      </section>

      <main className="flex-1 py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid md:grid-cols-2 gap-8">
          {DISCOUNT_OFFERS.map((offer, idx) => (
            <motion.div
              key={offer.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`rounded-3xl p-7 border-3 flex flex-col justify-between shadow-lg ${
                offer.isWhatsAppOnly
                  ? "bg-[#FFDF00] border-[#C81010] text-[#1C1917]"
                  : "bg-white border-[#FDE047] text-[#1C1917]"
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-[#1C1917] text-[#FFDF00]">
                    {t(offer.badge, offer.badgeTa)}
                  </span>
                  <span className="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-[#C81010] text-white">
                    {t(offer.discountText, offer.discountTextTa)}
                  </span>
                </div>

                <h2 className="font-display text-2xl font-extrabold">
                  {t(offer.title, offer.titleTa)}
                </h2>

                <p className="text-sm text-stone-800 leading-relaxed">
                  {t(offer.description, offer.descriptionTa)}
                </p>

                <div className="space-y-2 pt-2 border-t border-black/10">
                  {(lang === "ta" ? offer.termsTa : offer.terms).map((term, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs font-semibold">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{term}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-6">
                {offer.isWhatsAppOnly ? (
                  <a
                    href={offer.ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm py-3.5 px-5 rounded-full shadow transition"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    {t(offer.ctaLabel, offer.ctaLabelTa)}
                    <ExternalLink className="w-4 h-4" />
                  </a>
                ) : (
                  <Link
                    href={offer.ctaHref}
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#C81010] hover:bg-[#A30D0D] text-[#FFDF00] font-extrabold text-sm py-3.5 px-5 rounded-full shadow transition"
                  >
                    {t(offer.ctaLabel, offer.ctaLabelTa)}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}