"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Utensils, Calendar, Users, CheckCircle2, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useContent } from "@/context/ContentContext";
import { useLanguage } from "@/context/LanguageContext";

export default function CateringPage() {
  const { CATERING_PACKAGES, BRANCHES } = useContent();
  const { lang, t } = useLanguage();
  const taClass = lang === "ta" ? "font-tamil" : "";

  const [selectedPkgId, setSelectedPkgId] = useState(CATERING_PACKAGES[1].id);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [guestCount, setGuestCount] = useState("50");
  const [branchId, setBranchId] = useState(BRANCHES[0].id);
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const selectedPkg =
    CATERING_PACKAGES.find((p) => p.id === selectedPkgId) || CATERING_PACKAGES[1];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className={`min-h-screen bg-[#FFFDF7] text-[#1C1917] flex flex-col ${taClass}`}>
      <Navbar />

      <section className="pt-32 pb-16 bg-gradient-to-br from-[#D91616] to-[#991B1B] text-white border-b-4 border-[#FFDF00]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#FFDF00] text-[#1C1917] text-xs font-extrabold uppercase tracking-wider">
            <Utensils className="w-3.5 h-3.5 text-[#C81010]" />{" "}
            {t("Catering Pre-Booking", "கேட்டரிங் முன்பதிவு")}
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold">
            {t("Event ", "நிகழ்ச்சி ")}
            <span className="text-[#FFDF00]">{t("Catering", "கேட்டரிங்")}</span>
          </h1>
          <p className="text-sm sm:text-base text-white/90 max-w-2xl mx-auto">
            {t(
              "Pre-book homestyle catering for family events and gatherings.",
              "குடும்ப நிகழ்ச்சிகள் மற்றும் விருந்துகளுக்கு முன்கூட்டியே கேட்டரிங் முன்பதிவு செய்யுங்கள்."
            )}
          </p>
        </div>
      </section>

      <main className="flex-1 py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-16">
        <div className="grid md:grid-cols-3 gap-7">
          {CATERING_PACKAGES.map((pkg, idx) => {
            const active = pkg.id === selectedPkgId;
            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className={`rounded-3xl p-7 border-3 flex flex-col justify-between shadow-md transition ${
                  active ? "bg-[#FFF7DF] border-[#C81010]" : "bg-white border-[#FDE047]"
                }`}
              >
                <div className="space-y-4">
                  <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-[#FFDF00] text-[#1C1917]">
                    {t(pkg.tag, pkg.tagTa)}
                  </span>

                  <h3 className="font-display text-2xl font-extrabold">{t(pkg.name, pkg.nameTa)}</h3>

                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold text-[#C81010]">
                      ₹{pkg.pricePerPlate}
                    </span>
                    <span className="text-xs font-bold text-stone-500">
                      {t(
                        `/ plate (Min. ${pkg.minGuests} guests)`,
                        `/ நபர் (குறைந்தபட்சம் ${pkg.minGuests} நபர்கள்)`
                      )}
                    </span>
                  </div>

                  <ul className="space-y-2 pt-3 border-t border-stone-200">
                    {(lang === "ta" ? pkg.highlightsTa : pkg.highlights).map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs font-semibold text-stone-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedPkgId(pkg.id)}
                  className={`mt-6 w-full py-3 rounded-full font-extrabold text-xs transition cursor-pointer ${
                    active
                      ? "bg-[#C81010] text-[#FFDF00]"
                      : "bg-[#FFDF00] hover:bg-[#C81010] text-[#1C1917] hover:text-white"
                  }`}
                >
                  {active
                    ? t("Selected Package", "தேர்ந்தெடுக்கப்பட்டது")
                    : t("Select Package", "தேர்ந்தெடுக்கவும்")}
                </button>
              </motion.div>
            );
          })}
        </div>

        <div className="max-w-3xl mx-auto rounded-3xl bg-white border-4 border-[#FFDF00] p-8 sm:p-10 shadow-xl">
          <div className="text-center mb-8 space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#C81010]">
              <Sparkles className="w-4 h-4" />{" "}
              {t("Advance Pre-Booking Required", "முன்பதிவு அவசியம்")}
            </span>
            <h2 className="font-display text-3xl font-extrabold">
              {t("Pre-Book Catering", "கேட்டரிங் முன்பதிவு படிவம்")}
            </h2>
          </div>

          {submitted ? (
            <div className="text-center py-10 space-y-4">
              <CheckCircle2 className="w-16 h-16 text-emerald-600 mx-auto" />
              <h3 className="font-display text-2xl font-extrabold">
                {t("Pre-Booking Request Submitted", "முன்பதிவு கோரிக்கை பெறப்பட்டது")}
              </h3>
              <p className="text-sm text-stone-600">
                {name} • {eventDate} • {guestCount}
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="px-6 py-3 rounded-full bg-[#C81010] text-[#FFDF00] font-extrabold text-xs cursor-pointer"
              >
                {t("Book Another", "மீண்டும் முன்பதிவு செய்")}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-extrabold uppercase mb-1.5">
                    {t("Name *", "பெயர் *")}
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border-2 border-stone-200 focus:border-[#C81010] outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold uppercase mb-1.5">
                    {t("Phone Number *", "தொலைபேசி எண் *")}
                  </label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border-2 border-stone-200 focus:border-[#C81010] outline-none text-sm"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-extrabold uppercase mb-1.5 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#C81010]" /> {t("Date *", "தேதி *")}
                  </label>
                  <input
                    required
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border-2 border-stone-200 focus:border-[#C81010] outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold uppercase mb-1.5 flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-[#C81010]" /> {t("Guests *", "நபர்கள் *")}
                  </label>
                  <input
                    required
                    type="number"
                    min={20}
                    value={guestCount}
                    onChange={(e) => setGuestCount(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border-2 border-stone-200 focus:border-[#C81010] outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold uppercase mb-1.5">
                    {t("Branch", "கிளை")}
                  </label>
                  <select
                    value={branchId}
                    onChange={(e) => setBranchId(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border-2 border-stone-200 focus:border-[#C81010] outline-none text-sm bg-white"
                  >
                    {BRANCHES.map((b) => (
                      <option key={b.id} value={b.id}>
                        {t(b.name, b.nameTa)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase mb-1.5">
                  {t("Package", "தொகுப்பு")}
                </label>
                <input
                  type="text"
                  readOnly
                  value={t(selectedPkg.name, selectedPkg.nameTa)}
                  className="w-full px-4 py-3 rounded-xl border-2 border-[#FDE047] bg-[#FFF7DF] font-bold text-sm outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase mb-1.5">
                  {t("Notes", "குறிப்புகள்")}
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border-2 border-stone-200 focus:border-[#C81010] outline-none text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-full bg-[#C81010] hover:bg-[#A30D0D] text-[#FFDF00] font-extrabold text-sm shadow-lg transition cursor-pointer"
              >
                {t("Pre-Book Catering", "முன்பதிவு செய்யவும்")} →
              </button>
            </form>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}