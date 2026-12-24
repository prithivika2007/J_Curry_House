"use client";

import React from "react";
import { motion } from "framer-motion";
import { MessageCircle, Clock, Percent, CheckCircle2, ExternalLink } from "lucide-react";
import { useContent } from "@/context/ContentContext";
import { useLanguage } from "@/context/LanguageContext";

export default function OffersCommunitySection() {
  const { BRAND_INFO } = useContent();
  const { lang, t } = useLanguage();
  const taClass = lang === "ta" ? "font-tamil" : "";

  return (
    <section id="offers" className="py-20 bg-[#FFFDF7]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`rounded-3xl bg-[#FFDF00] p-8 sm:p-12 border-4 border-[#C81010] shadow-xl text-[#1C1917] ${taClass}`}
        >
          <div className="space-y-6">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1C1917] text-[#FFDF00] text-xs font-extrabold uppercase tracking-wider">
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
              {t("WhatsApp Community", "வாட்ஸ்அப் குழு")}
            </span>

            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#1C1917] leading-tight">
              {t(BRAND_INFO.whatsappOffer.title, BRAND_INFO.whatsappOffer.titleTa)}
            </h2>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-white/90 border border-[#C81010]/20">
                <Percent className="w-5 h-5 text-[#C81010] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-extrabold text-[#1C1917]">
                    {t("5% Off Above ₹400", "₹400 மேல் 5% தள்ளுபடி")}
                  </p>
                  <p className="text-xs text-stone-700">
                    {t(
                      "For WhatsApp community members only",
                      "வாட்ஸ்அப் குழு உறுப்பினர்களுக்கு மட்டும்"
                    )}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-white/90 border border-[#C81010]/20">
                <Clock className="w-5 h-5 text-[#C81010] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-extrabold text-[#1C1917]">
                    {t("Hourly Discounts", "மணி நேர தள்ளுபடிகள்")}
                  </p>
                  <p className="text-xs text-stone-700">
                    {t("Shared in the WhatsApp community", "வாட்ஸ்அப் குழுவில் அறிவிக்கப்படும்")}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-2.5 pt-1">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#991B1B]">
                {t("Why Join Our WhatsApp Community?", "வாட்ஸ்அப் குழுவில் ஏன் இணைய வேண்டும்?")}
              </p>
              {BRAND_INFO.whatsappOffer.perks.map((perk, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-sm font-medium text-[#1C1917]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{t(perk.en, perk.ta)}</span>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={BRAND_INFO.whatsappCommunityLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm px-8 py-4 rounded-full shadow-lg transition"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                {t("Join WhatsApp Community", "வாட்ஸ்அப் குழுவில் இணையுங்கள்")}
                <ExternalLink className="w-4 h-4" />
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}