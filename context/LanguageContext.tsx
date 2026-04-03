"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { Lang, LANGS } from "@/lib/i18n";

type LanguageContextType = {
  lang: Lang;
  setLang: (l: Lang) => void;
  tr: (key: Record<Lang, string>) => string;
};

const LanguageContext = createContext<LanguageContextType>({
  lang: "en",
  setLang: () => {},
  tr: (key) => key.en,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  function setLang(l: Lang) {
    setLangState(l);
    // Update document direction for Arabic
    const dir = LANGS.find((x) => x.code === l)?.dir ?? "ltr";
    document.documentElement.dir = dir;
    document.documentElement.lang = l;
  }

  // Initialise direction on mount
  useEffect(() => {
    document.documentElement.dir = "ltr";
    document.documentElement.lang = "en";
  }, []);

  function tr(key: Record<Lang, string>): string {
    return key[lang] ?? key.en;
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, tr }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
