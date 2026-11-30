import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TaskItem from "@/components/TaskItem";
import { SettingsProvider } from "@/context/SettingsContext";
import type { Task } from "@/types/task";

const task: Task = {
  id: "t1",
  title: "Write report",
  description: "Chapter 3",
  completed: false,
  createdAt: 1,
};

function setup() {
  const onToggle = jest.fn();
  const onEdit = jest.fn();
  const onDelete = jest.fn();
  render(
    <SettingsProvider>
      <ul>
        <TaskItem task={task} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />
      </ul>
    </SettingsProvider>
  );
  return { onToggle, onEdit, onDelete, user: userEvent.setup() };
}

beforeEach(() => window.localStorage.clear());

describe("<TaskItem />", () => {
  it("renders title and description", () => {
    setup();
    expect(screen.getByText("Write report")).toBeInTheDocument();
    expect(screen.getByText("Chapter 3")).toBeInTheDocument();
  });

  it("calls onToggle with the new completed value", async () => {
    const { onToggle, user } = setup();
    await user.click(screen.getByRole("checkbox"));
    expect(onToggle).toHaveBeenCalledWith("t1", true);
  });

  it("calls onDelete with the task id", async () => {
    const { onDelete, user } = setup();
    await user.click(screen.getByRole("button", { name: /delete/i }));
    expect(onDelete).toHaveBeenCalledWith("t1");
  });

  it("edits the title and saves", async () => {
    const { onEdit, user } = setup();
    await user.click(screen.getByRole("button", { name: /edit/i }));
    const input = screen.getByRole("textbox");
    await user.clear(input);
    await user.type(input, "Write final report");
    await user.click(screen.getByRole("button", { name: /save/i }));
    expect(onEdit).toHaveBeenCalledWith("t1", "Write final report");
  });
});
