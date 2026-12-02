import {
    render,
    screen,
    fireEvent,
    waitFor,
} from "@testing-library/react";

import TaskCard from "@/components/TaskCard";

import {
    SettingsProvider,
} from "@/context/SettingsContext";

const sampleTask = {
    id: "task-1",
    title: "Learn Next.js",
    description: "Complete the task management project",
    completed: false,
};

function renderTaskCard(task = sampleTask) {
    const onToggle = jest.fn().mockResolvedValue();
    const onUpdate = jest.fn().mockResolvedValue();
    const onDelete = jest.fn().mockResolvedValue();

    render(
        <SettingsProvider>
            <TaskCard
                task={task}
                onToggle={onToggle}
                onUpdate={onUpdate}
                onDelete={onDelete}
            />
        </SettingsProvider>
    );

    return {
        onToggle,
        onUpdate,
        onDelete,
    };
}

beforeEach(() => {
    localStorage.clear();
});

describe("TaskCard component", () => {
    test("renders the task title and description", () => {
        renderTaskCard();

        expect(
            screen.getByText("Learn Next.js")
        ).toBeInTheDocument();

        expect(
            screen.getByText(
                "Complete the task management project"
            )
        ).toBeInTheDocument();
    });

    test("calls onToggle when completion button is clicked", async () => {
        const { onToggle } = renderTaskCard();

        fireEvent.click(
            screen.getByRole("button", {
                name: "Mark as completed",
            })
        );

        await waitFor(() => {
            expect(onToggle).toHaveBeenCalledWith(
                sampleTask
            );

            expect(
                screen.getByRole("button", {
                    name: "Mark as completed",
                })
            ).toBeEnabled();
        });
    });

    test("displays completed status", () => {
        renderTaskCard({
            ...sampleTask,
            completed: true,
        });

        expect(
            screen.getByText("Completed")
        ).toBeInTheDocument();
    });

    test("allows editing and saving a task", async () => {
        const { onUpdate } = renderTaskCard();

        fireEvent.click(
            screen.getByRole("button", {
                name: "Edit",
            })
        );

        fireEvent.change(
            screen.getByRole("textbox", {
                name: "Task title",
            }),
            {
                target: {
                    value: "Updated task",
                },
            }
        );

        fireEvent.click(
            screen.getByRole("button", {
                name: "Save",
            })
        );

        await waitFor(() => {
            expect(onUpdate).toHaveBeenCalledWith(
                "task-1",
                {
                    title: "Updated task",
                    description:
                        "Complete the task management project",
                }
            );

            expect(
                screen.queryByRole("button", {
                    name: "Save",
                })
            ).not.toBeInTheDocument();
        });
    });

    test("calls onDelete after confirmation", async () => {
        const confirmSpy = jest
            .spyOn(window, "confirm")
            .mockReturnValue(true);

        const { onDelete } = renderTaskCard();

        fireEvent.click(
            screen.getByRole("button", {
                name: "Delete",
            })
        );

        await waitFor(() => {
            expect(onDelete).toHaveBeenCalledWith(
                "task-1"
            );

            expect(
                screen.getByRole("button", {
                    name: "Delete",
                })
            ).toBeEnabled();
        });

        confirmSpy.mockRestore();
    });
});