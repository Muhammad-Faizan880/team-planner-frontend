import { Icon } from "../Icon";
import { TaskBoard } from "../tasks/TaskBoard";
import { TaskList } from "../tasks/TaskList";
import type { TaskCardTask } from "../tasks/TaskCard";
import { Button } from "../ui/Button";
import type { TaskStatus, TaskView } from "./types";

type Props = {
  tasks: TaskCardTask[];
  isLoading: boolean;
  isSaving: boolean;
  error: string | null;
  notice: string | null;
  view: TaskView;
  hasActiveSearch: boolean;
  canCreate: boolean;
  canComplete: boolean;
  canEdit: boolean;
  canDelete: boolean;
  onClearNotice: () => void;
  onReload: () => void;
  onAddTask: () => void;
  onComplete: (task: TaskCardTask) => void;
  onEdit: (task: TaskCardTask) => void;
  onDelete: (task: TaskCardTask) => void;
  onOpen: (task: TaskCardTask) => void;
  onMove: (task: TaskCardTask, status: TaskStatus) => void;
};

export function TaskResults({
  tasks,
  isLoading,
  isSaving,
  error,
  notice,
  view,
  hasActiveSearch,
  canCreate,
  canComplete,
  canEdit,
  canDelete,
  onClearNotice,
  onReload,
  onAddTask,
  onComplete,
  onEdit,
  onDelete,
  onOpen,
  onMove,
}: Props) {
  const actionsEnabled = !isSaving;

  return (
    <>
      {notice && (
        <div
          className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800"
          role="status"
        >
          <span>{notice}</span>
          <button
            type="button"
            className="rounded-md p-1 hover:bg-amber-100"
            aria-label="Dismiss message"
            onClick={onClearNotice}
          >
            <Icon className="h-4 w-4" name="x" />
          </button>
        </div>
      )}
      {error && (
        <div
          className="mb-4 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-800"
          role="alert"
        >
          <Icon className="h-5 w-5 shrink-0" name="warning" />
          <div className="min-w-0 text-sm">
            <b className="font-semibold">Task data needs attention</b>
            <p className="mt-0.5 text-xs">{error}</p>
          </div>
          <button
            type="button"
            className="ml-auto shrink-0 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold hover:bg-red-100"
            onClick={onReload}
          >
            Reload saved tasks
          </button>
        </div>
      )}
      {isLoading ? (
        <div
          className="surface-card flex min-h-48 items-center justify-center gap-3 p-6 text-sm text-muted"
          role="status"
        >
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-olive-100 border-t-olive-500" />
          Loading your tasks...
        </div>
      ) : tasks.length === 0 ? (
        <div className="surface-card flex min-h-64 flex-col items-center justify-center px-5 py-12 text-center">
          <div className="icon-center mb-4 h-12 w-12 rounded-2xl bg-olive-50 text-olive-600">
            <Icon className="h-6 w-6" name="sun" />
          </div>
          <h3 className="text-base font-semibold text-ink">
            {hasActiveSearch ? "No matching tasks" : "No tasks here yet"}
          </h3>
          <p className="mt-1 text-sm text-muted">
            {hasActiveSearch
              ? "Try changing the search or status filter."
              : "Clear space for what matters next."}
          </p>
          {!hasActiveSearch && canCreate && (
            <Button
              type="button"
              variant="primary"
              className="mt-5 min-h-10 rounded-xl px-4"
              icon={<Icon className="h-4 w-4" name="arrow" />}
              onClick={onAddTask}
            >
              Create your first task
            </Button>
          )}
        </div>
      ) : view === "board" ? (
        <TaskBoard
          tasks={tasks}
          canComplete={canComplete && actionsEnabled}
          canEdit={canEdit && actionsEnabled}
          canDelete={canDelete && actionsEnabled}
          onComplete={onComplete}
          onEdit={onEdit}
          onDelete={onDelete}
          onOpen={onOpen}
          onMove={onMove}
        />
      ) : (
        <TaskList
          tasks={tasks}
          canComplete={canComplete && actionsEnabled}
          canEdit={canEdit && actionsEnabled}
          canDelete={canDelete && actionsEnabled}
          onComplete={onComplete}
          onEdit={onEdit}
          onDelete={onDelete}
          onOpen={onOpen}
        />
      )}
    </>
  );
}
