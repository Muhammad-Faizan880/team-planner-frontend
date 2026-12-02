import { Icon } from "../Icon";
import { Badge } from "../ui/Badge";
export type TaskCardTask = {
  id: string;
  title: string;
  dueDate: string;
  status: "To do" | "Doing" | "Done";
};
type TaskCardProps = {
  task: TaskCardTask;
  canComplete: boolean;
  canEdit: boolean;
  canDelete: boolean;
  onComplete: (task: TaskCardTask) => void;
  onEdit: (task: TaskCardTask) => void;
  onDelete: (task: TaskCardTask) => void;
  onOpen?: (task: TaskCardTask) => void;
  draggable?: boolean;
  onDragStart?: (task: TaskCardTask) => void;
};
export function TaskCard({
  task,
  canComplete,
  canEdit,
  canDelete,
  onComplete,
  onEdit,
  onDelete,
  onOpen,
  draggable,
  onDragStart,
}: TaskCardProps) {
  const tone =
    task.status === "Done"
      ? "success"
      : task.status === "Doing"
        ? "warning"
        : "neutral";
  return (
    <article
      className="flex min-h-[88px] cursor-pointer items-start gap-3 rounded-xl border border-line bg-white p-3 shadow-sm transition hover:border-olive-500 hover:shadow-md sm:p-4"
      draggable={draggable}
      onDragStart={(event) => {
        event.dataTransfer.setData("task-id", task.id);
        onDragStart?.(task);
      }}
      onClick={() => onOpen?.(task)}
      role={onOpen ? "button" : undefined}
      tabIndex={onOpen ? 0 : undefined}
      onKeyDown={(event) => {
        if (onOpen && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          onOpen(task);
        }
      }}
    >
      <button
        className={`icon-center mt-0.5 h-5 w-5 shrink-0 rounded-md border transition-colors ${task.status === "Done" ? "border-olive-500 bg-olive-500 text-white" : "border-line bg-white hover:border-olive-500"}`}
        disabled={!canComplete}
        onClick={(event) => {
          event.stopPropagation();
          onComplete(task);
        }}
        aria-label={`Mark ${task.title} complete`}
      >
        {task.status === "Done" && <Icon name="check" />}
      </button>
      <div className="min-w-0 flex-1">
        <h3 className={`break-words text-sm font-semibold leading-5 ${task.status === "Done" ? "text-muted line-through" : "text-ink"}`}>
          {task.title}
        </h3>
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
          <span className="inline-flex items-center gap-1">
            <Icon className="h-3.5 w-3.5" name="clock" /> Due {task.dueDate}
          </span>
          <Badge tone={tone}>{task.status}</Badge>
        </div>
      </div>
      <div className="ml-auto flex shrink-0 items-center gap-1 self-start">
        {canEdit && (
          <button
            className="rounded-md px-2 py-1 text-xs font-medium text-muted transition hover:bg-olive-50 hover:text-olive-700"
            onClick={(event) => {
              event.stopPropagation();
              onEdit(task);
            }}
          >
            Edit
          </button>
        )}
        {canDelete && (
          <button
            className="rounded-md px-2 py-1 text-xs font-medium text-red-700 transition hover:bg-red-50"
            onClick={(event) => {
              event.stopPropagation();
              onDelete(task);
            }}
          >
            Delete
          </button>
        )}
      </div>
    </article>
  );
}
