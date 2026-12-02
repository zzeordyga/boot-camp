"use client";

import { useMemo } from "react";

import TaskForm from "@/components/TaskForm";
import TaskList from "@/components/TaskList";
import TaskStats from "@/components/TaskStats";

import useTasks from "@/hooks/useTasks";
import useLocalStorage from "@/hooks/useLocalStorage";

import { useSettings } from "@/context/SettingsContext";
import { sortTasks } from "@/utils/taskUtils";

export default function Home() {
    const { t } = useSettings();

    const {
        tasks,
        loading,
        error,
        addTask,
        updateTask,
        deleteTask,
        toggleTask,
    } = useTasks();

    const [sortOrder, setSortOrder] = useLocalStorage(
        "taskflow-sort",
        "newest"
    );

    const sortedTasks = useMemo(
        () => sortTasks(tasks, sortOrder),
        [tasks, sortOrder]
    );

    return (
        <main className="main-container">
            <section className="page-heading">
                <span className="eyebrow">
                    PERSONAL WORKSPACE
                </span>

                <h1>{t.title}</h1>
                <p>{t.subtitle}</p>
            </section>

            {error && (
                <div className="error-banner" role="alert">
                    {error}
                </div>
            )}

            <TaskStats tasks={tasks} />

            <TaskForm
                onAdd={addTask}
                disabled={loading || Boolean(error)}
            />

            <TaskList
                tasks={sortedTasks}
                loading={loading}
                sortOrder={sortOrder}
                setSortOrder={setSortOrder}
                onToggle={toggleTask}
                onUpdate={updateTask}
                onDelete={deleteTask}
            />
        </main>
    );
}