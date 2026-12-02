import type { Ref } from "react";
import { Icon } from "../Icon";
import type { TaskView } from "./types";

type Props = {
  total: number;
  view: TaskView;
  query: string;
  searchInputRef: Ref<HTMLInputElement>;
  onViewChange: (view: TaskView) => void;
  onQueryChange: (query: string) => void;
};

export function TaskToolbar({
  total,
  view,
  query,
  searchInputRef,
  onViewChange,
  onQueryChange,
}: Props) {
  return (
    <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <h2 className="flex items-center gap-2 text-lg font-bold text-ink">
        Tasks
        <span className="rounded-full bg-olive-100 px-2.5 py-0.5 text-xs font-semibold text-olive-700">
          {total}
        </span>
      </h2>
      <div className="flex min-w-0 items-center gap-2 max-[360px]:flex-wrap">
        
        <label className="flex min-h-11 min-w-0 flex-1 items-center gap-2 rounded-xl border border-line bg-white px-3 text-muted shadow-sm transition-[border-color,box-shadow] duration-200 ease-out hover:border-olive-100 focus-within:border-olive-500 focus-within:ring-2 focus-within:ring-olive-100 motion-reduce:transition-none sm:w-64 sm:flex-none lg:w-72 max-[360px]:w-full max-[360px]:flex-none">
          <span className="sr-only">Search tasks</span>
          <Icon className="h-4 w-4 shrink-0" name="magnifying" />
          <input
            ref={searchInputRef}
            className="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-muted/70"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Search tasks..."
          />
        </label>
        <div
          className="inline-flex shrink-0 rounded-xl bg-olive-50 p-1"
          role="group"
          aria-label="Task view"
        >
          <button
            type="button"
            aria-pressed={view === "board"}
            className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs transition-all duration-200 ease-out active:scale-[0.97] motion-reduce:transform-none motion-reduce:transition-none ${view === "board" ? "bg-white font-semibold text-olive-700 shadow-sm" : "text-muted hover:bg-white/70 hover:text-olive-700"}`}
            onClick={() => onViewChange("board")}
          >
            Board
          </button>
          <button
            type="button"
            aria-pressed={view === "list"}
            className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs transition-all duration-200 ease-out active:scale-[0.97] motion-reduce:transform-none motion-reduce:transition-none ${view === "list" ? "bg-white font-semibold text-olive-700 shadow-sm" : "text-muted hover:bg-white/70 hover:text-olive-700"}`}
            onClick={() => onViewChange("list")}
          >
            List
          </button>
        </div>
      </div>
    </div>
  );
}
