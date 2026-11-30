"use client";

import { useState } from "react";
import { useSettings } from "@/context/SettingsContext";
import type { Task } from "@/types/task";

type Props = {
  task: Task;
  onToggle: (id: string, completed: boolean) => void;
  onEdit: (id: string, title: string) => void;
  onDelete: (id: string) => void;
};

export default function TaskItem({ task, onToggle, onEdit, onDelete }: Props) {
  const { t } = useSettings();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(task.title);

  function save() {
    const next = draft.trim();
    if (next && next !== task.title) onEdit(task.id, next);
    setEditing(false);
  }

  function cancel() {
    setDraft(task.title);
    setEditing(false);
  }

  return (
    <li className={`card task ${task.completed ? "done" : ""}`}>
      <input
        type="checkbox"
        aria-label={task.title}
        checked={task.completed}
        onChange={(e) => onToggle(task.id, e.target.checked)}
      />

      <div className="task-body">
        {editing ? (
          <input
            autoFocus
            aria-label={t("edit")}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") save();
              if (e.key === "Escape") cancel();
            }}
          />
        ) : (
          <>
            <span className="task-title">{task.title}</span>
            {task.description && <p className="task-desc">{task.description}</p>}
          </>
        )}
      </div>

      <div className="task-actions">
        {editing ? (
          <>
            <button className="btn primary" onClick={save}>
              {t("save")}
            </button>
            <button className="btn" onClick={cancel}>
              {t("cancel")}
            </button>
          </>
        ) : (
          <>
            <button
              className="btn"
              aria-label={`${t("edit")} ${task.title}`}
              onClick={() => {
                setDraft(task.title);
                setEditing(true);
              }}
            >
              {t("edit")}
            </button>
            <button
              className="btn danger"
              aria-label={`${t("delete")} ${task.title}`}
              onClick={() => onDelete(task.id)}
            >
              {t("delete")}
            </button>
          </>
        )}
      </div>
    </li>
  );
}
