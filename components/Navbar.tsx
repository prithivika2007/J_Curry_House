"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useContent } from "@/context/ContentContext";
import { useLanguage } from "@/context/LanguageContext";

interface NavbarProps {
  cartCount?: number;
  onOpenCart?: () => void;
}

export default function Navbar({ cartCount = 0, onOpenCart }: NavbarProps) {
  const { BRAND_INFO } = useContent();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { lang, setLang, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 25);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: t("Menu", "மெனு"), href: "/#menu" },
    { label: t("Discounts", "சலுகைகள்"), href: "/discounts" },
    { label: t("Catering", "கேட்டரிங்"), href: "/catering" },
    { label: t("Lunch Box", "லஞ்ச் பாக்ஸ்"), href: "/lunch-box" },
    { label: t("Seasonal Fruits", "பருவகால பழங்கள்"), href: "/seasonal-fruits" },
    { label: t("Branches", "கிளைகள்"), href: "/#branches" },
  ];

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45 }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#C81010]/95 backdrop-blur-md shadow-xl py-2.5 border-b-2 border-[#FFDF00]"
          : "bg-[#D91616] py-3.5 border-b-2 border-[#FFDF00]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
        {/* Logo + Brand Name in Active Language Only */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="w-12 h-12 rounded-2xl overflow-hidden bg-[#FFDF00] border-2 border-white shadow-lg group-hover:scale-105 transition-transform shrink-0">
            <img
              src="/logo.png"
              alt={t(BRAND_INFO.name, BRAND_INFO.nameTa)}
              className="w-full h-full object-cover"
            />
          </div>

          <span
            className={`font-display font-extrabold text-lg sm:text-xl tracking-wide text-[#FFDF00] whitespace-nowrap drop-shadow-sm ${
              lang === "ta" ? "font-tamil" : ""
            }`}
          >
            {t(BRAND_INFO.name, BRAND_INFO.nameTa)}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-4">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-bold transition-colors whitespace-nowrap px-2.5 py-1.5 rounded-full ${
                  lang === "ta" ? "font-tamil" : ""
                } ${
                  isActive
                    ? "bg-[#FFDF00] text-[#1C1917]"
                    : "text-white hover:text-[#FFDF00]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* ENG / TAM Switcher + Order Button */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* ENG / TAM Buttons */}
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded-full bg-[#991B1B] p-1 border border-[#FFDF00]/60"
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`px-3 py-1 rounded-full text-xs font-extrabold transition cursor-pointer ${
                lang === "en"
                  ? "bg-[#FFDF00] text-[#1C1917] shadow"
                  : "text-white hover:text-[#FFDF00]"
              }`}
            >
              ENG
            </button>
            <button
              type="button"
              onClick={() => setLang("ta")}
              className={`px-3 py-1 rounded-full text-xs font-extrabold font-tamil transition cursor-pointer ${
                lang === "ta"
                  ? "bg-[#FFDF00] text-[#1C1917] shadow"
                  : "text-white hover:text-[#FFDF00]"
              }`}
            >
              TAM
            </button>
          </div>

          {onOpenCart ? (
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={onOpenCart}
              className={`relative inline-flex items-center gap-2 bg-[#FFDF00] hover:bg-[#FFE838] text-[#1C1917] font-extrabold text-sm px-4 py-2 rounded-full shadow-lg cursor-pointer whitespace-nowrap ${
                lang === "ta" ? "font-tamil" : ""
              }`}
            >
              <ShoppingBag className="w-4 h-4 text-[#B91C1C] shrink-0" />
              <span>{t("Order Now", "ஆர்டர் செய்ய")}</span>
              {cartCount > 0 && (
                <span className="ml-0.5 bg-[#C81010] text-white text-xs font-extrabold w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </motion.button>
          ) : (
            <Link
              href="/#menu"
              className={`inline-flex items-center gap-2 bg-[#FFDF00] hover:bg-[#FFE838] text-[#1C1917] font-extrabold text-sm px-4 py-2 rounded-full shadow-lg whitespace-nowrap ${
                lang === "ta" ? "font-tamil" : ""
              }`}
            >
              <ShoppingBag className="w-4 h-4 text-[#B91C1C] shrink-0" />
              <span>{t("Order Menu", "மெனு பார்க்க")}</span>
            </Link>
          )}

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="xl:hidden p-2 rounded-xl bg-white/15 text-white"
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
          className="xl:hidden bg-[#991B1B] border-t border-[#FFDF00]/40 px-4 pt-3 pb-5 space-y-2"
        >
          <Link
  href="/track"
  className="text-sm font-bold text-white hover:text-[#FFDF00] transition"
>
  {t("Track Order", "ஆர்டர் நிலை")}
</Link>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`block py-2 px-3 rounded-xl text-sm font-bold text-white hover:bg-white/10 hover:text-[#FFDF00] ${
                lang === "ta" ? "font-tamil" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
        </motion.div>
      )}
    </motion.header>
  );
}