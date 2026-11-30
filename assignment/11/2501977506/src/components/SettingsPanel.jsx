"use client";

import { useSettings } from "@/context/SettingsContext";
import { LANGUAGES } from "@/lib/i18n";

export default function SettingsPanel() {
  const { theme, setTheme, language, setLanguage, t } = useSettings();

  return (
    <div className="settings" role="group" aria-label={t("settings")}>
      <div className="segmented" role="radiogroup" aria-label={t("theme")}>
        {["light", "dark"].map((value) => (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={theme === value}
            className={theme === value ? "seg active" : "seg"}
            onClick={() => setTheme(value)}
          >
            {t(value === "light" ? "themeLight" : "themeDark")}
          </button>
        ))}
      </div>

      <label className="select-wrap">
        <span className="visually-hidden">{t("language")}</span>
        <select value={language} onChange={(e) => setLanguage(e.target.value)}>
          {LANGUAGES.map((l) => (
            <option key={l.code} value={l.code}>
              {l.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
