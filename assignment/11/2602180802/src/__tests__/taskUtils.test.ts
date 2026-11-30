import { filterTasks, sortTasks } from "@/lib/taskUtils";
import type { Task } from "@/types/task";

const make = (over: Partial<Task>): Task => ({
  id: "x",
  title: "Task",
  description: "",
  completed: false,
  createdAt: 0,
  ...over,
});

const tasks: Task[] = [
  make({ id: "1", title: "banana", createdAt: 100, completed: true }),
  make({ id: "2", title: "Apple", createdAt: 300 }),
  make({ id: "3", title: "cherry", createdAt: 200, description: "buy fruit" }),
];

const ids = (list: Task[]) => list.map((t) => t.id);

describe("sortTasks", () => {
  it("newest -> createdAt desc", () => {
    expect(ids(sortTasks(tasks, "newest"))).toEqual(["2", "3", "1"]);
  });

  it("oldest -> createdAt asc", () => {
    expect(ids(sortTasks(tasks, "oldest"))).toEqual(["1", "3", "2"]);
  });

  it("title-asc is case-insensitive", () => {
    expect(ids(sortTasks(tasks, "title-asc"))).toEqual(["2", "1", "3"]);
  });

  it("title-desc reverses title-asc", () => {
    expect(ids(sortTasks(tasks, "title-desc"))).toEqual(["3", "1", "2"]);
  });

  it("status puts unfinished first, then newest", () => {
    expect(ids(sortTasks(tasks, "status"))).toEqual(["2", "3", "1"]);
  });

  it("does not mutate the input array", () => {
    const before = ids(tasks);
    sortTasks(tasks, "oldest");
    expect(ids(tasks)).toEqual(before);
  });
});

describe("filterTasks", () => {
  it("returns everything for an empty query", () => {
    expect(filterTasks(tasks, "   ")).toHaveLength(3);
  });

  it("matches title or description, case-insensitive", () => {
    expect(ids(filterTasks(tasks, "APPLE"))).toEqual(["2"]);
    expect(ids(filterTasks(tasks, "fruit"))).toEqual(["3"]);
  });
});
