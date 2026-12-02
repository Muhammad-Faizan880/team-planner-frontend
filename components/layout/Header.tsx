import { Icon } from "../Icon";
export function Header({
  workspace,
  onWorkspaceChange,
  onSearch,
}: {
  workspace: "personal" | "team";
  onWorkspaceChange: (workspace: "personal" | "team") => void;
  onSearch: () => void;
}) {
  return (
    <header className="sticky top-0 z-30 flex min-h-[68px] flex-wrap items-center justify-between gap-3 border-b border-line bg-white/95 px-4 py-3 backdrop-blur sm:px-6 lg:h-[74px] lg:flex-nowrap lg:px-10 xl:px-12">
      <div className="flex items-center gap-2 font-bold lg:hidden">
        Panthoris
        <span className="text-olive-500">.</span>
      </div>
      <div className="order-3 flex w-full gap-1 rounded-xl bg-olive-50 p-1 lg:hidden">
        <button
          className={`flex-1 rounded-lg py-2 text-xs transition-all duration-200 ease-out active:scale-[0.99] motion-reduce:transform-none motion-reduce:transition-none ${workspace === "personal" ? "bg-white font-semibold text-olive-700 shadow-sm" : "text-muted hover:bg-white/70 hover:text-olive-700"}`}
          onClick={() => onWorkspaceChange("personal")}
        >
          Personal
        </button>
        <button
          className={`flex-1 rounded-lg py-2 text-xs transition-all duration-200 ease-out active:scale-[0.99] motion-reduce:transform-none motion-reduce:transition-none ${workspace === "team" ? "bg-white font-semibold text-olive-700 shadow-sm" : "text-muted hover:bg-white/70 hover:text-olive-700"}`}
          onClick={() => onWorkspaceChange("team")}
        >
          Team
        </button>
      </div>
      <span className="hidden text-xs text-muted lg:block">
        Workspace <b className="mx-2">/</b>{" "}
        {workspace === "team" ? "Product team" : "Personal"}
      </span>
      <div className="ml-auto flex items-center gap-1 sm:gap-2">
        <button
          type="button"
          className="icon-center h-9 w-9 rounded-lg text-muted transition-[background-color,color,transform] duration-200 ease-out hover:scale-105 hover:bg-olive-50 hover:text-olive-700 active:scale-95 motion-reduce:transform-none motion-reduce:transition-none"
          aria-label="Search"
          onClick={onSearch}
        >
          <Icon className="h-5 w-5" name="magnifying" />
        </button>
        <span className="icon-center h-9 w-9 text-muted" aria-hidden="true">
          <Icon className="h-5 w-5" name="bell" />
        </span>
        <span className="icon-center ml-1 h-8 w-8 rounded-full bg-[#d9b89b] text-[10px] font-bold text-[#6b4931]">
          AM
        </span>
      </div>
    </header>
  );
}
