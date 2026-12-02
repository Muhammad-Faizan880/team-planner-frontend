import { Icon } from "../Icon";
import { Badge } from "../ui/Badge";
import type { Task } from "../dashboard/types";
export type TaskCardTask = Pick<Task, "id" | "title" | "dueDate" | "status">;
type TaskCardProps = {
  task: TaskCardTask;
  canComplete: boolean;
  canEdit: boolean;
  canDelete: boolean;
  isSaving: boolean;
  onComplete: (task: TaskCardTask) => void;
  onEdit: (task: TaskCardTask) => void;
  onDelete: (task: TaskCardTask) => void;
  onOpen?: (task: TaskCardTask) => void;
  draggable?: boolean;
};
export function TaskCard({
  task,
  canComplete,
  canEdit,
  canDelete,
  isSaving,
  onComplete,
  onEdit,
  onDelete,
  onOpen,
  draggable,
}: TaskCardProps) {
  const tone =
    task.status === "Done"
      ? "success"
      : task.status === "Doing"
        ? "warning"
        : "neutral";
  return (
    <article
      className={`flex min-h-[88px] min-w-0 animate-fade-in items-start gap-3 rounded-xl border border-line bg-white p-3 shadow-sm transition-[transform,border-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:border-olive-500 hover:shadow-md motion-reduce:animate-none motion-reduce:transform-none motion-reduce:transition-none sm:p-4 ${draggable && !isSaving ? "cursor-grab active:cursor-grabbing" : ""}`}
      draggable={draggable && !isSaving}
      onDragStart={(event) => {
        event.dataTransfer.setData("task-id", task.id);
      }}
    >
      <button
        type="button"
        className={`icon-center mt-0.5 h-5 w-5 shrink-0 rounded-md border transition-colors duration-200 ease-out disabled:cursor-not-allowed disabled:opacity-50 ${task.status === "Done" ? "border-olive-500 bg-olive-500 text-white" : "border-line bg-white hover:border-olive-500"}`}
        disabled={!canComplete || isSaving || task.status === "Done"}
        onClick={() => onComplete(task)}
        aria-label={
          task.status === "Done"
            ? `${task.title} is complete`
            : `Mark ${task.title} complete`
        }
      >
        {task.status === "Done" && <Icon name="check" />}
      </button>
      <button
        type="button"
        className="min-w-0 flex-1 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-500"
        onClick={() => onOpen?.(task)}
        disabled={!onOpen}
      >
        <h3 className={`break-words text-sm font-semibold leading-5 ${task.status === "Done" ? "text-muted line-through" : "text-ink"}`}>
          {task.title}
        </h3>
        <span className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
          <span className="inline-flex items-center gap-1">
            <Icon className="h-3.5 w-3.5" name="clock" /> Due {task.dueDate}
          </span>
          <Badge tone={tone}>{task.status}</Badge>
        </span>
      </button>
      <div className="ml-auto flex shrink-0 items-center gap-1 self-start">
        {canEdit && (
          <button
            type="button"
            className="cursor-pointer rounded-md px-2 py-1 text-xs font-medium text-muted transition-colors duration-150 ease-out hover:bg-olive-50 hover:text-olive-700 disabled:cursor-not-allowed disabled:opacity-50"
            disabled={isSaving}
            onClick={() => onEdit(task)}
          >
            Edit
          </button>
        )}
        {canDelete && (
          <button
            type="button"
            className="cursor-pointer rounded-md px-2 py-1 text-xs font-medium text-red-700 transition-colors duration-150 ease-out hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
            disabled={isSaving}
            onClick={() => onDelete(task)}
          >
            Delete
          </button>
        )}
      </div>
    </article>
  );
}
