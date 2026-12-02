import { Icon } from "../Icon";
import type { TaskStatus, TaskView } from "./types";

type TaskFilter = TaskStatus | "All";

type Props = {
  total: number;
  view: TaskView;
  filter: TaskFilter;
  query: string;
  onViewChange: (view: TaskView) => void;
  onFilterChange: (filter: TaskFilter) => void;
  onQueryChange: (query: string) => void;
};

export function TaskToolbar({
  total,
  view,
  filter,
  query,
  onViewChange,
  onFilterChange,
  onQueryChange,
}: Props) {
  return (
    <div className="mb-5 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
      <div>
        <h2 className="flex items-center gap-2 text-lg font-bold text-ink">
          Tasks
          <span className="rounded-full bg-olive-100 px-2.5 py-0.5 text-xs font-semibold text-olive-700">
            {total}
          </span>
        </h2>
        <div
          className="mt-4 inline-flex rounded-xl bg-olive-50 p-1"
          role="group"
          aria-label="Task view"
        >
          <button
            type="button"
            aria-pressed={view === "board"}
            className={`rounded-lg px-3 py-1.5 text-xs transition-colors ${view === "board" ? "bg-white font-semibold text-olive-700 shadow-sm" : "text-muted hover:text-ink"}`}
            onClick={() => onViewChange("board")}
          >
            Board
          </button>
          <button
            type="button"
            aria-pressed={view === "list"}
            className={`rounded-lg px-3 py-1.5 text-xs transition-colors ${view === "list" ? "bg-white font-semibold text-olive-700 shadow-sm" : "text-muted hover:text-ink"}`}
            onClick={() => onViewChange("list")}
          >
            List
          </button>
        </div>
        <div
          className="mt-2 flex flex-wrap gap-1"
          role="group"
          aria-label="Filter tasks by status"
        >
          {(["All", "To do", "Doing", "Done"] as const).map((status) => (
            <button
              key={status}
              type="button"
              aria-pressed={filter === status}
              className={`rounded-lg px-3 py-2 text-xs transition-colors ${filter === status ? "bg-olive-100 font-semibold text-olive-700" : "text-muted hover:bg-olive-50 hover:text-ink"}`}
              onClick={() => onFilterChange(status)}
            >
              {status}
            </button>
          ))}
        </div>
      </div>
      <label className="flex min-h-11 w-full items-center gap-2 rounded-xl border border-line bg-white px-3 text-muted shadow-sm transition focus-within:border-olive-500 focus-within:ring-2 focus-within:ring-olive-100 lg:max-w-xs">
        <span className="sr-only">Search tasks</span>
        <Icon className="h-4 w-4 shrink-0" name="magnifying" />
        <input
          className="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-muted/70"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Search tasks..."
        />
      </label>
    </div>
  );
}
