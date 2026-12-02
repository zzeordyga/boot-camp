function getTimestamp(value) {
    if (!value) return 0;

    if (typeof value.toMillis === "function") {
        return value.toMillis();
    }

    if (typeof value === "number") {
        return value;
    }

    return new Date(value).getTime() || 0;
}

export function sortTasks(tasks, sortOrder) {
    const sortedTasks = [...tasks];

    switch (sortOrder) {
        case "oldest":
            return sortedTasks.sort(
                (a, b) =>
                    getTimestamp(a.createdAt) -
                    getTimestamp(b.createdAt)
            );

        case "alphabetical":
            return sortedTasks.sort((a, b) =>
                a.title.localeCompare(b.title)
            );

        case "newest":
        default:
            return sortedTasks.sort(
                (a, b) =>
                    getTimestamp(b.createdAt) -
                    getTimestamp(a.createdAt)
            );
    }
}

export function getTaskStats(tasks) {
    const completed = tasks.filter(
        (task) => task.completed
    ).length;

    return {
        total: tasks.length,
        completed,
        pending: tasks.length - completed,
    };
}