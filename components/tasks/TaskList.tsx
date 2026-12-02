import { TaskCard, type TaskCardTask } from "./TaskCard";

type TaskListProps = {
  tasks: TaskCardTask[];
  canComplete: boolean;
  canEdit: boolean;
  canDelete: boolean;
  isSaving: boolean;
  onComplete: (task: TaskCardTask) => void;
  onEdit: (task: TaskCardTask) => void;
  onDelete: (task: TaskCardTask) => void;
  onOpen?: (task: TaskCardTask) => void;
  draggable?: boolean;
  onDragStart?: (task: TaskCardTask) => void;
};
export function TaskList({ tasks, ...permissions }: TaskListProps) {
  return (
    <div className="grid min-w-0 gap-2">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} {...permissions} />
      ))}
    </div>
  );
}
