"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { DICTIONARIES, type Dictionary, type Lang } from "@/i18n/dictionaries";

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  banglaNumerals: boolean;
  setBanglaNumerals: (v: boolean) => void;
  liteMode: boolean;
  setLiteMode: (v: boolean) => void;
  t: Dictionary;
  formatNumber: (val: number | string) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
  banglaNumerals: false,
  setBanglaNumerals: () => {},
  liteMode: false,
  setLiteMode: () => {},
  t: DICTIONARIES.en,
  formatNumber: (val) => String(val),
});

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

function toBanglaDigits(str: string): string {
  return str.replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [banglaNumerals, setBanglaNumeralsState] = useState(false);
  const [liteMode, setLiteModeState] = useState(false);

  // Hydrate persisted preferences safely from localStorage
  useEffect(() => {
    try {
      const savedLang = localStorage.getItem("ecocycle_lang");
      const savedNum = localStorage.getItem("ecocycle_bn_numerals");
      const savedLite = localStorage.getItem("ecocycle_lite_mode");

      queueMicrotask(() => {
        if (savedLang === "en" || savedLang === "bn") {
          setLangState(savedLang);
          document.documentElement.lang = savedLang;
        }
        if (savedNum === "true") {
          setBanglaNumeralsState(true);
        }
        if (savedLite === "true") {
          setLiteModeState(true);
          document.documentElement.classList.add("lite-mode");
        }
      });
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem("ecocycle_lang", next);
    } catch {
      // Ignore storage errors
    }
    if (typeof document !== "undefined") {
      document.documentElement.lang = next;
    }
  }, []);

  const setBanglaNumerals = useCallback((v: boolean) => {
    setBanglaNumeralsState(v);
    try {
      localStorage.setItem("ecocycle_bn_numerals", String(v));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const setLiteMode = useCallback((v: boolean) => {
    setLiteModeState(v);
    try {
      localStorage.setItem("ecocycle_lite_mode", String(v));
    } catch {
      // Ignore storage errors
    }
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("lite-mode", v);
    }
  }, []);

  const formatNumber = useCallback(
    (val: number | string) => {
      const s = String(val);
      return banglaNumerals ? toBanglaDigits(s) : s;
    },
    [banglaNumerals]
  );

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        banglaNumerals,
        setBanglaNumerals,
        liteMode,
        setLiteMode,
        t: DICTIONARIES[lang],
        formatNumber,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
