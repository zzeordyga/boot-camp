"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  type ReactNode,
} from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { translations, type Language, type TranslationKey } from "@/lib/i18n";

export type Theme = "light" | "dark";

type SettingsContextValue = {
  theme: Theme;
  language: Language;
  setTheme: (theme: Theme) => void;
  setLanguage: (language: Language) => void;
  t: (key: TranslationKey) => string;
};

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useLocalStorage<Theme>("settings:theme", "light");
  const [language, setLanguage] = useLocalStorage<Language>("settings:language", "en");

  // Terapkan ke <html> agar CSS variable & atribut lang ikut berubah
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.lang = language;
  }, [theme, language]);

  const t = useCallback(
    (key: TranslationKey) => translations[language][key],
    [language]
  );

  const value = useMemo(
    () => ({ theme, language, setTheme, setLanguage, t }),
    [theme, language, setTheme, setLanguage, t]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings must be used inside <SettingsProvider>");
  return ctx;
}
