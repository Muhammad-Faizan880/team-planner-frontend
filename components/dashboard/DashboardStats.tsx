import { Icon } from "../Icon";

type Props = {
  total: number;
  open: number;
  done: number;
};

export function DashboardStats({ total, open, done }: Props) {
  const completion = total ? Math.round((done / total) * 100) : 0;

  return (
    <div className="mb-9 grid grid-cols-2 gap-3 xl:grid-cols-4">
      <div className="surface-card flex min-w-0 items-center gap-3 p-4 sm:gap-4 sm:p-5">
        <span className="icon-center h-10 w-10 shrink-0 rounded-xl bg-olive-50 text-olive-500">
          <Icon name="check" />
        </span>
        <span className="min-w-0">
          <b className="block text-xl font-bold text-ink sm:text-2xl">{total}</b>
          <small className="block truncate text-xs text-muted">Total tasks</small>
        </span>
      </div>
      <div className="surface-card flex min-w-0 items-center gap-3 p-4 sm:gap-4 sm:p-5">
        <span className="icon-center h-10 w-10 shrink-0 rounded-xl bg-slate-100 text-slate-500">
          <Icon name="clock" />
        </span>
        <span className="min-w-0">
          <b className="block text-xl font-bold text-ink sm:text-2xl">{open}</b>
          <small className="block truncate text-xs text-muted">Open tasks</small>
        </span>
      </div>
      <div className="surface-card flex min-w-0 items-center gap-3 p-4 sm:gap-4 sm:p-5">
        <span className="icon-center h-10 w-10 shrink-0 rounded-xl bg-olive-100 text-olive-600">
          <Icon name="arrow" />
        </span>
        <span className="min-w-0">
          <b className="block text-xl font-bold text-ink sm:text-2xl">{done}</b>
          <small className="block truncate text-xs text-muted">Completed</small>
        </span>
      </div>
      <div className="surface-card col-span-2 p-4 sm:p-5 xl:col-span-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-muted">Weekly progress</span>
          <b className="text-sm font-bold text-ink">{completion}%</b>
        </div>
        <div
          className="mt-3 h-2 overflow-hidden rounded-full bg-olive-50"
          role="progressbar"
          aria-label="Weekly task completion"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={completion}
        >
          <div
            className="h-full rounded-full bg-olive-500 transition-[width] duration-500"
            style={{ width: `${completion}%` }}
          />
        </div>
      </div>
    </div>
  );
}
