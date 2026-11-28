import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { ui, type UiText } from "./ui";
export type { UiText };

export type Lang = "en" | "es" | "ca";
export const languages: { code: Lang; label: string; name: string }[] = [
  { code: "en", label: "EN", name: "English" },
  { code: "es", label: "ES", name: "Español" },
  { code: "ca", label: "CA", name: "Català" },
];

const STORAGE_KEY = "lang";

/** The visitor's saved choice, else their browser language, else English. */
function initialLang(): Lang {
  if (typeof window === "undefined") return "en";
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === "en" || saved === "es" || saved === "ca") return saved;
  for (const l of window.navigator.languages ?? [window.navigator.language]) {
    const code = l.slice(0, 2).toLowerCase();
    if (code === "ca" || code === "es" || code === "en") return code;
  }
  return "en";
}

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "en", setLang: () => {} });

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const setLang = (l: Lang) => {
    setLangState(l);
    window.localStorage.setItem(STORAGE_KEY, l);
  };
  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);

/** The site's words in the current language. */
export function useT(): UiText {
  return ui[useLang().lang];
}
