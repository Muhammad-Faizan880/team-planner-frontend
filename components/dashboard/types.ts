export type Workspace = "personal" | "team";
export type WorkspaceRole = "Owner" | "Member" | "Guest";
export type TaskStatus = "To do" | "Doing" | "Done";
export type TaskView = "list" | "board";
export type TaskAction = "create" | "edit" | "complete" | "delete";

export type Task = {
  id: string;
  title: string;
  dueDate: string;
  status: TaskStatus;
  createdAt: string;
};

export type TaskStore = Record<Workspace, Task[]>;

export const MAX_TASKS_PER_WORKSPACE = 5;

export function createInitialTasks(): TaskStore {
  return {
    personal: [
      {
        id: "p1",
        title: "Plan weekend reading list",
        dueDate: "2026-12-04",
        status: "Doing",
        createdAt: "",
      },
      {
        id: "p2",
        title: "Book a dentist appointment",
        dueDate: "2026-12-08",
        status: "To do",
        createdAt: "",
      },
    ],
    team: [
      {
        id: "t1",
        title: "Finalize Q4 launch checklist",
        dueDate: "2026-12-05",
        status: "Doing",
        createdAt: "",
      },
      {
        id: "t2",
        title: "Review onboarding flow",
        dueDate: "2026-12-10",
        status: "To do",
        createdAt: "",
      },
      {
        id: "t3",
        title: "Publish customer case study",
        dueDate: "2026-12-02",
        status: "Done",
        createdAt: "",
      },
    ],
  };
}

export function canPerformAction(
  role: WorkspaceRole,
  action: TaskAction,
  workspace: Workspace,
) {
  return (
    workspace === "personal" ||
    role === "Owner" ||
    (role === "Member" && action !== "delete")
  );
}
