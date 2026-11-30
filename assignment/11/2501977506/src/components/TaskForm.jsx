"use client";

import { useState } from "react";
import { useSettings } from "@/context/SettingsContext";

const EMPTY = { title: "", description: "", priority: "medium", dueDate: "" };

/** Used for both creating a task and editing an existing one. */
export default function TaskForm({ initial = EMPTY, onSubmit, onCancel, submitLabel }) {
  const { t } = useSettings();
  const [form, setForm] = useState({ ...EMPTY, ...initial });
  const [showError, setShowError] = useState(false);
  const [busy, setBusy] = useState(false);

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim()) {
      setShowError(true);
      return;
    }
    setBusy(true);
    const ok = await onSubmit(form);
    setBusy(false);
    if (ok && !onCancel) {
      setForm(EMPTY); // reset after creating
      setShowError(false);
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <div className="field grow">
        <label htmlFor="task-title">{t("title")}</label>
        <input
          id="task-title"
          type="text"
          value={form.title}
          onChange={update("title")}
          placeholder={t("titlePlaceholder")}
          aria-invalid={showError && !form.title.trim()}
          aria-describedby={showError ? "title-error" : undefined}
          maxLength={120}
        />
        {showError && !form.title.trim() && (
          <p id="title-error" className="field-error" role="alert">
            {t("titleRequired")}
          </p>
        )}
      </div>

      <div className="field grow">
        <label htmlFor="task-description">{t("description")}</label>
        <textarea
          id="task-description"
          rows={2}
          value={form.description}
          onChange={update("description")}
          placeholder={t("descriptionPlaceholder")}
          maxLength={500}
        />
      </div>

      <div className="field">
        <label htmlFor="task-priority">{t("priority")}</label>
        <select id="task-priority" value={form.priority} onChange={update("priority")}>
          <option value="high">{t("high")}</option>
          <option value="medium">{t("medium")}</option>
          <option value="low">{t("low")}</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="task-due">{t("dueDate")}</label>
        <input id="task-due" type="date" value={form.dueDate} onChange={update("dueDate")} />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn primary" disabled={busy}>
          {submitLabel}
        </button>
        {onCancel && (
          <button type="button" className="btn" onClick={onCancel}>
            {t("cancel")}
          </button>
        )}
      </div>
    </form>
  );
}
