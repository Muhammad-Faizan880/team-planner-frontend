"use client";
import { FormEvent, useEffect, useState } from "react";
import { Icon } from "../Icon";
import { Sidebar } from "../layout/Sidebar";
import { Header } from "../layout/Header";
import { TaskList } from "../tasks/TaskList";
import { TaskBoard } from "../tasks/TaskBoard";
import { TaskDetailsModal, TaskFormModal } from "../tasks/TaskModals";
type Workspace = "personal" | "team";
type Role = "Owner" | "Member" | "Guest";
type Status = "To do" | "Doing" | "Done";
type Task = {
  id: string;
  title: string;
  dueDate: string;
  status: Status;
  createdAt: string;
};
type Store = Record<Workspace, Task[]>;
type View = "list" | "board";
const seed: Store = {
  personal: [
    {
      id: "p1",
      title: "Plan weekend reading list",
      dueDate: "2026-12-04",
      status: "Doing",
      createdAt: "",
    },
    {
      id: "p2",
      title: "Book a dentist appointment",
      dueDate: "2026-12-08",
      status: "To do",
      createdAt: "",
    },
  ],
  team: [
    {
      id: "t1",
      title: "Finalize Q4 launch checklist",
      dueDate: "2026-12-05",
      status: "Doing",
      createdAt: "",
    },
    {
      id: "t2",
      title: "Review onboarding flow",
      dueDate: "2026-12-10",
      status: "To do",
      createdAt: "",
    },
    {
      id: "t3",
      title: "Publish customer case study",
      dueDate: "2026-12-02",
      status: "Done",
      createdAt: "",
    },
  ],
};
const can = (
  role: Role,
  action: "create" | "edit" | "complete" | "delete",
  currentWorkspace: Workspace,
) =>
  currentWorkspace === "personal" ||
  role === "Owner" ||
  (role === "Member" && action !== "delete");
const wait = () => new Promise<void>((r) => setTimeout(r, 1000));
const shouldFailRequest = () => Math.random() < 0.2;
export default function DashboardView() {
  const [workspace, setWorkspace] = useState<Workspace>("team"),
    [role, setRole] = useState<Role>("Owner"),
    [tasks, setTasks] = useState<Store>({ personal: [], team: [] }),
    [loading, setLoading] = useState(true),
    [error, setError] = useState(""),
    [modal, setModal] = useState<"add" | Task | null>(null),
    [details, setDetails] = useState<Task | null>(null),
    [view, setView] = useState<View>("board"),
    [filter, setFilter] = useState<Status | "All">("All"),
    [query, setQuery] = useState(""),
    [notice, setNotice] = useState("");
  const switchWorkspace = (next: Workspace) => {
    if (next === workspace) return;
    setWorkspace(next);
    setFilter("All");
    setQuery("");
    setError("");
    setNotice("");
  };
  // The random failure is intentionally part of the assessment's fake API contract.
  const request = async (operation: () => void) => {
    setLoading(true);
    setError("");
    await wait();
    if (shouldFailRequest()) {
      setLoading(false);
      setError("Something went wrong. Your changes were not saved.");
      return false;
    }
    operation();
    setLoading(false);
    return true;
  };
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const raw = localStorage.getItem("team-planner-tasks");
        setTasks(raw ? JSON.parse(raw) : seed);
      } catch {
        setTasks(seed);
      }
      setLoading(false);
    }, 0);
    return () => clearTimeout(timer);
  }, []);
  useEffect(() => {
    if (!loading)
      localStorage.setItem("team-planner-tasks", JSON.stringify(tasks));
  }, [tasks, loading]);
  const current = Array.isArray(tasks[workspace]) ? tasks[workspace] : [],
    visible = current.filter(
      (t) =>
        (filter === "All" || t.status === filter) &&
        t.title.toLowerCase().includes(query.toLowerCase()),
    ),
    stats = {
      total: current.length,
      done: current.filter((t) => t.status === "Done").length,
      open: current.filter((t) => t.status !== "Done").length,
    },
    today = "2026-12-01";
  const saveTask = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget),
      title = String(d.get("title") || "").trim(),
      dueDate = String(d.get("dueDate") || "");
    if (!title || !dueDate) return setNotice("Add a title and due date first.");
    const editing = modal && modal !== "add" ? modal : null;
    if (!editing && current.length >= 5)
      return setNotice(
        "You have reached the 5-task limit. Delete a task to free a slot.",
      );
    if (!can(role, editing ? "edit" : "create", workspace)) return;
    const ok = await request(() =>
      setTasks((old) => ({
        ...old,
        [workspace]: editing
          ? old[workspace].map((t) =>
              t.id === editing.id ? { ...t, title, dueDate } : t,
            )
          : [
              ...old[workspace],
              {
                id: crypto.randomUUID(),
                title,
                dueDate,
                status: "To do",
                createdAt: new Date().toISOString(),
              },
            ],
      })),
    );
    if (ok) {
      setModal(null);
      setNotice("");
    }
  };
  const update = async (task: Task, action: "complete" | "delete") => {
    if (!can(role, action, workspace)) return;
    await request(() =>
      setTasks((old) => ({
        ...old,
        [workspace]:
          action === "delete"
            ? old[workspace].filter((t) => t.id !== task.id)
            : old[workspace].map((t) =>
                t.id === task.id ? { ...t, status: "Done" } : t,
              ),
      })),
    );
  };
  const moveTask = (task: Task, status: Status) => {
    if (task.status === status || !can(role, "edit", workspace)) return;
    setTasks((old) => ({
      ...old,
      [workspace]: old[workspace].map((item) =>
        item.id === task.id ? { ...item, status } : item,
      ),
    }));
  };
  const load = () =>
    request(() => {
      try {
        const raw = localStorage.getItem("team-planner-tasks");
        setTasks(raw ? JSON.parse(raw) : seed);
      } catch {
        setTasks(seed);
      }
    });
  return (
    <main className="flex min-h-screen bg-offwhite text-ink">
      <Sidebar
        workspace={workspace}
        personalCount={tasks.personal.length}
        teamCount={tasks.team.length}
        onWorkspaceChange={switchWorkspace}
      />
      <section className="min-w-0 flex-1">
        <Header workspace={workspace} onWorkspaceChange={switchWorkspace} />
        <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-10">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <div className="surface-card flex min-w-0 flex-col gap-2 p-5 sm:flex-row sm:items-center sm:gap-4">
              <div className="flex shrink-0 items-center gap-2 text-[10px] font-bold tracking-widest text-muted sm:border-r sm:border-line sm:pr-4">
                <span className={`h-2 w-2 rounded-full ${workspace === "team" ? "bg-olive-500" : "bg-violet-400"}`} />
                {workspace === "team" ? "PRODUCT TEAM" : "PERSONAL SPACE"}
              </div>
              <div className="min-w-0">
                <h1 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
                {workspace === "team"
                  ? "Good morning, Alex"
                  : "Your personal tasks"}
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
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as Role)}
                  className="min-h-11 rounded-xl border border-line bg-white px-3 text-xs text-muted shadow-sm outline-none transition focus:border-olive-500 focus:ring-2 focus:ring-olive-100"
                >
                  <option>Owner</option>
                  <option>Member</option>
                  <option>Guest</option>
                </select>
              )}
              <button
                className="ml-auto inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-olive-500 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-olive-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-500 disabled:cursor-not-allowed disabled:opacity-50 sm:ml-0"
                disabled={!can(role, "create", workspace)}
                onClick={() => setModal("add")}
              >
                <Icon className="h-4 w-4" name="arrow" /> Add task
              </button>
            </div>
          </div>
          <div className="mb-9 grid grid-cols-2 gap-3 xl:grid-cols-4">
            <div className="surface-card flex min-w-0 items-center gap-3 p-4 sm:gap-4 sm:p-5">
              <span className="icon-center h-10 w-10 shrink-0 rounded-xl bg-olive-50 text-olive-500">
                <Icon name="check" />
              </span>
              <span className="min-w-0">
                <b className="block text-xl font-bold text-ink sm:text-2xl">{stats.total}</b>
                <small className="block truncate text-xs text-muted">Total tasks</small>
              </span>
            </div>
            <div className="surface-card flex min-w-0 items-center gap-3 p-4 sm:gap-4 sm:p-5">
              <span className="icon-center h-10 w-10 shrink-0 rounded-xl bg-slate-100 text-slate-500">
                <Icon name="clock" />
              </span>
              <span className="min-w-0">
                <b className="block text-xl font-bold text-ink sm:text-2xl">{stats.open}</b>
                <small className="block truncate text-xs text-muted">Open tasks</small>
              </span>
            </div>
            <div className="surface-card flex min-w-0 items-center gap-3 p-4 sm:gap-4 sm:p-5">
              <span className="icon-center h-10 w-10 shrink-0 rounded-xl bg-olive-100 text-olive-600">
                <Icon name="arrow" />
              </span>
              <span className="min-w-0">
                <b className="block text-xl font-bold text-ink sm:text-2xl">{stats.done}</b>
                <small className="block truncate text-xs text-muted">Completed</small>
              </span>
            </div>
            <div className="surface-card col-span-2 p-4 sm:p-5 xl:col-span-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-muted">Weekly progress</span>
                <b className="text-sm font-bold text-ink">
                  {stats.total ? Math.round((stats.done / stats.total) * 100) : 0}%
                </b>
              </div>
              <div
                className="mt-3 h-2 overflow-hidden rounded-full bg-olive-50"
                role="progressbar"
                aria-label="Weekly task completion"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={stats.total ? Math.round((stats.done / stats.total) * 100) : 0}
              >
                <div
                  className="h-full rounded-full bg-olive-500 transition-[width] duration-500"
                  style={{
                    width: `${stats.total ? (stats.done / stats.total) * 100 : 0}%`,
                  }}
                />
              </div>
            </div>
          </div>
          <div className="mb-5 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <h2 className="flex items-center gap-2 text-lg font-bold text-ink">
                Tasks <span className="rounded-full bg-olive-100 px-2.5 py-0.5 text-xs font-semibold text-olive-700">{current.length}</span>
              </h2>
              <div className="mt-4 inline-flex rounded-xl bg-olive-50 p-1" aria-label="Task view">
                <button
                  className={`rounded-lg px-3 py-1.5 text-xs transition-colors ${view === "board" ? "bg-white font-semibold text-olive-700 shadow-sm" : "text-muted hover:text-ink"}`}
                  onClick={() => setView("board")}
                >
                  Board
                </button>
                <button
                  className={`rounded-lg px-3 py-1.5 text-xs transition-colors ${view === "list" ? "bg-white font-semibold text-olive-700 shadow-sm" : "text-muted hover:text-ink"}`}
                  onClick={() => setView("list")}
                >
                  List
                </button>
              </div>
              <div className="mt-2 flex flex-wrap gap-1" aria-label="Filter tasks by status">
                {(["All", "To do", "Doing", "Done"] as const).map((x) => (
                  <button
                    key={x}
                    className={`rounded-lg px-3 py-2 text-xs transition-colors ${filter === x ? "bg-olive-100 font-semibold text-olive-700" : "text-muted hover:bg-olive-50 hover:text-ink"}`}
                    onClick={() => setFilter(x)}
                  >
                    {x}
                  </button>
                ))}
              </div>
            </div>
            <label className="flex min-h-11 w-full items-center gap-2 rounded-xl border border-line bg-white px-3 text-muted shadow-sm transition focus-within:border-olive-500 focus-within:ring-2 focus-within:ring-olive-100 lg:max-w-xs">
              <Icon className="h-4 w-4 shrink-0" name="magnifying" />
              <input
                className="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-muted/70"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tasks..."
              />
            </label>
          </div>
          {notice && (
            <div className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800" role="status">
              <span>{notice}</span>
              <button className="rounded-md p-1 hover:bg-amber-100" aria-label="Dismiss message" onClick={() => setNotice("")}>
                <Icon className="h-4 w-4" name="x" />
              </button>
            </div>
          )}
          {error && (
            <div className="mb-4 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-800" role="alert">
              <span className="shrink-0">
                <Icon className="h-5 w-5" name="warning" />
              </span>
              <div className="min-w-0 text-sm">
                <b className="font-semibold">Couldn&apos;t complete that request</b>
                <p className="mt-0.5 text-xs">{error}</p>
              </div>
              <button className="ml-auto shrink-0 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold hover:bg-red-100" onClick={load}>Retry</button>
            </div>
          )}
          {loading ? (
            <div className="surface-card flex min-h-48 items-center justify-center gap-3 p-6 text-sm text-muted" role="status">
              <span className="h-5 w-5 animate-spin rounded-full border-2 border-olive-100 border-t-olive-500" />
              Loading your tasks...
            </div>
          ) : visible.length === 0 ? (
            <div className="surface-card flex min-h-64 flex-col items-center justify-center px-5 py-12 text-center">
              <div className="icon-center mb-4 h-12 w-12 rounded-2xl bg-olive-50 text-olive-600">
                <Icon className="h-6 w-6" name="sun" />
              </div>
              <h3 className="text-base font-semibold text-ink">No tasks here yet</h3>
              <p className="mt-1 text-sm text-muted">Clear space for what matters next.</p>
              {can(role, "create", workspace) && (
                <button className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-xl bg-olive-500 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-olive-700" onClick={() => setModal("add")}>
                  <Icon className="h-4 w-4" name="arrow" /> Create your first task
                </button>
              )}
            </div>
          ) : view === "board" ? (
            <TaskBoard
              tasks={visible}
              canComplete={can(role, "complete", workspace)}
              canEdit={can(role, "edit", workspace)}
              canDelete={can(role, "delete", workspace)}
              onComplete={(task) => update(task as Task, "complete")}
              onEdit={(task) =>
                setModal(current.find((item) => item.id === task.id) ?? null)
              }
              onDelete={(task) => update(task as Task, "delete")}
              onOpen={(task) =>
                setDetails(current.find((item) => item.id === task.id) ?? null)
              }
              onMove={(task, status) => moveTask(task as Task, status)}
            />
          ) : (
            <TaskList
              tasks={visible}
              canComplete={can(role, "complete", workspace)}
              canEdit={can(role, "edit", workspace)}
              canDelete={can(role, "delete", workspace)}
              onComplete={(task) => update(task as Task, "complete")}
              onEdit={(task) =>
                setModal(current.find((item) => item.id === task.id) ?? null)
              }
              onDelete={(task) => update(task as Task, "delete")}
              onOpen={(task) =>
                setDetails(current.find((item) => item.id === task.id) ?? null)
              }
            />
          )}
          <footer className="mt-7 flex flex-col gap-2 border-t border-line pt-4 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
            <span>
              Showing {visible.length} of {current.length} tasks
            </span>
            <span className="inline-flex items-center gap-2">
              <i className="h-1.5 w-1.5 rounded-full bg-olive-500" />
              Autosaved locally
            </span>
          </footer>
        </div>
      </section>
      {modal && (
        <TaskFormModal
          task={modal}
          today={today}
          onClose={() => setModal(null)}
          onSubmit={saveTask}
        />
      )}
      {details && (
        <TaskDetailsModal
          task={details}
          canEdit={can(role, "edit", workspace)}
          canDelete={can(role, "delete", workspace)}
          canComplete={can(role, "complete", workspace)}
          onClose={() => setDetails(null)}
          onEdit={() => {
            setDetails(null);
            setModal(details);
          }}
          onDelete={() => {
            update(details, "delete");
            setDetails(null);
          }}
          onComplete={() => {
            update(details, "complete");
            setDetails(null);
          }}
        />
      )}
    </main>
  );
}
