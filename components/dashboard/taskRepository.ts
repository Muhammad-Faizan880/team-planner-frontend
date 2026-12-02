import type { Task, TaskStatus, TaskStore } from "./types";
import { createInitialTasks } from "./types";

const STORAGE_KEY = "team-planner-tasks";
const taskStatuses = new Set<TaskStatus>(["To do", "Doing", "Done"]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isTask(value: unknown): value is Task {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.title === "string" &&
    typeof value.dueDate === "string" &&
    typeof value.createdAt === "string" &&
    typeof value.status === "string" &&
    taskStatuses.has(value.status as TaskStatus)
  );
}

function isTaskStore(value: unknown): value is TaskStore {
  return (
    isRecord(value) &&
    Array.isArray(value.personal) &&
    value.personal.every(isTask) &&
    Array.isArray(value.team) &&
    value.team.every(isTask)
  );
}

export function loadTaskStore(): TaskStore {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw === null) return createInitialTasks();

  let saved: unknown;
  try {
    saved = JSON.parse(raw);
  } catch {
    throw new Error("Saved task data is corrupted.");
  }

  if (!isTaskStore(saved)) {
    throw new Error("Saved task data has an unsupported format.");
  }

  return saved;
}

export function saveTaskStore(tasks: TaskStore) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}
