"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Navigation, ShoppingBag } from "lucide-react";
import { BRANCHES, BRAND_INFO } from "@/data/restaurantData";

interface BranchesSectionProps {
  onSelectBranchForOrder: (branchId: string) => void;
}

export default function BranchesSection({ onSelectBranchForOrder }: BranchesSectionProps) {
  return (
    <section id="branches" className="py-20 bg-[#170B08] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-14 space-y-3"
        >
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F5B800]/15 border border-[#F5B800]/30 text-[#F5B800] text-xs font-bold uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5" /> 3 Takeaway Kitchens in Tiruchirappalli
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white">
            Our <span className="text-[#F5B800]">Trichy Branches</span>
          </h2>
          <p className="text-sm sm:text-base text-[#FFF8F0]/75">
            All branches operate exclusively for <strong>Takeaway & Bulk Pre-Orders</strong> so
            your curries are packed piping hot right off the stove.
          </p>
        </motion.div>

        {/* 3 Branch Cards */}
        <div className="grid md:grid-cols-3 gap-7">
          {BRANCHES.map((branch, idx) => (
            <motion.div
              key={branch.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="rounded-3xl bg-[#210F0C] border border-white/10 hover:border-[#F5B800]/50 p-6 flex flex-col justify-between shadow-xl transition-all"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full ${
                      branch.type === "Head Office"
                        ? "bg-[#D92B1C] text-white"
                        : "bg-[#F5B800]/20 text-[#F5B800]"
                    }`}
                  >
                    {branch.type === "Head Office" ? "H.O • Head Office" : "B.O • Branch Office"}
                  </span>
                  <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full">
                    Takeaway Only
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold text-white">{branch.name}</h3>
                  <p className="text-sm text-[#FFF8F0]/75 mt-2 leading-relaxed">
                    {branch.address} – <span className="text-[#F5B800] font-semibold">{branch.pincode}</span>
                  </p>
                </div>

                {/* Timings */}
                <div className="flex items-center gap-2 text-xs text-[#FFF8F0]/80 bg-black/25 px-3.5 py-2.5 rounded-xl">
                  <Clock className="w-4 h-4 text-[#F5B800] shrink-0" />
                  <span>{branch.timings}</span>
                </div>

                {/* Phone Numbers */}
                <div className="space-y-1.5 pt-1">
                  <p className="text-[11px] uppercase tracking-wider font-bold text-white/50">
                    Direct Kitchen Numbers
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {branch.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white/5 hover:bg-[#F5B800] text-white hover:text-[#120907] px-3 py-1.5 rounded-full transition"
                      >
                        <Phone className="w-3 h-3" />
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-6 mt-6 border-t border-white/10 flex items-center gap-3">
                <button
                  onClick={() => onSelectBranchForOrder(branch.id)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#F5B800] hover:bg-[#FFD038] text-[#120907] font-extrabold text-xs py-3 px-4 rounded-full transition cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  Order Pickup Here
                </button>
                <a
                  href={branch.mapQuery}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs py-3 px-4 rounded-full transition"
                  title="Open in Google Maps"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#F5B800]" />
                  Map
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tamil Special Notes Strip from Visiting Card */}
        <div className="mt-12 rounded-2xl bg-gradient-to-r from-[#D92B1C]/20 via-[#24100C] to-[#D92B1C]/20 border border-[#F5B800]/25 p-6 grid md:grid-cols-3 gap-4">
          {BRAND_INFO.footerNotes.map((note, idx) => (
            <div key={idx} className="flex items-start gap-2.5">
              <span className="text-[#F5B800] text-lg leading-none">👉</span>
              <p className="font-tamil text-xs sm:text-sm text-[#FFF8F0]/90 leading-relaxed">
                {note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}