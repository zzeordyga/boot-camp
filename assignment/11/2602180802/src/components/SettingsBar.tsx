"use client";

import { useSettings, type Theme } from "@/context/SettingsContext";
import type { Language } from "@/lib/i18n";

export default function SettingsBar() {
  const { theme, language, setTheme, setLanguage, t } = useSettings();

  return (
    <div className="settings">
      <label className="field">
        <span>{t("theme")}</span>
        <select value={theme} onChange={(e) => setTheme(e.target.value as Theme)}>
          <option value="light">{t("light")}</option>
          <option value="dark">{t("dark")}</option>
        </select>
      </label>
      <label className="field">
        <span>{t("language")}</span>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value as Language)}
        >
          <option value="en">English</option>
          <option value="id">Bahasa Indonesia</option>
        </select>
      </label>
    </div>
  );
}
