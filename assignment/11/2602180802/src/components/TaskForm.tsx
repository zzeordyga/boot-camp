"use client";

import { useState, type FormEvent } from "react";
import { useSettings } from "@/context/SettingsContext";
import type { NewTaskInput } from "@/types/task";

type Props = { onSubmit: (input: NewTaskInput) => Promise<unknown> | void };

export default function TaskForm({ onSubmit }: Props) {
  const { t } = useSettings();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [touched, setTouched] = useState(false);

  const invalid = touched && title.trim() === "";

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (title.trim() === "") return;
    await onSubmit({ title, description });
    setTitle("");
    setDescription("");
    setTouched(false);
  }

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <h2>{t("newTask")}</h2>
      <input
        aria-label={t("titlePlaceholder")}
        placeholder={t("titlePlaceholder")}
        value={title}
        maxLength={200}
        onChange={(e) => setTitle(e.target.value)}
        aria-invalid={invalid}
      />
      {invalid && (
        <p role="alert" className="error-text">
          {t("titleRequired")}
        </p>
      )}
      <textarea
        aria-label={t("descriptionPlaceholder")}
        placeholder={t("descriptionPlaceholder")}
        value={description}
        rows={2}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button type="submit" className="btn primary">
        {t("addTask")}
      </button>
    </form>
  );
}
