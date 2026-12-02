import type { FormEvent } from "react";
import { Icon } from "../Icon";
import { Badge } from "../ui/Badge";

export type ModalTask = {
  id: string;
  title: string;
  dueDate: string;
  status: "To do" | "Doing" | "Done";
};
export function TaskFormModal({
  task,
  today,
  onClose,
  onSubmit,
}: {
  task: "add" | ModalTask;
  today: string;
  onClose: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}) {
  const editing = task !== "add";
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-ink/40 p-4" onMouseDown={onClose}>
      <form
        className="relative w-full max-w-md rounded-2xl bg-white p-7 shadow-2xl"
        onSubmit={onSubmit}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button type="button" className="absolute right-4 top-3 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-muted hover:bg-olive-50" onClick={onClose}>
          <Icon name="x" />
        </button>
        <div className="text-[10px] font-bold tracking-widest text-muted">{editing ? "EDIT TASK" : "NEW TASK"}</div>
        <h2 className="mt-2 text-xl font-bold text-ink">{editing ? "Update task" : "Create a task"}</h2>
        <p className="mb-5 text-xs text-muted">Keep it clear and actionable.</p>
        <label className="mb-4 block text-xs font-semibold text-muted">
          Task title
          <input
            className="mt-2 block w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-olive-500"
            name="title"
            defaultValue={editing ? task.title : ""}
            autoFocus
            placeholder="e.g. Prepare weekly report"
          />
        </label>
        <label className="mb-4 block text-xs font-semibold text-muted">
          Due date
          <input
            className="mt-2 block w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-olive-500"
            type="date"
            name="dueDate"
            defaultValue={editing ? task.dueDate : ""}
            min={today}
          />
        </label>
        <div className="mt-6 flex justify-end gap-2">
          <button type="button" className="rounded-lg border border-line bg-white px-3 py-2.5 text-xs font-semibold text-muted hover:bg-olive-50" onClick={onClose}>
            Cancel
          </button>
          <button className="rounded-lg bg-olive-500 px-4 py-2.5 text-xs font-bold text-white shadow hover:bg-olive-600">Save task</button>
        </div>
      </form>
    </div>
  );
}
export function TaskDetailsModal({
  task,
  canEdit,
  canDelete,
  canComplete,
  onClose,
  onEdit,
  onDelete,
  onComplete,
}: {
  task: ModalTask;
  canEdit: boolean;
  canDelete: boolean;
  canComplete: boolean;
  onClose: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onComplete: () => void;
}) {
  const tone =
    task.status === "Done"
      ? "success"
      : task.status === "Doing"
        ? "warning"
        : "neutral";
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-ink/40 p-4" onMouseDown={onClose}>
      <section
        className="relative w-full max-w-md rounded-2xl bg-white p-7 shadow-2xl"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button
          className="absolute right-4 top-3 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-muted hover:bg-olive-50"
          onClick={onClose}
          aria-label="Close task details"
        >
          <Icon name="x" />
        </button>
        <div className="text-[10px] font-bold tracking-widest text-muted">TASK DETAILS</div>
        <h2 className="mt-2 text-xl font-bold text-ink">{task.title}</h2>
        <div className="flex items-center justify-between border-b border-line py-3 text-xs text-muted">
          <span>Status</span>
          <Badge tone={tone}>{task.status}</Badge>
        </div>
        <div className="flex items-center justify-between border-b border-line py-3 text-xs text-muted">
          <span>Due date</span>
          <strong>{task.dueDate}</strong>
        </div>
        <div className="mt-6 flex justify-end gap-2">
          {canEdit && (
            <button className="rounded-lg border border-line bg-white px-3 py-2.5 text-xs font-semibold text-muted hover:bg-olive-50" onClick={onEdit}>
              Edit task
            </button>
          )}
          {canDelete && (
            <button className="rounded-lg border border-line bg-white px-3 py-2.5 text-xs font-semibold text-rose-700 hover:bg-rose-50" onClick={onDelete}>
              Delete
            </button>
          )}
          <button
            className="rounded-lg bg-olive-500 px-4 py-2.5 text-xs font-bold text-white shadow hover:bg-olive-600 disabled:cursor-not-allowed disabled:opacity-50"
            disabled={!canComplete || task.status === "Done"}
            onClick={onComplete}
          >
            {task.status === "Done" ? "Completed" : "Mark complete"}
          </button>
        </div>
      </section>
    </div>
  );
}
