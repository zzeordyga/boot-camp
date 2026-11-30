import type { SortOrder, Task } from "@/types/task";

const byTitle = (a: Task, b: Task) =>
  a.title.localeCompare(b.title, undefined, { sensitivity: "base" });

/** Mengembalikan array baru yang sudah diurutkan (tidak memutasi input). */
export function sortTasks(tasks: Task[], order: SortOrder): Task[] {
  const copy = [...tasks];
  switch (order) {
    case "newest":
      return copy.sort((a, b) => b.createdAt - a.createdAt);
    case "oldest":
      return copy.sort((a, b) => a.createdAt - b.createdAt);
    case "title-asc":
      return copy.sort(byTitle);
    case "title-desc":
      return copy.sort((a, b) => byTitle(b, a));
    case "status":
      // belum selesai dulu, lalu yang terbaru
      return copy.sort(
        (a, b) =>
          Number(a.completed) - Number(b.completed) || b.createdAt - a.createdAt
      );
    default:
      return copy;
  }
}

/** Filter berdasarkan title / description (case-insensitive). */
export function filterTasks(tasks: Task[], query: string): Task[] {
  const q = query.trim().toLowerCase();
  if (!q) return tasks;
  return tasks.filter(
    (t) =>
      t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q)
  );
}
