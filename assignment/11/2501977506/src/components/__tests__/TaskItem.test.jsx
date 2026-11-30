import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TaskItem from "@/components/TaskItem";
import { SettingsProvider } from "@/context/SettingsContext";

const task = {
  id: "t1",
  title: "Finish take-home case",
  description: "Next.js + Firestore",
  priority: "high",
  status: "todo",
  dueDate: "2999-01-01",
  createdAt: 1,
};

function setup(overrides = {}) {
  const handlers = {
    onToggle: jest.fn(),
    onUpdate: jest.fn().mockResolvedValue(true),
    onDelete: jest.fn(),
  };
  render(
    <SettingsProvider>
      <ul>
        <TaskItem task={{ ...task, ...overrides }} {...handlers} />
      </ul>
    </SettingsProvider>
  );
  return handlers;
}

beforeEach(() => window.localStorage.clear());

describe("TaskItem", () => {
  it("shows the title, notes and priority", () => {
    setup();
    expect(screen.getByRole("heading", { name: "Finish take-home case" })).toBeInTheDocument();
    expect(screen.getByText("Next.js + Firestore")).toBeInTheDocument();
    expect(screen.getByText("High")).toBeInTheDocument();
  });

  it("calls onToggle with the task when the checkbox is clicked", async () => {
    const { onToggle } = setup();
    await userEvent.click(screen.getByRole("checkbox", { name: "Mark as done" }));
    expect(onToggle).toHaveBeenCalledWith(expect.objectContaining({ id: "t1" }));
  });

  it("calls onDelete with the task id", async () => {
    const { onDelete } = setup();
    await userEvent.click(screen.getByRole("button", { name: /Delete/ }));
    expect(onDelete).toHaveBeenCalledWith("t1");
  });

  it("marks overdue tasks", () => {
    setup({ dueDate: "2000-01-01" });
    expect(screen.getByText(/Overdue:/)).toBeInTheDocument();
  });

  it("edits a task and saves the new title", async () => {
    const { onUpdate } = setup();
    await userEvent.click(screen.getByRole("button", { name: "Edit" }));
    const input = screen.getByLabelText("Title");
    await userEvent.clear(input);
    await userEvent.type(input, "Updated title");
    await userEvent.click(screen.getByRole("button", { name: "Save changes" }));
    expect(onUpdate).toHaveBeenCalledWith(
      "t1",
      expect.objectContaining({ title: "Updated title" })
    );
  });
});
