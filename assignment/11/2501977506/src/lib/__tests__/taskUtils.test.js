import { filterTasks, getStats, isOverdue, sortTasks, todayString } from "@/lib/taskUtils";

const base = { description: "", status: "todo", priority: "medium", dueDate: "", createdAt: 0 };
const make = (over) => ({ ...base, ...over });

const NOW = new Date(2026, 10, 29); // 29 Nov 2026 (local)

describe("todayString", () => {
  it("formats a date as YYYY-MM-DD with zero padding", () => {
    expect(todayString(new Date(2026, 0, 5))).toBe("2026-01-05");
  });
});

describe("isOverdue", () => {
  it("is true for an active task due before today", () => {
    expect(isOverdue(make({ dueDate: "2026-11-28" }), NOW)).toBe(true);
  });
  it("is false when due today or later", () => {
    expect(isOverdue(make({ dueDate: "2026-11-29" }), NOW)).toBe(false);
    expect(isOverdue(make({ dueDate: "2026-12-01" }), NOW)).toBe(false);
  });
  it("is false for completed tasks and tasks without a due date", () => {
    expect(isOverdue(make({ dueDate: "2026-01-01", status: "done" }), NOW)).toBe(false);
    expect(isOverdue(make({}), NOW)).toBe(false);
  });
});

describe("filterTasks", () => {
  const tasks = [
    make({ id: "1", title: "Write report", status: "todo" }),
    make({ id: "2", title: "Buy milk", status: "done", description: "for the report party" }),
  ];
  it("filters by status", () => {
    expect(filterTasks(tasks, { status: "active" }).map((t) => t.id)).toEqual(["1"]);
    expect(filterTasks(tasks, { status: "done" }).map((t) => t.id)).toEqual(["2"]);
  });
  it("matches the query in title or description, ignoring case", () => {
    expect(filterTasks(tasks, { query: "REPORT" })).toHaveLength(2);
    expect(filterTasks(tasks, { query: "milk" })).toHaveLength(1);
  });
});

describe("sortTasks", () => {
  const tasks = [
    make({ id: "a", createdAt: 1, priority: "low", dueDate: "2026-12-10" }),
    make({ id: "b", createdAt: 3, priority: "high", dueDate: "" }),
    make({ id: "c", createdAt: 2, priority: "medium", dueDate: "2026-12-01" }),
  ];
  const ids = (order) => sortTasks(tasks, order).map((t) => t.id);

  it("sorts newest and oldest first", () => {
    expect(ids("newest")).toEqual(["b", "c", "a"]);
    expect(ids("oldest")).toEqual(["a", "c", "b"]);
  });
  it("sorts by due date with undated tasks last", () => {
    expect(ids("due")).toEqual(["c", "a", "b"]);
  });
  it("sorts by priority", () => {
    expect(ids("priority")).toEqual(["b", "c", "a"]);
  });
  it("does not mutate the input array", () => {
    const copy = [...tasks];
    sortTasks(tasks, "oldest");
    expect(tasks).toEqual(copy);
  });
});

describe("getStats", () => {
  it("counts total, active, done and overdue", () => {
    const stats = getStats(
      [
        make({ dueDate: "2026-11-01" }),
        make({ status: "done" }),
        make({ dueDate: "2027-01-01" }),
      ],
      NOW
    );
    expect(stats).toEqual({ total: 3, active: 2, done: 1, overdue: 1 });
  });
});
