"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { useSettings } from "@/context/SettingsContext";

export default function TaskForm({ onAdd, disabled }) {
    const { t } = useSettings();

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    async function handleSubmit(event) {
        event.preventDefault();

        if (!title.trim()) {
            setError(t.titleRequired);
            return;
        }

        try {
            setSubmitting(true);
            setError("");

            await onAdd(title, description);

            setTitle("");
            setDescription("");
        } catch (error) {
            setError(error.message);
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <section className="panel">
            <h2 className="section-title">
                {t.createTask}
            </h2>

            <form
                className="task-form"
                onSubmit={handleSubmit}
            >
                <input
                    type="text"
                    placeholder={t.taskTitle}
                    aria-label={t.taskTitle}
                    value={title}
                    maxLength={100}
                    onChange={(event) =>
                        setTitle(event.target.value)
                    }
                    required
                />

                <textarea
                    placeholder={t.description}
                    aria-label={t.description}
                    value={description}
                    maxLength={500}
                    onChange={(event) =>
                        setDescription(event.target.value)
                    }
                    rows={3}
                />

                {error && (
                    <p className="error-message" role="alert">
                        {error}
                    </p>
                )}

                <button
                    type="submit"
                    className="primary-button"
                    disabled={submitting || disabled}
                >
                    <Plus size={19} />

                    {submitting
                        ? t.loading
                        : t.addTask}
                </button>
            </form>
        </section>
    );
}