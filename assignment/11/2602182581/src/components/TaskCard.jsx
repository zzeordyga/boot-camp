"use client";

import { useState } from "react";

import {
    Circle,
    CircleCheck,
    Pencil,
    Trash2,
} from "lucide-react";

import { useSettings } from "@/context/SettingsContext";

export default function TaskCard({
    task,
    onToggle,
    onUpdate,
    onDelete,
}) {
    const { t } = useSettings();

    const [editing, setEditing] = useState(false);
    const [title, setTitle] = useState(task.title);
    const [description, setDescription] = useState(
        task.description || ""
    );

    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");

    async function performAction(action) {
        try {
            setBusy(true);
            setError("");
            await action();
        } catch (error) {
            setError(error.message);
        } finally {
            setBusy(false);
        }
    }

    function startEditing() {
        setTitle(task.title);
        setDescription(task.description || "");
        setEditing(true);
    }

    async function handleSave(event) {
        event.preventDefault();

        if (!title.trim()) {
            setError(t.titleRequired);
            return;
        }

        await performAction(async () => {
            await onUpdate(task.id, {
                title: title.trim(),
                description: description.trim(),
            });

            setEditing(false);
        });
    }

    async function handleDelete() {
        if (window.confirm(t.deleteConfirm)) {
            await performAction(() => onDelete(task.id));
        }
    }

    return (
        <article
            className={`task-card ${
                task.completed ? "task-completed" : ""
            }`}
        >
            {editing ? (
                <form
                    className="edit-form"
                    onSubmit={handleSave}
                >
                    <input
                        value={title}
                        aria-label={t.taskTitle}
                        maxLength={100}
                        onChange={(event) =>
                            setTitle(event.target.value)
                        }
                        required
                    />

                    <textarea
                        value={description}
                        aria-label={t.description}
                        maxLength={500}
                        onChange={(event) =>
                            setDescription(event.target.value)
                        }
                        rows={3}
                    />

                    <div className="edit-actions">
                        <button
                            type="submit"
                            className="primary-button"
                            disabled={busy}
                        >
                            {t.save}
                        </button>

                        <button
                            type="button"
                            className="secondary-button"
                            onClick={() => setEditing(false)}
                            disabled={busy}
                        >
                            {t.cancel}
                        </button>
                    </div>
                </form>
            ) : (
                <div className="task-content">
                    <button
                        className="task-toggle"
                        aria-label={
                            task.completed
                                ? t.incomplete
                                : t.complete
                        }
                        aria-pressed={task.completed}
                        disabled={busy}
                        onClick={() =>
                            performAction(() => onToggle(task))
                        }
                    >
                        {task.completed ? (
                            <CircleCheck size={24} />
                        ) : (
                            <Circle size={24} />
                        )}
                    </button>

                    <div className="task-information">
                        <h3>{task.title}</h3>

                        {task.description && (
                            <p>{task.description}</p>
                        )}

                        <span
                            className={`status-badge ${
                                task.completed
                                    ? "status-completed"
                                    : "status-pending"
                            }`}
                        >
                            {task.completed
                                ? t.completed
                                : t.pending}
                        </span>
                    </div>

                    <div className="task-actions">
                        <button
                            className="icon-button"
                            aria-label={t.edit}
                            onClick={startEditing}
                            disabled={busy}
                        >
                            <Pencil size={18} />
                        </button>

                        <button
                            className="icon-button delete-button"
                            aria-label={t.delete}
                            onClick={handleDelete}
                            disabled={busy}
                        >
                            <Trash2 size={18} />
                        </button>
                    </div>
                </div>
            )}

            {error && (
                <p className="error-message" role="alert">
                    {error}
                </p>
            )}
        </article>
    );
}