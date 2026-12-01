import { TaskCard, type TaskCardTask } from "./TaskCard";

type TaskListProps = { tasks: TaskCardTask[]; canComplete: boolean; canEdit: boolean; canDelete: boolean; onComplete: (task: TaskCardTask) => void; onEdit: (task: TaskCardTask) => void; onDelete: (task: TaskCardTask) => void };
export function TaskList({ tasks, ...permissions }: TaskListProps) {
  return <div className="task-list">{tasks.map((task) => <TaskCard key={task.id} task={task} {...permissions} />)}</div>;
}
