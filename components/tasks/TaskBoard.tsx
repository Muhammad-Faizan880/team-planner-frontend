import { TaskList } from "./TaskList";
import type { TaskCardTask } from "./TaskCard";
import type { TaskStatus } from "../dashboard/types";

type Props = {
  tasks: TaskCardTask[];
  canComplete: boolean;
  canEdit: boolean;
  canDelete: boolean;
  onComplete: (task: TaskCardTask) => void;
  onEdit: (task: TaskCardTask) => void;
  onDelete: (task: TaskCardTask) => void;
  onOpen: (task: TaskCardTask) => void;
  onMove: (task: TaskCardTask, status: TaskStatus) => void;
};

export function TaskBoard({ tasks, onMove, ...actions }: Props) {
  return (
    <div className="flex min-w-0 snap-x gap-4 overflow-x-auto pb-3 lg:grid lg:grid-cols-3 lg:overflow-visible">
      {(["To do", "Doing", "Done"] as TaskStatus[]).map((status) => {
        const column = tasks.filter((task) => task.status === status);
        return (
          <section
            className="min-h-[320px] w-[85vw] min-w-[260px] max-w-sm shrink-0 snap-start rounded-2xl border border-line bg-olive-50/70 p-3 sm:w-[min(42vw,360px)] lg:min-h-[420px] lg:w-auto lg:min-w-0 lg:max-w-none lg:rounded-2xl lg:p-4"
            key={status}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              const id = event.dataTransfer.getData("task-id");
              const task = tasks.find((item) => item.id === id);
              if (task) onMove(task, status);
            }}
          >
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-ink">{status}</h3>
              <span className="icon-center h-7 min-w-7 rounded-lg border border-line bg-white px-2 text-xs font-medium text-muted">{column.length}</span>
            </div>
            <div className="grid min-w-0 gap-2">
              <TaskList
                tasks={column}
                {...actions}
                draggable={actions.canEdit}
              />
            </div>
          </section>
        );
      })}
    </div>
  );
}
