import { Icon } from "../Icon";

type SidebarProps = {
  workspace: "personal" | "team";
  personalCount: number;
  teamCount: number;
  onWorkspaceChange: (workspace: "personal" | "team") => void;
};
export function Sidebar({
  workspace,
  personalCount,
  teamCount,
  onWorkspaceChange,
}: SidebarProps) {
  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 self-start flex-col border-r border-line bg-surface p-5 lg:flex">
      <div className="mb-12 ml-3 flex items-center gap-2 text-lg font-bold">
        Panthoris<span className="text-olive-500">.</span>
      </div>
      <div className="mb-3 px-3 text-[10px] font-bold tracking-widest text-muted">WORKSPACES</div>
      <button
        className={`flex w-full items-center justify-start gap-3 rounded-xl px-3 py-3 text-left text-sm transition-[background-color,color,transform] duration-200 ease-out motion-reduce:transform-none motion-reduce:transition-none ${workspace === "personal" ? "bg-olive-50 font-semibold text-olive-700" : "text-muted hover:translate-x-0.5 hover:bg-olive-50/70 hover:text-olive-700"}`}
        onClick={() => onWorkspaceChange("personal")}
      >
        <Icon className="h-5 w-5" name="user" />
        <span>Personal</span>
        <small className="ml-auto rounded-full bg-white px-2 py-0.5 text-[10px] text-muted">{personalCount}</small>
      </button>
      <button
        className={`flex w-full items-center justify-start gap-3 rounded-xl px-3 py-3 text-left text-sm transition-[background-color,color,transform] duration-200 ease-out motion-reduce:transform-none motion-reduce:transition-none ${workspace === "team" ? "bg-olive-50 font-semibold text-olive-700" : "text-muted hover:translate-x-0.5 hover:bg-olive-50/70 hover:text-olive-700"}`}
        onClick={() => onWorkspaceChange("team")}
      >
        <Icon className="h-5 w-5" name="team" />
        <span>Team</span>
        <small className="ml-auto rounded-full bg-white px-2 py-0.5 text-[10px] text-muted">{teamCount}</small>
      </button>
      <div className="mt-auto border-t border-line pt-5">
        <div className="mb-2 px-3 text-[10px] font-bold tracking-widest text-muted">YOUR ACCOUNT</div>
        <div className="flex items-center gap-3 rounded-xl p-3">
          <span className="icon-center h-10 w-10 shrink-0 rounded-full bg-[#d9b89b] text-xs font-bold text-[#6b4931]">AM</span>
          <span className="min-w-0">
            <b className="block truncate text-sm">Alex Morgan</b>
            <small className="mt-0.5 block truncate text-xs text-muted">Product designer</small>
          </span>
          <span className="ml-auto shrink-0 text-muted">
            <Icon name="ellipsis" />
          </span>
        </div>
      </div>
    </aside>
  );
}
