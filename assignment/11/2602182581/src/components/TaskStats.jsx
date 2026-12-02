"use client";

import {
    ListTodo,
    Clock3,
    CircleCheck,
} from "lucide-react";

import { useSettings } from "@/context/SettingsContext";
import { getTaskStats } from "@/utils/taskUtils";

export default function TaskStats({ tasks }) {
    const { t } = useSettings();
    const stats = getTaskStats(tasks);

    return (
        <section className="stats-grid">
            <div className="stat-card">
                <div className="stat-icon total-icon">
                    <ListTodo size={24} />
                </div>

                <div>
                    <p>{t.total}</p>
                    <h2>{stats.total}</h2>
                </div>
            </div>

            <div className="stat-card">
                <div className="stat-icon pending-icon">
                    <Clock3 size={24} />
                </div>

                <div>
                    <p>{t.pending}</p>
                    <h2>{stats.pending}</h2>
                </div>
            </div>

            <div className="stat-card">
                <div className="stat-icon completed-icon">
                    <CircleCheck size={24} />
                </div>

                <div>
                    <p>{t.completed}</p>
                    <h2>{stats.completed}</h2>
                </div>
            </div>
        </section>
    );
}