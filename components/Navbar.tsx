"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ShoppingBag, MapPin, Sparkles, Menu, X } from "lucide-react";
import { BRAND_INFO } from "@/data/restaurantData";

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

export default function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Signature Seafood", href: "#signature" },
    { label: "Today's Special", href: "#special" },
    { label: "Daily Menu", href: "#menu" },
    { label: "Branches", href: "#branches" },
    { label: "Offers & VIP", href: "#offers" },
  ];

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#160A08]/95 backdrop-blur-md border-b border-[#F5B800]/20 py-3 shadow-2xl"
          : "bg-gradient-to-b from-[#120907]/90 to-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Clay Pot Logo with Steaming Aroma */}
        <a href="#" className="flex items-center gap-3 group shrink-0">
          <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-[#D92B1C] to-[#7A1109] border border-[#F5B800]/50 flex items-center justify-center shadow-lg shadow-[#D92B1C]/30 group-hover:scale-105 transition-transform">
            <svg
              viewBox="0 0 48 48"
              className="w-8 h-8"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="J Curry House Clay Pot Logo"
            >
              {/* Rising Steam */}
              <motion.path
                d="M17 12C15.5 9.5 18.5 7.5 17 5"
                stroke="#F5B800"
                strokeWidth="2"
                strokeLinecap="round"
                animate={{ y: [-1, -3, -1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.path
                d="M24 11C22.5 8.2 25.5 6.2 24 3.5"
                stroke="#F5B800"
                strokeWidth="2"
                strokeLinecap="round"
                animate={{ y: [-1, -3.5, -1], opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 2.2, repeat: Infinity, delay: 0.3, ease: "easeInOut" }}
              />
              <motion.path
                d="M31 12C29.5 9.5 32.5 7.5 31 5"
                stroke="#F5B800"
                strokeWidth="2"
                strokeLinecap="round"
                animate={{ y: [-1, -3, -1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.9, repeat: Infinity, delay: 0.6, ease: "easeInOut" }}
              />

              {/* Pot Rim */}
              <rect
                x="15"
                y="15"
                width="18"
                height="4"
                rx="2"
                fill="#A8381B"
                stroke="#F5B800"
                strokeWidth="1.5"
              />

              {/* Clay Pot Body */}
              <path
                d="M16 19C11.5 22.5 10.5 28.5 13.5 34.5C15.5 38.5 19.5 40 24 40C28.5 40 32.5 38.5 34.5 34.5C37.5 28.5 36.5 22.5 32 19H16Z"
                fill="#B8421E"
                stroke="#F5B800"
                strokeWidth="1.75"
              />

              {/* Gold Emblem Circle + J */}
              <circle cx="24" cy="29.5" r="6.2" fill="#F5B800" />
              <text
                x="24"
                y="32.8"
                textAnchor="middle"
                fill="#120907"
                fontSize="9.5"
                fontWeight="900"
                fontFamily="sans-serif"
              >
                J
              </text>
            </svg>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="font-display font-extrabold text-lg sm:text-xl tracking-wide text-[#F5B800] whitespace-nowrap">
                {BRAND_INFO.name}
              </span>
              <span className="hidden xl:inline-flex items-center text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#F5B800]/15 text-[#F5B800] border border-[#F5B800]/30 whitespace-nowrap">
                Takeaway &amp; Delivery
              </span>
            </div>
            <p className="font-tamil text-xs text-[#FFF8F0]/80">{BRAND_INFO.tamilName}</p>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#FFF8F0]/80 hover:text-[#F5B800] transition-colors relative group whitespace-nowrap"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#F5B800] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#branches"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-[#FFF8F0]/90 hover:text-[#F5B800] px-3.5 py-2 rounded-full border border-white/10 hover:border-[#F5B800]/40 transition whitespace-nowrap"
          >
            <MapPin className="w-3.5 h-3.5 text-[#F5B800] shrink-0" />
            <span>3 Trichy Branches</span>
          </a>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={onOpenCart}
            className="relative inline-flex items-center gap-2 bg-gradient-to-r from-[#D92B1C] to-[#B01C10] hover:from-[#E63525] hover:to-[#C82318] text-white font-semibold text-sm px-4 py-2.5 rounded-full shadow-lg shadow-[#D92B1C]/40 border border-[#F5B800]/40 cursor-pointer whitespace-nowrap"
          >
            <ShoppingBag className="w-4 h-4 text-[#F5B800] shrink-0" />
            <span>Order Now</span>
            {cartCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="ml-0.5 bg-[#F5B800] text-[#120907] text-xs font-extrabold w-5 h-5 rounded-full flex items-center justify-center"
              >
                {cartCount}
              </motion.span>
            )}
          </motion.button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-xl bg-white/5 text-[#FFF8F0]"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="lg:hidden bg-[#1A0C0A] border-b border-[#F5B800]/20 px-4 pt-3 pb-5 space-y-3"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-medium text-[#FFF8F0]/90 hover:text-[#F5B800]"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 flex items-center gap-2 text-xs text-[#F5B800]">
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>Direct Website Orders = Counter Prices (No Swiggy/Zomato Markup!)</span>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}