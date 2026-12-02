"use client";

import { ClipboardList } from "lucide-react";

import TaskCard from "./TaskCard";
import { useSettings } from "@/context/SettingsContext";

export default function TaskList({
    tasks,
    loading,
    sortOrder,
    setSortOrder,
    onToggle,
    onUpdate,
    onDelete,
}) {
    const { t } = useSettings();

    return (
        <section className="task-list-section">
            <div className="task-list-header">
                <h2 className="section-title">
                    {t.taskList}
                </h2>

                <select
                    value={sortOrder}
                    aria-label="Sort tasks"
                    onChange={(event) =>
                        setSortOrder(event.target.value)
                    }
                >
                    <option value="newest">
                        {t.newest}
                    </option>

                    <option value="oldest">
                        {t.oldest}
                    </option>

                    <option value="alphabetical">
                        {t.alphabetical}
                    </option>
                </select>
            </div>

            {loading ? (
                <div className="empty-state">
                    <p>{t.loading}</p>
                </div>
            ) : tasks.length === 0 ? (
                <div className="empty-state">
                    <ClipboardList size={42} />
                    <p>{t.empty}</p>
                </div>
            ) : (
                <div className="task-list">
                    {tasks.map((task) => (
                        <TaskCard
                            key={task.id}
                            task={task}
                            onToggle={onToggle}
                            onUpdate={onUpdate}
                            onDelete={onDelete}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}