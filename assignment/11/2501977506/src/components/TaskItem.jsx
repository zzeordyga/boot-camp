"use client";

import { useState } from "react";
import { useSettings } from "@/context/SettingsContext";
import { isOverdue } from "@/lib/taskUtils";
import TaskForm from "./TaskForm";

export default function TaskItem({ task, onToggle, onUpdate, onDelete }) {
  const { t, language } = useSettings();
  const [editing, setEditing] = useState(false);
  const done = task.status === "done";
  const overdue = isOverdue(task);

  if (editing) {
    return (
      <li className="task editing">
        <TaskForm
          initial={task}
          submitLabel={t("saveChanges")}
          onCancel={() => setEditing(false)}
          onSubmit={async (values) => {
            const ok = await onUpdate(task.id, {
              title: values.title.trim(),
              description: values.description.trim(),
              priority: values.priority,
              dueDate: values.dueDate,
            });
            if (ok) setEditing(false);
            return ok;
          }}
        />
      </li>
    );
  }

  const dueLabel = task.dueDate
    ? new Intl.DateTimeFormat(language === "id" ? "id-ID" : "en-US", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(new Date(`${task.dueDate}T00:00:00`))
    : null;

  return (
    <li className={`task priority-${task.priority}${done ? " is-done" : ""}`}>
      <input
        type="checkbox"
        className="check"
        checked={done}
        onChange={() => onToggle(task)}
        aria-label={done ? t("markActive") : t("markDone")}
      />

      <div className="task-body">
        <h3 className="task-title">{task.title}</h3>
        {task.description && <p className="task-notes">{task.description}</p>}
        <p className="task-meta">
          <span className={`tag tag-${task.priority}`}>{t(task.priority)}</span>
          {dueLabel && (
            <span className={overdue ? "due overdue" : "due"}>
              {overdue ? `${t("overdue")}: ` : `${t("due")}: `}
              {dueLabel}
            </span>
          )}
        </p>
      </div>

      <div className="task-actions">
        <button type="button" className="btn small" onClick={() => setEditing(true)}>
          {t("edit")}
        </button>
        <button
          type="button"
          className="btn small danger"
          onClick={() => onDelete(task.id)}
          aria-label={`${t("delete")}: ${task.title}`}
        >
          {t("delete")}
        </button>
      </div>
    </li>
  );
}
