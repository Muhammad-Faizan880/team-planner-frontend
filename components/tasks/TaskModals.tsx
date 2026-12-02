import type { FormEvent } from "react";
import { Icon } from "../Icon";
import { Badge } from "../ui/Badge";
import type { Task } from "../dashboard/types";
export type ModalTask = Pick<Task, "id" | "title" | "dueDate" | "status">;

function RequestError({
  error,
  isSaving,
  onRetry,
}: {
  error: string | null;
  isSaving: boolean;
  onRetry: () => void;
}) {
  if (!error) return null;

  return (
    <div
      className="mb-4 flex flex-col gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800 sm:flex-row sm:items-center sm:justify-between"
      role="alert"
    >
      <span className="min-w-0">{error}</span>
      <button
        type="button"
        className="shrink-0 self-start rounded-lg border border-red-200 bg-white px-3 py-1.5 font-semibold hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60 sm:self-auto"
        disabled={isSaving}
        onClick={onRetry}
      >
        {isSaving ? "Retrying..." : "Retry"}
      </button>
    </div>
  );
}

export function TaskFormModal({
  task,
  isSaving,
  error,
  onClose,
  onSubmit,
  onRetry,
}: {
  task: "add" | ModalTask;
  isSaving: boolean;
  error: string | null;
  onClose: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onRetry: () => void;
}) {
  const editing = task !== "add";
  return (
    <div className="fixed inset-0 z-50 grid animate-fade-in place-items-center bg-ink/40 p-4 motion-reduce:animate-none" onMouseDown={onClose}>
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-form-title"
        className="relative max-h-[calc(100dvh-2rem)] w-full max-w-md animate-soft-enter overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl motion-reduce:animate-none sm:p-7"
        onSubmit={onSubmit}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button type="button" className="absolute right-4 top-3 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-muted transition-colors duration-150 hover:bg-olive-50 hover:text-olive-700" onClick={onClose}>
          <Icon name="x" />
        </button>
        <div className="text-[10px] font-bold tracking-widest text-muted">{editing ? "EDIT TASK" : "NEW TASK"}</div>
        <h2 id="task-form-title" className="mt-2 text-xl font-bold text-ink">{editing ? "Update task" : "Create a task"}</h2>
        <p className="mb-5 text-xs text-muted">Keep it clear and actionable.</p>
        <RequestError error={error} isSaving={isSaving} onRetry={onRetry} />
        <label className="mb-4 block text-xs font-semibold text-muted">
          Task title
          <input
            className="mt-2 block w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm text-ink outline-none transition-colors duration-150 focus:border-olive-500"
            name="title"
            defaultValue={editing ? task.title : ""}
            autoFocus
            placeholder="e.g. Prepare weekly report"
            required
            maxLength={120}
          />
        </label>
        <label className="mb-4 block text-xs font-semibold text-muted">
          Due date
          <input
            className="mt-2 block w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm text-ink outline-none transition-colors duration-150 focus:border-olive-500"
            type="date"
            name="dueDate"
            defaultValue={editing ? task.dueDate : ""}
            required
          />
        </label>
        <div className="mt-6 flex justify-end gap-2">
          <button type="button" className="rounded-lg border border-line bg-white px-3 py-2.5 text-xs font-semibold text-muted transition-colors duration-150 hover:bg-olive-50 hover:text-olive-700" onClick={onClose}>
            Cancel
          </button>
          <button
            disabled={isSaving}
            className="rounded-lg bg-olive-500 px-4 py-2.5 text-xs font-bold text-white shadow transition-[background-color,box-shadow,transform] duration-200 hover:-translate-y-px hover:bg-olive-600 hover:shadow-md active:translate-y-0 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transform-none motion-reduce:transition-none"
          >
            {isSaving ? "Saving..." : "Save task"}
          </button>
        </div>
      </form>
    </div>
  );
}
export function TaskDetailsModal({
  task,
  isSaving,
  error,
  canEdit,
  canDelete,
  canComplete,
  onClose,
  onEdit,
  onDelete,
  onComplete,
  onRetry,
}: {
  task: ModalTask;
  isSaving: boolean;
  error: string | null;
  canEdit: boolean;
  canDelete: boolean;
  canComplete: boolean;
  onClose: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onComplete: () => void;
  onRetry: () => void;
}) {
  const tone =
    task.status === "Done"
      ? "success"
      : task.status === "Doing"
        ? "warning"
        : "neutral";
  return (
    <div className="fixed inset-0 z-50 grid animate-fade-in place-items-center bg-ink/40 p-4 motion-reduce:animate-none" onMouseDown={onClose}>
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-details-title"
        className="relative max-h-[calc(100dvh-2rem)] w-full max-w-md animate-soft-enter overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl motion-reduce:animate-none sm:p-7"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="absolute right-4 top-3 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-muted transition-colors duration-150 hover:bg-olive-50 hover:text-olive-700"
          onClick={onClose}
          aria-label="Close task details"
        >
          <Icon name="x" />
        </button>
        <div className="text-[10px] font-bold tracking-widest text-muted">TASK DETAILS</div>
        <h2 id="task-details-title" className="mt-2 break-words pr-8 text-xl font-bold text-ink">{task.title}</h2>
        <div className="flex items-center justify-between border-b border-line py-3 text-xs text-muted">
          <span>Status</span>
          <Badge tone={tone}>{task.status}</Badge>
        </div>
        <div className="flex items-center justify-between border-b border-line py-3 text-xs text-muted">
          <span>Due date</span>
          <strong>{task.dueDate}</strong>
        </div>
        <RequestError error={error} isSaving={isSaving} onRetry={onRetry} />
        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:justify-end">
          {canEdit && (
            <button type="button" className="w-full rounded-lg border border-line bg-white px-3 py-2.5 text-xs font-semibold text-muted transition-colors duration-150 hover:bg-olive-50 hover:text-olive-700 sm:w-auto" disabled={isSaving} onClick={onEdit}>
              Edit task
            </button>
          )}
          {canDelete && (
            <button type="button" className="w-full rounded-lg border border-line bg-white px-3 py-2.5 text-xs font-semibold text-rose-700 transition-colors duration-150 hover:bg-rose-50 disabled:opacity-50 sm:w-auto" disabled={isSaving} onClick={onDelete}>
              Delete
            </button>
          )}
          <button
            type="button"
            className="w-full rounded-lg bg-olive-500 px-4 py-2.5 text-xs font-bold text-white shadow transition-[background-color,box-shadow,transform] duration-200 hover:-translate-y-px hover:bg-olive-600 hover:shadow-md active:translate-y-0 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transform-none motion-reduce:transition-none sm:w-auto"
            disabled={isSaving || !canComplete || task.status === "Done"}
            onClick={onComplete}
          >
            {task.status === "Done" ? "Completed" : "Mark complete"}
          </button>
        </div>
      </section>
    </div>
  );
}
