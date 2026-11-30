"use client";

import { useSettings } from "@/context/SettingsContext";
import TaskItem from "./TaskItem";

export default function TaskList({ tasks, totalCount, loading, ...handlers }) {
  const { t } = useSettings();

  if (loading) return <p className="state-message">{t("loading")}</p>;

  if (totalCount === 0) {
    return (
      <div className="empty">
        <h2>{t("emptyTitle")}</h2>
        <p>{t("emptyText")}</p>
      </div>
    );
  }

  if (tasks.length === 0) return <p className="state-message">{t("noResults")}</p>;

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} {...handlers} />
      ))}
    </ul>
  );
}
