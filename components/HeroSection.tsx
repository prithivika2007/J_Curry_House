"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, ShieldCheck, Flame, UtensilsCrossed } from "lucide-react";
import { BRAND_INFO } from "@/data/restaurantData";

interface HeroSectionProps {
  onOrderNow: () => void;
}

export default function HeroSection({ onOrderNow }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden flex items-center">
      {/* Warm Masala Glow Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full bg-[#D92B1C]/25 blur-[130px]" />
        <div className="absolute top-1/3 -right-24 w-[460px] h-[460px] rounded-full bg-[#F5B800]/15 blur-[130px]" />
        <div className="absolute inset-0 bg-[radial-gradient(#F5B800_0.6px,transparent_0.6px)] [background-size:28px_28px] opacity-[0.07]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6">
            {/* Website Exclusive Banner Pill */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex flex-wrap items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#D92B1C]/30 to-[#F5B800]/20 border border-[#F5B800]/40 backdrop-blur-sm"
            >
              <Sparkles className="w-4 h-4 text-[#F5B800] shrink-0" />
              <span className="text-xs sm:text-sm font-semibold text-[#F5B800]">
                Direct Website Offer: Counter Prices + Free Welcome Treat on Takeaway!
              </span>
            </motion.div>

            {/* Tamil + English Headline */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-2"
            >
              <p className="font-tamil text-xl sm:text-2xl font-bold text-[#F5B800] tracking-wide">
                {BRAND_INFO.tamilName} • திருச்சி
              </p>
              <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.08] tracking-tight text-[#FFF8F0]">
                Curry That{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F5B800] via-[#FFD54F] to-[#FF6B35]">
                  Feels Like Home.
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-[#FFF8F0]/80 max-w-2xl leading-relaxed"
            >
              From fiery coastal <strong className="text-[#F5B800]">Nandu (Crab) Masala</strong> and{" "}
              <strong className="text-[#F5B800]">Eral (Prawns) Thokku</strong> to soulful{" "}
              <span className="font-tamil text-[#FFF8F0]">மட்டன் குழம்பு</span> & traditional{" "}
              <span className="font-tamil text-[#FFF8F0]">வத்த குழம்பு</span>—freshly cooked every
              day across our 3 Trichy takeaway kitchens.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onOrderNow}
                className="inline-flex items-center gap-2.5 bg-gradient-to-r from-[#F5B800] to-[#E09F00] text-[#120907] font-extrabold text-base px-7 py-4 rounded-full shadow-xl shadow-[#F5B800]/25 hover:brightness-105 transition cursor-pointer"
              >
                <UtensilsCrossed className="w-5 h-5" />
                Order Takeaway Direct
                <ArrowRight className="w-5 h-5" />
              </motion.button>

              <a
                href="#menu"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full border border-[#FFF8F0]/25 hover:border-[#F5B800] text-[#FFF8F0] hover:text-[#F5B800] font-semibold text-base transition bg-white/[0.03]"
              >
                Explore Daily Menu
              </a>
            </motion.div>

            {/* Trust / Value Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
              className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 max-w-xl"
            >
              <div>
                <p className="text-xl sm:text-2xl font-extrabold text-[#F5B800]">Up to 35%</p>
                <p className="text-xs text-[#FFF8F0]/70">Cheaper than Swiggy/Zomato</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-extrabold text-[#F5B800]">3 Branches</p>
                <p className="text-xs text-[#FFF8F0]/70">No Dine-In • Takeaway & Delivery</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-extrabold text-[#F5B800]">100% Fresh</p>
                <p className="text-xs text-[#FFF8F0]/70">Hand-ground Home Masalas</p>
              </div>
            </motion.div>
          </div>

          {/* Right Showcase: Animated Clay Pot + Signature Crab & Prawns Cards */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative mx-auto max-w-md"
            >
              {/* Main Featured Dish Card */}
              <div className="relative rounded-3xl overflow-hidden border-2 border-[#F5B800]/40 bg-[#1E0E0B] shadow-2xl shadow-[#D92B1C]/30">
                <div className="relative h-80 sm:h-96 overflow-hidden">
                  <motion.img
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                    src="https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=80"
                    alt="Signature Nandu Masala Crab Curry"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#120907] via-[#120907]/30 to-transparent" />

                  {/* Animated Rising Steam SVG Badge */}
                  <div className="absolute top-4 left-4 bg-[#D92B1C]/95 backdrop-blur-md border border-[#F5B800]/60 px-3.5 py-2 rounded-2xl flex items-center gap-2.5 shadow-lg">
                    <div className="relative flex flex-col items-center">
                      <div className="flex gap-1 mb-0.5">
                        {[0, 1, 2].map((i) => (
                          <motion.span
                            key={i}
                            animate={{ y: [0, -6, 0], opacity: [0.3, 1, 0.3] }}
                            transition={{
                              duration: 1.8,
                              repeat: Infinity,
                              delay: i * 0.35,
                            }}
                            className="w-1 h-2.5 rounded-full bg-[#F5B800]"
                          />
                        ))}
                      </div>
                      <div className="w-6 h-5 rounded-b-xl rounded-t-sm bg-[#8C2D19] border border-[#F5B800] flex items-center justify-center text-[10px] font-black text-[#F5B800]">
                        J
                      </div>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider font-bold text-[#F5B800]">
                        House Signature
                      </p>
                      <p className="text-xs font-bold text-white">Nandu & Eral Specials</p>
                    </div>
                  </div>

                  {/* Direct Price Badge */}
                  <div className="absolute top-4 right-4 bg-[#120907]/90 border border-[#F5B800]/50 px-3 py-1.5 rounded-xl text-right">
                    <span className="text-[11px] line-through text-white/50 block">₹180 App</span>
                    <span className="text-base font-extrabold text-[#F5B800]">₹130 Direct</span>
                  </div>

                  {/* Bottom Caption */}
                  <div className="absolute bottom-4 inset-x-4">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#F5B800] mb-1">
                      <Flame className="w-3.5 h-3.5" /> Chef&apos;s Coastal Special
                    </span>
                    <h3 className="font-display text-2xl font-bold text-white">
                      Nandu Masala & Eral Thokku
                    </h3>
                    <p className="font-tamil text-sm text-[#F5B800]/90">
                      நண்டு மசாலா • இறால் தொக்கு
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Prawns Card */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:flex items-center gap-3.5 absolute -bottom-6 -left-8 bg-[#1E0E0B]/95 backdrop-blur-md border border-[#F5B800]/40 p-3 rounded-2xl shadow-2xl max-w-[260px]"
              >
                <img
                  src="https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=300&q=80"
                  alt="Eral Thokku"
                  className="w-16 h-16 rounded-xl object-cover shrink-0 border border-[#F5B800]/30"
                />
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#F5B800]">
                    Bestseller • ₹130
                  </span>
                  <p className="font-bold text-sm text-white">Eral Thokku</p>
                  <p className="text-[11px] text-white/70 flex items-center gap-1 mt-0.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    Save ₹60 vs Apps
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}