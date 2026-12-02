type Props = {
  visibleCount: number;
  totalCount: number;
  isSaving: boolean;
};

export function DashboardFooter({
  visibleCount,
  totalCount,
  isSaving,
}: Props) {
  return (
    <footer className="mt-7 flex flex-col gap-2 border-t border-line pt-4 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
      <span>
        Showing {visibleCount} of {totalCount} tasks
      </span>
      <span className="inline-flex items-center gap-2" role="status">
        <i
          className={`h-1.5 w-1.5 rounded-full ${isSaving ? "animate-pulse bg-amber-500" : "bg-olive-500"}`}
        />
        {isSaving ? "Saving changes..." : "Saved locally"}
      </span>
    </footer>
  );
}
