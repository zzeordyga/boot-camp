import {
    sortTasks,
    getTaskStats,
} from "@/utils/taskUtils";

const sampleTasks = [
    {
        id: "1",
        title: "Study React",
        completed: false,
        createdAt: 1000,
    },
    {
        id: "2",
        title: "Build Application",
        completed: true,
        createdAt: 3000,
    },
    {
        id: "3",
        title: "Complete Assignment",
        completed: false,
        createdAt: 2000,
    },
];

describe("sortTasks utility", () => {
    test("sorts tasks from newest to oldest", () => {
        const result = sortTasks(sampleTasks, "newest");

        expect(result.map((task) => task.id)).toEqual([
            "2", "3", "1",
        ]);
    });

    test("sorts tasks from oldest to newest", () => {
        const result = sortTasks(sampleTasks, "oldest");

        expect(result.map((task) => task.id)).toEqual([
            "1", "3", "2",
        ]);
    });

    test("sorts tasks alphabetically", () => {
        const result = sortTasks(
            sampleTasks,
            "alphabetical"
        );

        expect(result.map((task) => task.title)).toEqual([
            "Build Application",
            "Complete Assignment",
            "Study React",
        ]);
    });

    test("does not modify the original array", () => {
        sortTasks(sampleTasks, "newest");

        expect(sampleTasks[0].id).toBe("1");
    });
});

describe("getTaskStats utility", () => {
    test("calculates task statistics correctly", () => {
        expect(getTaskStats(sampleTasks)).toEqual({
            total: 3,
            completed: 1,
            pending: 2,
        });
    });

    test("handles an empty task list", () => {
        expect(getTaskStats([])).toEqual({
            total: 0,
            completed: 0,
            pending: 0,
        });
    });
});