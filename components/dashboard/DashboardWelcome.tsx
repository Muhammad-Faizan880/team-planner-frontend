import { useEffect, useRef, useState } from "react";
import { Icon } from "../Icon";
import { Button } from "../ui/Button";
import type { Workspace, WorkspaceRole } from "./types";

type Props = {
  workspace: Workspace;
  role: WorkspaceRole;
  canCreate: boolean;
  isSaving: boolean;
  onRoleChange: (role: WorkspaceRole) => void;
  onAddTask: () => void;
};

const workspaceRoles: WorkspaceRole[] = ["Owner", "Member", "Guest"];

function WorkspaceRoleSelector({
  role,
  isSaving,
  onRoleChange,
}: Pick<Props, "role" | "isSaving" | "onRoleChange">) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnOutsideClick = (event: PointerEvent) => {
      const container = containerRef.current;
      if (
        container &&
        event.target instanceof Node &&
        !container.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  const selectRole = (nextRole: WorkspaceRole) => {
    onRoleChange(nextRole);
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-36 shrink-0 rounded-xl border bg-white shadow-sm transition-[border-color,box-shadow] duration-200 ease-out ${isOpen ? "border-olive-500 ring-2 ring-olive-100" : "border-line hover:border-olive-100 hover:shadow-md"}`}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-label={`Your role: ${role}`}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        disabled={isSaving}
        onClick={() => setIsOpen((open) => !open)}
        className="flex min-h-12 w-full items-center gap-2 rounded-xl px-2.5 text-left outline-none disabled:cursor-not-allowed disabled:opacity-60 focus-visible:ring-2 focus-visible:ring-olive-500"
      >
        <span className="icon-center h-8 w-8 rounded-lg bg-olive-50 text-olive-700">
          <Icon className="h-4 w-4" name="user" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[9px] font-bold tracking-wider text-muted">
            YOUR ROLE
          </span>
          <span className="block truncate text-xs font-semibold text-ink">
            {role}
          </span>
        </span>
        <Icon
          className={`h-4 w-4 shrink-0 text-muted transition-transform ${isOpen ? "rotate-180" : ""}`}
          name="chevronDown"
        />
      </button>
      {isOpen && (
        <div
          role="menu"
          aria-label="Select team role"
          className="absolute left-0 top-full z-30 mt-2 w-full origin-top animate-soft-enter rounded-xl border border-olive-100 bg-white p-1.5 shadow-lg motion-reduce:animate-none"
        >
          {workspaceRoles.map((option) => (
            <button
              key={option}
              type="button"
              role="menuitemradio"
              aria-checked={role === option}
              onClick={() => selectRole(option)}
              className={`flex min-h-9 w-full items-center justify-between rounded-lg px-2.5 text-left text-xs transition-[background-color,color,transform] duration-150 ease-out hover:translate-x-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive-500 motion-reduce:transform-none motion-reduce:transition-none ${
                role === option
                  ? "bg-olive-50 font-semibold text-olive-700"
                  : "text-muted hover:bg-olive-100 hover:text-olive-700"
              }`}
            >
              {option}
              {role === option && (
                <Icon className="h-4 w-4 text-olive-600" name="check" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function DashboardWelcome({
  workspace,
  role,
  canCreate,
  isSaving,
  onRoleChange,
  onAddTask,
}: Props) {
  return (
    <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
      <div className="surface-card flex min-w-0 animate-fade-in flex-col gap-2 p-5 motion-reduce:animate-none sm:flex-row sm:items-center sm:gap-4">
        <div className="flex shrink-0 items-center gap-2 text-[10px] font-bold tracking-widest text-muted sm:border-r sm:border-line sm:pr-4">
          <span
            className={`h-2 w-2 rounded-full ${workspace === "team" ? "bg-olive-500" : "bg-violet-400"}`}
          />
          {workspace === "team" ? "PRODUCT TEAM" : "PERSONAL SPACE"}
        </div>
        <div className="min-w-0">
          <h1 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
            {workspace === "team" ? "Good morning, Alex" : "Your personal tasks"}
          </h1>
          <p className="mt-1 text-sm text-muted">
            {workspace === "team"
              ? "Here's what's happening with your team today."
              : "Keep your day focused and moving forward."}
          </p>
        </div>
      </div>
      <div className="flex w-full items-center gap-2 sm:w-auto">
        {workspace === "team" && (
          <WorkspaceRoleSelector
            role={role}
            isSaving={isSaving}
            onRoleChange={onRoleChange}
          />
        )}
        <Button
          disabled={!canCreate}
          onClick={onAddTask}
          icon={<Icon className="h-4 w-4" name="arrow" />}
          className="ml-auto min-h-11 rounded-xl px-4 sm:ml-0"
        >
          Add task
        </Button>
      </div>
    </div>
  );
}
