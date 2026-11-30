"use client";

import { createContext, useCallback, useContext, useEffect, useMemo } from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { messages } from "@/lib/i18n";

const SettingsContext = createContext(null);

/** Global user settings (theme + language), persisted with useLocalStorage. */
export function SettingsProvider({ children }) {
  const [theme, setTheme] = useLocalStorage("tm:theme", "light");
  const [language, setLanguage] = useLocalStorage("tm:language", "en");

  // Reflect the theme and language on <html> so CSS and screen readers pick them up
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.lang = language;
  }, [theme, language]);

  const t = useCallback(
    (key) => messages[language]?.[key] ?? messages.en[key] ?? key,
    [language]
  );

  const value = useMemo(
    () => ({ theme, setTheme, language, setLanguage, t }),
    [theme, setTheme, language, setLanguage, t]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings must be used inside <SettingsProvider>");
  return ctx;
}
