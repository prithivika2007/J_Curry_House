"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Navigation, ShoppingBag } from "lucide-react";
import { useContent } from "@/context/ContentContext";
import { useLanguage } from "@/context/LanguageContext";

interface BranchesSectionProps {
  onSelectBranchForOrder: (branchId: string) => void;
}

export default function BranchesSection({ onSelectBranchForOrder }: BranchesSectionProps) {
  const { BRANCHES, BRAND_INFO } = useContent();
  const { lang, t } = useLanguage();
  const taClass = lang === "ta" ? "font-tamil" : "";

  return (
    <section id="branches" className="py-20 bg-[#FFF7DF] border-t-2 border-[#FDE047]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`text-center max-w-3xl mx-auto mb-14 space-y-3 ${taClass}`}
        >
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#C81010] text-[#FFDF00] text-xs font-extrabold uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5" /> {t("Our Branches", "எங்கள் கிளைகள்")}
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#1C1917]">
            {t("Our ", "எங்கள் ")}
            <span className="text-[#C81010]">{t("Branches", "கிளைகள்")}</span>
          </h2>
          <p className="text-sm sm:text-base text-[#57534E]">
            {t(
              "No dine-in. Takeaway and delivery available across all branches.",
              "உணவகத்தில் அமர்ந்து உண்ண வசதி இல்லை. அனைத்து கிளைகளிலும் பார்சல் மற்றும் டெலிவரி உண்டு."
            )}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-7">
          {BRANCHES.map((branch, idx) => (
            <motion.div
              key={branch.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="rounded-3xl bg-white border-2 border-[#FDE047] hover:border-[#C81010] p-6 flex flex-col justify-between shadow-md hover:shadow-xl transition-all"
            >
              <div className={`space-y-4 ${taClass}`}>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full ${
                      branch.type === "Head Office"
                        ? "bg-[#C81010] text-white"
                        : "bg-[#FFDF00] text-[#1C1917]"
                    }`}
                  >
                    {t(branch.type, branch.typeTa)}
                  </span>
                  <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                    {t(branch.serviceBadge, branch.serviceBadgeTa)}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold text-[#1C1917]">
                    {t(branch.name, branch.nameTa)}
                  </h3>
                  <p className="text-sm text-[#57534E] mt-2 leading-relaxed">
                    {t(branch.address, branch.addressTa)} –{" "}
                    <span className="text-[#C81010] font-extrabold">{branch.pincode}</span>
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs font-semibold text-[#1C1917] bg-[#FFF7DF] px-3.5 py-2.5 rounded-xl border border-[#FDE047]">
                  <Clock className="w-4 h-4 text-[#C81010] shrink-0" />
                  <span>{t(branch.timings, branch.timingsTa)}</span>
                </div>

                <div className="space-y-1.5 pt-1">
                  <p className="text-[11px] uppercase tracking-wider font-extrabold text-stone-400">
                    {t("Phone Numbers", "தொடர்பு எண்கள்")}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {branch.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold bg-stone-100 hover:bg-[#C81010] text-[#1C1917] hover:text-white px-3 py-1.5 rounded-full transition"
                      >
                        <Phone className="w-3 h-3" />
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className={`pt-6 mt-6 border-t border-stone-100 flex items-center gap-3 ${taClass}`}>
                <button
                  onClick={() => onSelectBranchForOrder(branch.id)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#C81010] hover:bg-[#A30D0D] text-[#FFDF00] font-extrabold text-xs py-3 px-4 rounded-full transition cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  {t("Order From Here", "இங்கிருந்து ஆர்டர்")}
                </button>
                <a
                  href={branch.mapQuery}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1 bg-[#FFDF00] hover:bg-[#FFE838] text-[#1C1917] font-extrabold text-xs py-3 px-4 rounded-full transition"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#C81010]" />
                  {t("Map", "வரைபடம்")}
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <div className={`mt-12 rounded-2xl bg-[#C81010] border-2 border-[#FFDF00] p-6 grid md:grid-cols-3 gap-4 text-white shadow-lg ${taClass}`}>
          {BRAND_INFO.footerNotes.map((note, idx) => (
            <div key={idx} className="flex items-start gap-2.5">
              <span className="text-[#FFDF00] text-lg leading-none">•</span>
              <p className="text-xs sm:text-sm font-semibold leading-relaxed">
                {t(note.en, note.ta)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}