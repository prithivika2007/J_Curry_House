"use client";

import React, { createContext, useContext, useState } from "react";

export type Lang = "en" | "ta";

interface LanguageContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (enText: string, taText: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");

  const t = (enText: string, taText: string) => (lang === "ta" ? taText : enText);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}