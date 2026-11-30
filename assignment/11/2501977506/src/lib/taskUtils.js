export const PRIORITY_RANK = { high: 0, medium: 1, low: 2 };

/** Today's date as YYYY-MM-DD in the user's local time zone. */
export function todayString(now = new Date()) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** A task is overdue when it is not done and its due date is before today. */
export function isOverdue(task, now = new Date()) {
  if (!task || task.status === "done" || !task.dueDate) return false;
  return task.dueDate < todayString(now);
}

/** Filter by status ("all" | "active" | "done") and a free-text query. */
export function filterTasks(tasks, { status = "all", query = "" } = {}) {
  const q = query.trim().toLowerCase();
  return tasks.filter((task) => {
    if (status === "active" && task.status === "done") return false;
    if (status === "done" && task.status !== "done") return false;
    if (!q) return true;
    return (
      task.title.toLowerCase().includes(q) ||
      (task.description || "").toLowerCase().includes(q)
    );
  });
}

/**
 * Returns a new sorted array. order: "newest" | "oldest" | "due" | "priority".
 * Tasks without a due date go last when sorting by due date.
 */
export function sortTasks(tasks, order = "newest") {
  const copy = [...tasks];
  switch (order) {
    case "oldest":
      return copy.sort((a, b) => a.createdAt - b.createdAt);
    case "due":
      return copy.sort((a, b) => {
        if (!a.dueDate && !b.dueDate) return b.createdAt - a.createdAt;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return a.dueDate.localeCompare(b.dueDate);
      });
    case "priority":
      return copy.sort(
        (a, b) =>
          PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority] ||
          b.createdAt - a.createdAt
      );
    case "newest":
    default:
      return copy.sort((a, b) => b.createdAt - a.createdAt);
  }
}

export function getStats(tasks, now = new Date()) {
  const done = tasks.filter((t) => t.status === "done").length;
  return {
    total: tasks.length,
    done,
    active: tasks.length - done,
    overdue: tasks.filter((t) => isOverdue(t, now)).length,
  };
}
