import { Icon } from "../Icon";
import { Button } from "../ui/Button";
import type { Workspace, WorkspaceRole } from "./types";
import { WorkspaceRoleSelector } from "./WorkspaceRoleSelector";

type Props = {
  workspace: Workspace;
  role: WorkspaceRole;
  canCreate: boolean;
  isSaving: boolean;
  onRoleChange: (role: WorkspaceRole) => void;
  onAddTask: () => void;
};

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
