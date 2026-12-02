"use client";

import { useRef } from "react";
import { Header } from "../layout/Header";
import { Sidebar } from "../layout/Sidebar";
import { TaskDetailsModal, TaskFormModal } from "../tasks/TaskModals";
import type { TaskCardTask } from "../tasks/TaskCard";
import { DashboardFooter } from "./DashboardFooter";
import { DashboardStats } from "./DashboardStats";
import { DashboardWelcome } from "./DashboardWelcome";
import { TaskResults } from "./TaskResults";
import { TaskToolbar } from "./TaskToolbar";
import { usePlannerDashboard } from "./usePlannerDashboard";

export default function DashboardView() {
  const dashboard = usePlannerDashboard();
  const searchInputRef = useRef<HTMLInputElement>(null);

  const openTask = (task: TaskCardTask) => {
    const selected = dashboard.currentTasks.find((item) => item.id === task.id);
    if (selected) dashboard.setSelectedTask(selected);
  };

  const editTask = (task: TaskCardTask) => {
    const selected = dashboard.currentTasks.find((item) => item.id === task.id);
    if (selected) dashboard.setDialog(selected);
  };

  const finishTaskAction = async (action: "complete" | "delete") => {
    if (!dashboard.selectedTask) return;
    await dashboard.updateTask(
      dashboard.selectedTask.id,
      action,
    );
  };

  return (
    <main className="flex min-h-screen bg-offwhite text-ink">
      <Sidebar
        workspace={dashboard.workspace}
        personalCount={dashboard.tasks.personal.length}
        teamCount={dashboard.tasks.team.length}
        onWorkspaceChange={dashboard.switchWorkspace}
      />
      <section className="min-w-0 flex-1">
        <Header
          workspace={dashboard.workspace}
          onWorkspaceChange={dashboard.switchWorkspace}
          onSearch={() => searchInputRef.current?.focus()}
        />
        <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-10">
          <DashboardWelcome
            workspace={dashboard.workspace}
            role={dashboard.role}
            canCreate={dashboard.can("create") && !dashboard.isSaving}
            isSaving={dashboard.isSaving}
            onRoleChange={dashboard.setRole}
            onAddTask={() => dashboard.setDialog("add")}
          />
          <DashboardStats
            total={dashboard.stats.total}
            open={dashboard.stats.open}
            done={dashboard.stats.done}
          />
          <TaskToolbar
            total={dashboard.currentTasks.length}
            view={dashboard.view}
            query={dashboard.query}
            searchInputRef={searchInputRef}
            onViewChange={dashboard.setView}
            onQueryChange={dashboard.setQuery}
          />
          <TaskResults
            tasks={dashboard.visibleTasks}
            isLoading={dashboard.isLoading}
            isSaving={dashboard.isSaving}
            error={dashboard.error}
            notice={dashboard.notice}
            view={dashboard.view}
            hasActiveSearch={dashboard.query.trim().length > 0}
            canCreate={dashboard.can("create") && !dashboard.isSaving}
            canComplete={dashboard.can("complete")}
            canEdit={dashboard.can("edit")}
            canDelete={dashboard.can("delete")}
            onClearNotice={() => dashboard.setNotice(null)}
            onRetry={dashboard.retryLastOperation}
            onAddTask={() => dashboard.setDialog("add")}
            onComplete={(task) => {
              void dashboard.updateTask(task.id, "complete");
            }}
            onEdit={editTask}
            onDelete={(task) => {
              void dashboard.updateTask(task.id, "delete");
            }}
            onOpen={openTask}
            onMove={dashboard.moveTask}
          />
          <DashboardFooter
            visibleCount={dashboard.visibleTasks.length}
            totalCount={dashboard.currentTasks.length}
            isSaving={dashboard.isSaving}
          />
        </div>
      </section>
      {dashboard.dialog && (
        <TaskFormModal
          task={dashboard.dialog}
          isSaving={dashboard.isSaving}
          error={dashboard.error}
          onClose={() => dashboard.setDialog(null)}
          onSubmit={dashboard.saveTask}
          onRetry={dashboard.retryLastOperation}
        />
      )}
      {dashboard.selectedTask && (
        <TaskDetailsModal
          task={dashboard.selectedTask}
          isSaving={dashboard.isSaving}
          error={dashboard.error}
          canEdit={dashboard.can("edit")}
          canDelete={dashboard.can("delete")}
          canComplete={dashboard.can("complete")}
          onClose={() => dashboard.setSelectedTask(null)}
          onEdit={() => {
            dashboard.setDialog(dashboard.selectedTask);
            dashboard.setSelectedTask(null);
          }}
          onDelete={() => {
            void finishTaskAction("delete");
          }}
          onComplete={() => {
            void finishTaskAction("complete");
          }}
          onRetry={dashboard.retryLastOperation}
        />
      )}
    </main>
  );
}
