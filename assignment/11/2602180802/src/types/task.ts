export type Task = {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  /** epoch milliseconds */
  createdAt: number;
};

export type NewTaskInput = {
  title: string;
  description: string;
};

export type SortOrder = "newest" | "oldest" | "title-asc" | "title-desc" | "status";

export const SORT_ORDERS: SortOrder[] = [
  "newest",
  "oldest",
  "title-asc",
  "title-desc",
  "status",
];
