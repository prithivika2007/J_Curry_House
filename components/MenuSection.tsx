"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Flame, Plus, Sparkles, Leaf } from "lucide-react";
import { MENU_ITEMS, MenuItem } from "@/data/restaurantData";

interface MenuSectionProps {
  onAddToCart: (item: MenuItem) => void;
}

const CATEGORIES = [
  "All",
  "Signature",
  "Non-Veg Kulambu",
  "Veg Kulambu & Sides",
  "Dry & Fry",
  "Gravy & Masala",
  "Meals & Combos",
  "Tiffin & Rice",
] as const;

export default function MenuSection({ onAddToCart }: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [vegOnly, setVegOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const todaysSpecials = useMemo(
    () => MENU_ITEMS.filter((item) => item.isTodaySpecial),
    []
  );

  const filteredMenu = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCat = selectedCategory === "All" || item.category === selectedCategory;
      const matchesVeg = !vegOnly || item.isVeg;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.tamilName.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchesCat && matchesVeg && matchesSearch;
    });
  }, [selectedCategory, vegOnly, searchQuery]);

  return (
    <section id="menu" className="py-20 bg-[#170B08] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* TODAY'S SPECIAL SPOTLIGHT */}
        <div id="special" className="scroll-mt-28">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#F5B800] bg-[#F5B800]/10 border border-[#F5B800]/30 px-3 py-1 rounded-full mb-2">
                <Sparkles className="w-3.5 h-3.5" /> Freshly Prepared Today
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                Today&apos;s <span className="text-[#F5B800]">Kitchen Specials</span>
              </h2>
            </div>
            <p className="text-sm text-[#FFF8F0]/70 max-w-md">
              Hot batches out of the kitchen right now—available for immediate takeaway across all 3
              Trichy branches.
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
                className="rounded-2xl bg-gradient-to-br from-[#2A130E] to-[#1A0B08] border border-[#F5B800]/30 p-3.5 flex flex-col justify-between shadow-lg"
              >
                <div>
                  <div className="relative h-32 rounded-xl overflow-hidden mb-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-2 left-2 text-[10px] font-extrabold uppercase bg-[#F5B800] text-[#120907] px-2 py-0.5 rounded-full">
                      Today&apos;s Pick
                    </span>
                  </div>
                  <p className="font-tamil text-xs font-semibold text-[#F5B800]">
                    {item.tamilName}
                  </p>
                  <h3 className="font-bold text-sm text-white line-clamp-1">{item.name}</h3>
                </div>

                <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between">
                  <span className="font-extrabold text-base text-[#F5B800]">
                    ₹{item.directPrice}
                  </span>
                  <button
                    onClick={() => onAddToCart(item)}
                    className="text-xs font-bold bg-[#D92B1C] hover:bg-[#F5B800] hover:text-[#120907] text-white px-3 py-1.5 rounded-full transition cursor-pointer"
                  >
                    + Add
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* FULL DAILY MENU */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white">
              Daily Homestyle <span className="text-[#F5B800]">Menu</span>
            </h2>
            <p className="text-sm text-[#FFF8F0]/75">
              Compare our direct takeaway prices against food delivery apps—zero inflated margins.
            </p>
          </div>

          {/* Search & Veg Filter Bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#FFF8F0]/40 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search crab, prawns, sambar, mutton, நண்டு..."
                className="w-full pl-11 pr-4 py-3 rounded-full bg-[#22100C] border border-white/10 focus:border-[#F5B800] outline-none text-sm text-white placeholder:text-white/40"
              />
            </div>

            <button
              onClick={() => setVegOnly(!vegOnly)}
              className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs font-bold border transition cursor-pointer ${
                vegOnly
                  ? "bg-emerald-600/20 border-emerald-400 text-emerald-300"
                  : "bg-[#22100C] border-white/10 text-white/75 hover:border-white/30"
              }`}
            >
              <Leaf className="w-4 h-4 text-emerald-400" />
              {vegOnly ? "Showing Pure Veg Only" : "Filter: Veg Only"}
            </button>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`whitespace-nowrap px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition cursor-pointer ${
                    active
                      ? "bg-[#F5B800] text-[#120907] shadow-lg shadow-[#F5B800]/20"
                      : "bg-[#22100C] text-[#FFF8F0]/75 hover:text-white border border-white/10"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Menu Items Grid */}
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
                  className="group rounded-2xl bg-[#1F0E0B] border border-white/10 hover:border-[#F5B800]/50 p-4 flex gap-4 transition-all"
                >
                  {/* Dish Thumbnail */}
                  <div className="relative w-28 h-28 rounded-xl overflow-hidden shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <span
                      className={`absolute top-1.5 left-1.5 w-4 h-4 rounded-sm bg-black/80 flex items-center justify-center border ${
                        item.isVeg ? "border-emerald-400" : "border-red-500"
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          item.isVeg ? "bg-emerald-400" : "bg-red-500"
                        }`}
                      />
                    </span>
                  </div>

                  {/* Dish Info */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-tamil text-xs font-semibold text-[#F5B800]">
                          {item.tamilName}
                        </span>
                        {item.spiceLevel === "Spicy" && (
                          <span className="text-[10px] text-orange-400 flex items-center gap-0.5 font-semibold">
                            <Flame className="w-3 h-3" /> Spicy
                          </span>
                        )}
                      </div>
                      <h3 className="font-bold text-base text-white leading-snug">{item.name}</h3>
                      <p className="text-xs text-[#FFF8F0]/65 line-clamp-2 mt-1">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-3 pt-2 border-t border-white/5">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-lg font-extrabold text-[#F5B800]">
                          ₹{item.directPrice}
                        </span>
                        {item.aggregatorPrice && (
                          <span className="text-xs line-through text-white/35">
                            ₹{item.aggregatorPrice}
                          </span>
                        )}
                      </div>

                      <motion.button
                        whileTap={{ scale: 0.92 }}
                        onClick={() => onAddToCart(item)}
                        className="inline-flex items-center gap-1 bg-white/10 hover:bg-[#F5B800] text-white hover:text-[#120907] text-xs font-bold px-3 py-1.5 rounded-full transition cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" /> Add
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