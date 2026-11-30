"use client";

import { useMemo, useState } from "react";
import { useSettings } from "@/context/SettingsContext";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useTasks } from "@/hooks/useTasks";
import { filterTasks, getStats, sortTasks } from "@/lib/taskUtils";
import SettingsPanel from "@/components/SettingsPanel";
import TaskForm from "@/components/TaskForm";
import TaskList from "@/components/TaskList";
import Toolbar from "@/components/Toolbar";

export default function Home() {
  const { t } = useSettings();
  const { tasks, loading, error, addTask, updateTask, toggleTask, deleteTask } = useTasks();

  // User preference persisted with the custom hook
  const [sortOrder, setSortOrder] = useLocalStorage("tm:sortOrder", "newest");
  const [status, setStatus] = useState("all");
  const [query, setQuery] = useState("");

  const visible = useMemo(
    () => sortTasks(filterTasks(tasks, { status, query }), sortOrder),
    [tasks, status, query, sortOrder]
  );
  const stats = useMemo(() => getStats(tasks), [tasks]);

  return (
    <main className="shell">
      <header className="top">
        <div>
          <h1>{t("appName")}</h1>
          <p className="tagline">{t("tagline")}</p>
        </div>
        <SettingsPanel />
      </header>

      <dl className="stats" aria-label="Summary">
        {[
          ["statTotal", stats.total],
          ["statActive", stats.active],
          ["statDone", stats.done],
          ["statOverdue", stats.overdue],
        ].map(([label, value]) => (
          <div key={label} className={label === "statOverdue" && value > 0 ? "stat alert" : "stat"}>
            <dd>{value}</dd>
            <dt>{t(label)}</dt>
          </div>
        ))}
      </dl>

      {error && (
        <p className="banner" role="alert">
          {t(error)}
        </p>
      )}

      <section className="panel" aria-labelledby="new-task-heading">
        <h2 id="new-task-heading">{t("newTask")}</h2>
        <TaskForm submitLabel={t("addTask")} onSubmit={addTask} />
      </section>

      <section className="panel list-panel">
        <Toolbar
          query={query}
          onQuery={setQuery}
          status={status}
          onStatus={setStatus}
          sortOrder={sortOrder}
          onSortOrder={setSortOrder}
        />
        <TaskList
          tasks={visible}
          totalCount={tasks.length}
          loading={loading}
          onToggle={toggleTask}
          onUpdate={updateTask}
          onDelete={deleteTask}
        />
      </section>
    </main>
  );
}
