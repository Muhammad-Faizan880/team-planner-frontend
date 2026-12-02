import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent } from "react";
import type { TaskCardTask } from "../tasks/TaskCard";
import {
  canPerformAction,
  createInitialTasks,
  MAX_TASKS_PER_WORKSPACE,
  type Task,
  type TaskAction,
  type TaskStatus,
  type TaskStore,
  type TaskView,
  type Workspace,
  type WorkspaceRole,
} from "./types";
import { loadTaskStore, saveTaskStore } from "./taskRepository";
import { simulateTaskRequest } from "./taskService";

type TaskDialog = "add" | Task | null;

function getLocalToday() {
  const date = new Date();
  const localDate = new Date(
    date.getTime() - date.getTimezoneOffset() * 60_000,
  );
  return localDate.toISOString().slice(0, 10);
}

export function usePlannerDashboard() {
  const [workspace, setWorkspace] = useState<Workspace>("team");
  const [role, setRole] = useState<WorkspaceRole>("Owner");
  const [tasks, setTasks] = useState<TaskStore>(() => createInitialTasks());
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [dialog, setDialog] = useState<TaskDialog>(null);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [view, setView] = useState<TaskView>("board");
  const [query, setQuery] = useState("");
  const tasksRef = useRef(tasks);
  const requestInFlight = useRef(false);
  const retryOperationRef = useRef<(() => Promise<boolean>) | null>(null);

  const loadSavedTasks = useCallback(() => {
    retryOperationRef.current = null;
    setIsLoading(true);
    setError(null);
    try {
      const savedTasks = loadTaskStore();
      tasksRef.current = savedTasks;
      setTasks(savedTasks);
    } catch (loadError) {
      const starterTasks = createInitialTasks();
      tasksRef.current = starterTasks;
      setTasks(starterTasks);
      setError(
        loadError instanceof Error
          ? `${loadError.message} Showing starter tasks instead.`
          : "Saved tasks could not be loaded. Showing starter tasks instead.",
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(loadSavedTasks, 0);
    return () => window.clearTimeout(timer);
  }, [loadSavedTasks]);

  const currentTasks = tasks[workspace];
  const visibleTasks = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return currentTasks.filter((task) =>
      task.title.toLowerCase().includes(normalizedQuery),
    );
  }, [currentTasks, query]);

  const stats = useMemo(
    () => ({
      total: currentTasks.length,
      done: currentTasks.filter((task) => task.status === "Done").length,
      open: currentTasks.filter((task) => task.status !== "Done").length,
    }),
    [currentTasks],
  );

  const can = useCallback(
    (action: TaskAction) => canPerformAction(role, action, workspace),
    [role, workspace],
  );

  const switchWorkspace = (nextWorkspace: Workspace) => {
    if (nextWorkspace === workspace) return;
    retryOperationRef.current = null;
    setWorkspace(nextWorkspace);
    setQuery("");
    setError(null);
    setNotice(null);
    setDialog(null);
    setSelectedTask(null);
  };

  const runTaskRequest = async (
    updateStore: (current: TaskStore) => TaskStore,
    optimistic = false,
  ) => {
    if (requestInFlight.current) return false;

    requestInFlight.current = true;
    setIsSaving(true);
    setError(null);
    let previousTasks: TaskStore | null = null;
    let optimisticTasks: TaskStore | null = null;

    try {
      if (optimistic) {
        previousTasks = tasksRef.current;
        optimisticTasks = updateStore(previousTasks);
        tasksRef.current = optimisticTasks;
        setTasks(optimisticTasks);
      }

      await simulateTaskRequest();
      const nextTasks = optimisticTasks ?? updateStore(tasksRef.current);
      saveTaskStore(nextTasks);
      tasksRef.current = nextTasks;
      setTasks(nextTasks);
      return true;
    } catch (requestError) {
      if (optimisticTasks && previousTasks) {
        tasksRef.current = previousTasks;
        setTasks(previousTasks);
      }
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Something went wrong. Your changes were not saved.",
      );
      return false;
    } finally {
      requestInFlight.current = false;
      setIsSaving(false);
    }
  };

  const runRetryableTaskRequest = async (
    updateStore: (current: TaskStore) => TaskStore,
    onSuccess?: () => void,
    optimistic = false,
  ) => {
    if (requestInFlight.current) return false;

    retryOperationRef.current = null;
    const attempt = async (): Promise<boolean> => {
      const saved = await runTaskRequest(updateStore, optimistic);
      if (saved) {
        retryOperationRef.current = null;
        onSuccess?.();
      } else {
        retryOperationRef.current = attempt;
      }
      return saved;
    };

    return attempt();
  };

  const retryLastOperation = async () => {
    if (requestInFlight.current) return;

    const retryOperation = retryOperationRef.current;
    if (retryOperation) {
      await retryOperation();
      return;
    }

    loadSavedTasks();
  };

  const saveTask = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const title = String(formData.get("title") ?? "").trim();
    const dueDate = String(formData.get("dueDate") ?? "");
    const targetWorkspace = workspace;
    const editingTask = dialog !== "add" ? dialog : null;

    if (!title || !dueDate) {
      setNotice("Add a title and due date first.");
      return;
    }
    if (dueDate < getLocalToday()) {
      setNotice("Choose a due date that is today or later.");
      return;
    }
    if (!canPerformAction(role, editingTask ? "edit" : "create", targetWorkspace)) {
      return;
    }
    if (!editingTask && tasksRef.current[targetWorkspace].length >= MAX_TASKS_PER_WORKSPACE) {
      setNotice(
        `This space is limited to ${MAX_TASKS_PER_WORKSPACE} tasks. Upgrade your plan to add more.`,
      );
      setDialog(null);
      return;
    }

    await runRetryableTaskRequest(
      (current) => ({
        ...current,
        [targetWorkspace]: editingTask
          ? current[targetWorkspace].map((task) =>
              task.id === editingTask.id ? { ...task, title, dueDate } : task,
            )
          : [
              ...current[targetWorkspace],
              {
                id: crypto.randomUUID(),
                title,
                dueDate,
                status: "To do",
                createdAt: new Date().toISOString(),
              },
            ],
      }),
      () => {
        setDialog(null);
        setNotice(null);
      },
    );
  };

  const updateTask = async (
    taskId: string,
    action: "complete" | "delete",
    targetWorkspace = workspace,
  ) => {
    if (!canPerformAction(role, action, targetWorkspace)) return false;

    return runRetryableTaskRequest(
      (current) => ({
        ...current,
        [targetWorkspace]:
          action === "delete"
            ? current[targetWorkspace].filter((task) => task.id !== taskId)
            : current[targetWorkspace].map((task) =>
                task.id === taskId ? { ...task, status: "Done" } : task,
              ),
      }),
      () => {
        if (selectedTask?.id === taskId) setSelectedTask(null);
      },
    );
  };

  const moveTask = async (task: TaskCardTask, status: TaskStatus) => {
    if (
      task.status === status ||
      !canPerformAction(role, "edit", workspace)
    ) {
      return false;
    }

    return runRetryableTaskRequest(
      (current) => ({
        ...current,
        [workspace]: current[workspace].map((item) =>
          item.id === task.id ? { ...item, status } : item,
        ),
      }),
      undefined,
      true,
    );
  };

  return {
    workspace,
    role,
    setRole,
    tasks,
    currentTasks,
    visibleTasks,
    stats,
    isLoading,
    isSaving,
    error,
    notice,
    dialog,
    selectedTask,
    view,
    query,
    can,
    switchWorkspace,
    setView,
    setQuery,
    setNotice,
    setDialog,
    setSelectedTask,
    loadSavedTasks,
    retryLastOperation,
    saveTask,
    updateTask,
    moveTask,
  };
}
