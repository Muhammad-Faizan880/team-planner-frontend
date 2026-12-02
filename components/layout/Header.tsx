import { Icon } from "../Icon";
export function Header({
  workspace,
  onWorkspaceChange,
}: {
  workspace: "personal" | "team";
  onWorkspaceChange: (workspace: "personal" | "team") => void;
}) {
  return (
    <header className="sticky top-0 z-30 flex min-h-[68px] flex-wrap items-center justify-between gap-3 border-b border-line bg-white/95 px-4 py-3 backdrop-blur sm:px-6 md:h-[74px] md:flex-nowrap md:px-10 lg:px-12">
      <div className="flex items-center gap-2 font-bold md:hidden">
        <span className="icon-center h-8 w-8 rounded-lg bg-olive-500 text-white">
          <Icon className="h-4 w-4" name="sparkles" />
        </span>
        Panthoris
        <span className="text-olive-500">.</span>
      </div>
      <div className="order-3 flex w-full gap-1 rounded-xl bg-olive-50 p-1 md:hidden">
        <button
          className={`flex-1 rounded-lg py-2 text-xs transition-colors ${workspace === "personal" ? "bg-white font-semibold text-olive-700 shadow-sm" : "text-muted"}`}
          onClick={() => onWorkspaceChange("personal")}
        >
          Personal
        </button>
        <button
          className={`flex-1 rounded-lg py-2 text-xs transition-colors ${workspace === "team" ? "bg-white font-semibold text-olive-700 shadow-sm" : "text-muted"}`}
          onClick={() => onWorkspaceChange("team")}
        >
          Team
        </button>
      </div>
      <span className="hidden text-xs text-muted md:block">
        Workspace <b className="mx-2">/</b>{" "}
        {workspace === "team" ? "Product team" : "Personal"}
      </span>
      <div className="ml-auto flex items-center gap-1 sm:gap-2">
        <button
          className="icon-center h-9 w-9 rounded-lg text-muted transition-colors hover:bg-olive-50 hover:text-ink"
          aria-label="Search"
        >
          <Icon className="h-5 w-5" name="magnifying" />
        </button>
        <button
          className="icon-center h-9 w-9 rounded-lg text-muted transition-colors hover:bg-olive-50 hover:text-ink"
          aria-label="Notifications"
        >
          <Icon className="h-5 w-5" name="bell" />
        </button>
        <span className="icon-center ml-1 h-8 w-8 rounded-full bg-[#d9b89b] text-[10px] font-bold text-[#6b4931]">
          AM
        </span>
      </div>
    </header>
  );
}
