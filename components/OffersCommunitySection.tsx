"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  MessageCircle,
  Sparkles,
  Clock,
  Percent,
  CheckCircle2,
  ExternalLink,
  Gift,
} from "lucide-react";
import { BRAND_INFO } from "@/data/restaurantData";

interface OffersCommunitySectionProps {
  onOpenCart: () => void;
}

export default function OffersCommunitySection({ onOpenCart }: OffersCommunitySectionProps) {
  return (
    <section id="offers" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          {/* Card 1: Website Direct Booking Offer */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl bg-gradient-to-br from-[#D92B1C] via-[#A81B10] to-[#6E0E07] p-8 sm:p-10 border border-[#F5B800]/50 shadow-2xl flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-[#F5B800]/20 blur-2xl pointer-events-none" />

            <div className="space-y-5 relative z-10">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#120907]/40 text-[#F5B800] text-xs font-extrabold uppercase tracking-wider border border-[#F5B800]/30">
                <Gift className="w-3.5 h-3.5" /> {BRAND_INFO.websiteOffer.badge}
              </span>

              <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                {BRAND_INFO.websiteOffer.title}
              </h3>

              <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                {BRAND_INFO.websiteOffer.subtitle}
              </p>

              <div className="grid sm:grid-cols-2 gap-3 pt-2">
                <div className="rounded-2xl bg-black/25 p-4 border border-white/10">
                  <p className="text-xs uppercase font-bold text-[#F5B800]">Direct Menu Rate</p>
                  <p className="text-lg font-extrabold text-white mt-0.5">
                    Nandu Masala @ ₹130
                  </p>
                  <p className="text-xs text-white/70">vs ₹180 on delivery apps</p>
                </div>
                <div className="rounded-2xl bg-black/25 p-4 border border-white/10">
                  <p className="text-xs uppercase font-bold text-[#F5B800]">Web Takeaway Perk</p>
                  <p className="text-lg font-extrabold text-white mt-0.5">Priority Hot Pack</p>
                  <p className="text-xs text-white/70">Zero platform commission</p>
                </div>
              </div>
            </div>

            <div className="pt-8 relative z-10">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onOpenCart}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#F5B800] hover:bg-[#FFD038] text-[#120907] font-extrabold text-sm px-7 py-4 rounded-full shadow-xl cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                Claim Website Offer & Order Takeaway
              </motion.button>
            </div>
          </motion.div>

          {/* Card 2: WhatsApp Community (Why Join + Link) */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl bg-gradient-to-br from-[#132A1E] via-[#0E2017] to-[#0A1610] p-8 sm:p-10 border border-emerald-400/35 shadow-2xl flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute -right-12 -bottom-12 w-56 h-56 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none" />

            <div className="space-y-5 relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-extrabold uppercase tracking-wider border border-emerald-400/30">
                  <MessageCircle className="w-3.5 h-3.5" /> Official VIP Community
                </span>
                <span className="font-tamil text-xs font-bold text-[#F5B800]">
                  {BRAND_INFO.whatsappOffer.tamilTitle}
                </span>
              </div>

              <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                {BRAND_INFO.whatsappOffer.title}
              </h3>

              {/* Two Key Highlight Pills */}
              <div className="grid sm:grid-cols-2 gap-3">
                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-emerald-950/70 border border-emerald-400/25">
                  <Percent className="w-5 h-5 text-[#F5B800] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-extrabold text-white">5% Off Above ₹400</p>
                    <p className="text-xs text-emerald-100/75">
                      Exclusively for WhatsApp community members
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-emerald-950/70 border border-emerald-400/25">
                  <Clock className="w-5 h-5 text-[#F5B800] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-extrabold text-white">Hourly Flash Discounts</p>
                    <p className="text-xs text-emerald-100/75">
                      Limited-hour deals dropped live in the group
                    </p>
                  </div>
                </div>
              </div>

              {/* Why Join Checklist */}
              <div className="space-y-2.5 pt-1">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                  Why join our WhatsApp Community?
                </p>
                {BRAND_INFO.whatsappOffer.perks.map((perk, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-sm text-white/85">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{perk}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-8 relative z-10">
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={BRAND_INFO.whatsappCommunityLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-emerald-500 hover:bg-emerald-400 text-[#062114] font-extrabold text-sm px-7 py-4 rounded-full shadow-xl shadow-emerald-500/20 transition"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
                Join WhatsApp Community Now
                <ExternalLink className="w-4 h-4" />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}