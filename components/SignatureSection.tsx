"use client";

import React from "react";
import { motion } from "framer-motion";
import { Flame, Plus, Sparkles, Award } from "lucide-react";
import { MENU_ITEMS, MenuItem } from "@/data/restaurantData";

interface SignatureSectionProps {
  onAddToCart: (item: MenuItem) => void;
}

export default function SignatureSection({ onAddToCart }: SignatureSectionProps) {
  const signatures = MENU_ITEMS.filter((item) => item.isSignature);

  return (
    <section id="signature" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-14 space-y-3"
        >
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#D92B1C]/20 border border-[#D92B1C]/50 text-[#F5B800] text-xs font-bold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" /> Signature Seafood Delicacies
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#FFF8F0]">
            Famous for <span className="text-[#F5B800]">Crab & Prawns</span>
          </h2>
          <p className="text-sm sm:text-base text-[#FFF8F0]/75">
            Slow-cooked in small batches using freshly roasted peppercorns, shallots, and coastal
            spices. Taste why Trichy comes back for our Nandu & Eral specialties.
          </p>
        </motion.div>

        {/* Signature Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {signatures.map((dish, idx) => {
            const savings = dish.aggregatorPrice ? dish.aggregatorPrice - dish.directPrice : 0;

            return (
              <motion.div
                key={dish.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                whileHover={{ y: -8 }}
                className="group relative rounded-3xl overflow-hidden bg-gradient-to-b from-[#23100D] to-[#160A08] border border-[#F5B800]/25 hover:border-[#F5B800]/70 shadow-xl transition-all flex flex-col"
              >
                {/* Image Container */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#160A08] via-transparent to-black/30" />

                  {/* Top Badges */}
                  <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#D92B1C] text-white text-xs font-bold shadow">
                      Signature
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-sm text-[#F5B800] text-xs font-semibold flex items-center gap-1">
                      <Flame className="w-3 h-3" /> {dish.spiceLevel}
                    </span>
                  </div>

                  {savings > 0 && (
                    <div className="absolute bottom-3.5 right-3.5 px-3 py-1 rounded-full bg-emerald-500/95 text-[#081C15] text-xs font-extrabold shadow-lg flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> Save ₹{savings} Direct
                    </div>
                  )}
                </div>

                {/* Details */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div>
                    <p className="font-tamil text-sm font-bold text-[#F5B800]">{dish.tamilName}</p>
                    <h3 className="font-display text-2xl font-bold text-white mt-0.5">
                      {dish.name}
                    </h3>
                    <p className="text-sm text-[#FFF8F0]/75 mt-2.5 leading-relaxed">
                      {dish.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-extrabold text-[#F5B800]">
                          ₹{dish.directPrice}
                        </span>
                        {dish.aggregatorPrice && (
                          <span className="text-xs line-through text-white/40">
                            ₹{dish.aggregatorPrice}
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] text-emerald-400 font-medium">
                        Direct Website Price
                      </span>
                    </div>

                    <motion.button
                      whileTap={{ scale: 0.94 }}
                      onClick={() => onAddToCart(dish)}
                      className="inline-flex items-center gap-1.5 bg-[#F5B800] hover:bg-[#FFD038] text-[#120907] font-extrabold text-sm px-4 py-2.5 rounded-full shadow-md cursor-pointer"
                    >
                      <Plus className="w-4 h-4 stroke-[2.5]" />
                      Add Takeaway
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}