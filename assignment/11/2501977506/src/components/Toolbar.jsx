"use client";

import { useSettings } from "@/context/SettingsContext";

export default function Toolbar({ query, onQuery, status, onStatus, sortOrder, onSortOrder }) {
  const { t } = useSettings();
  const filters = [
    ["all", "filterAll"],
    ["active", "filterActive"],
    ["done", "filterDone"],
  ];

  return (
    <div className="toolbar">
      <input
        type="search"
        className="search"
        value={query}
        onChange={(e) => onQuery(e.target.value)}
        placeholder={t("search")}
        aria-label={t("search")}
      />

      <div className="segmented" role="group" aria-label="Filter">
        {filters.map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={status === value}
            className={status === value ? "seg active" : "seg"}
            onClick={() => onStatus(value)}
          >
            {t(label)}
          </button>
        ))}
      </div>

      <label className="select-wrap sort">
        <span>{t("sortBy")}</span>
        <select value={sortOrder} onChange={(e) => onSortOrder(e.target.value)}>
          <option value="newest">{t("sortNewest")}</option>
          <option value="oldest">{t("sortOldest")}</option>
          <option value="due">{t("sortDue")}</option>
          <option value="priority">{t("sortPriority")}</option>
        </select>
      </label>
    </div>
  );
}
