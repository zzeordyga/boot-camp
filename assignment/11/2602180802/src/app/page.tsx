"use client";

import { useMemo, useState } from "react";
import SettingsBar from "@/components/SettingsBar";
import TaskForm from "@/components/TaskForm";
import TaskItem from "@/components/TaskItem";
import { useSettings } from "@/context/SettingsContext";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useTasks } from "@/hooks/useTasks";
import { filterTasks, sortTasks } from "@/lib/taskUtils";
import { SORT_ORDERS, type SortOrder } from "@/types/task";

export default function HomePage() {
  const { t } = useSettings();
  const { tasks, loading, error, addTask, toggleTask, editTask, removeTask } =
    useTasks();

  // Preferensi sort dipersist lewat custom hook
  const [sortOrder, setSortOrder] = useLocalStorage<SortOrder>(
    "tasks:sortOrder",
    "newest"
  );
  const [query, setQuery] = useState("");

  const visibleTasks = useMemo(
    () => sortTasks(filterTasks(tasks, query), sortOrder),
    [tasks, query, sortOrder]
  );
  const remaining = tasks.filter((task) => !task.completed).length;

  return (
    <main className="container">
      <header className="header">
        <h1>{t("appTitle")}</h1>
        <SettingsBar />
      </header>

      <TaskForm onSubmit={addTask} />

      <section className="toolbar">
        <input
          type="search"
          aria-label={t("searchPlaceholder")}
          placeholder={t("searchPlaceholder")}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <label className="field">
          <span>{t("sortBy")}</span>
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as SortOrder)}
          >
            {SORT_ORDERS.map((order) => (
              <option key={order} value={order}>
                {t(`sort.${order}` as const)}
              </option>
            ))}
          </select>
        </label>
      </section>

      {error && (
        <p role="alert" className="error-box">
          {t("errorPrefix")} {error}
        </p>
      )}

      {loading ? (
        <p className="muted">{t("loading")}</p>
      ) : visibleTasks.length === 0 ? (
        <p className="muted">{tasks.length === 0 ? t("empty") : t("noResults")}</p>
      ) : (
        <>
          <p className="muted">{t("remaining").replace("{count}", String(remaining))}</p>
          <ul className="task-list">
            {visibleTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={toggleTask}
                onEdit={editTask}
                onDelete={removeTask}
              />
            ))}
          </ul>
        </>
      )}
    </main>
  );
}
