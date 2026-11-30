"use client";

import { useCallback, useEffect, useState } from "react";
import {
  createTask,
  deleteTask,
  subscribeToTasks,
  updateTask,
} from "@/services/tasks";
import type { NewTaskInput, Task } from "@/types/task";

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Listener real-time; cleanup = unsubscribe (cegah memory leak)
  useEffect(() => {
    const unsubscribe = subscribeToTasks(
      (data) => {
        setTasks(data);
        setError(null);
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      }
    );
    return unsubscribe;
  }, []);

  const run = useCallback(async (action: () => Promise<unknown>) => {
    try {
      await action();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    }
  }, []);

  const addTask = useCallback(
    (input: NewTaskInput) => run(() => createTask(input)),
    [run]
  );
  const toggleTask = useCallback(
    (id: string, completed: boolean) => run(() => updateTask(id, { completed })),
    [run]
  );
  const editTask = useCallback(
    (id: string, title: string) => run(() => updateTask(id, { title: title.trim() })),
    [run]
  );
  const removeTask = useCallback((id: string) => run(() => deleteTask(id)), [run]);

  return { tasks, loading, error, addTask, toggleTask, editTask, removeTask };
}
