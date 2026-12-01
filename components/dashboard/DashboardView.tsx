"use client";
import { FormEvent, useEffect, useState } from "react";
import { Icon } from "../Icon";
import { Sidebar } from "../layout/Sidebar";
import { Header } from "../layout/Header";
import { TaskList } from "../tasks/TaskList";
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
const can = (role: Role, action: "create" | "edit" | "complete" | "delete") =>
  role === "Owner" || (role === "Member" && action !== "delete");
const wait = () => new Promise<void>((r) => setTimeout(r, 1000));
const shouldFailRequest = () => Math.random() < 0.2;
export default function DashboardView() {
  const [workspace, setWorkspace] = useState<Workspace>("team"),
    [role, setRole] = useState<Role>("Owner"),
    [tasks, setTasks] = useState<Store>({ personal: [], team: [] }),
    [loading, setLoading] = useState(true),
    [error, setError] = useState(""),
    [modal, setModal] = useState<"add" | Task | null>(null),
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
    if (!can(role, editing ? "edit" : "create")) return;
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
    if (!can(role, action)) return;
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
    <main className="app-shell">
      <Sidebar workspace={workspace} personalCount={tasks.personal.length} teamCount={tasks.team.length} onWorkspaceChange={switchWorkspace} />
      <section className="content">
        <Header workspace={workspace} />
        <div className="page">
          <div className="heading-row">
            <div>
              <div className="eyebrow">
                <span
                  className={`status-dot ${workspace === "team" ? "green" : "purple"}`}
                ></span>
                {workspace === "team" ? "PRODUCT TEAM" : "PERSONAL SPACE"}
              </div>
              <h1>
                {workspace === "team"
                  ? "Good morning, Alex"
                  : "Your personal tasks"}
              </h1>
              <p className="subheading">
                {workspace === "team"
                  ? "Here's what's happening with your team today."
                  : "Keep your day focused and moving forward."}
              </p>
            </div>
            <div className="heading-actions">
              {workspace === "team" && (
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as Role)}
                  className="role-select"
                >
                  <option>Owner</option>
                  <option>Member</option>
                  <option>Guest</option>
                </select>
              )}
              <button
                className="primary-btn"
                disabled={!can(role, "create")}
                onClick={() => setModal("add")}
              >
                <Icon name="arrow" /> Add task
              </button>
            </div>
          </div>
          <div className="stats">
            <div>
              <span className="stat-icon olive">
                <Icon name="check" />
              </span>
              <span>
                <b>{stats.total}</b>
                <small>Total tasks</small>
              </span>
            </div>
            <div>
              <span className="stat-icon blue">
                <Icon name="clock" />
              </span>
              <span>
                <b>{stats.open}</b>
                <small>In progress</small>
              </span>
            </div>
            <div>
              <span className="stat-icon green-bg">
                <Icon name="arrow" />
              </span>
              <span>
                <b>{stats.done}</b>
                <small>Completed</small>
              </span>
            </div>
            <div className="progress-card">
              <span>Weekly progress</span>
              <b>
                {stats.total ? Math.round((stats.done / stats.total) * 100) : 0}
                %
              </b>
              <div className="progress">
                <i
                  style={{
                    width: `${stats.total ? (stats.done / stats.total) * 100 : 0}%`,
                  }}
                />
              </div>
            </div>
          </div>
          <div className="tasks-header">
            <div>
              <h2>
                Tasks <span>{current.length}</span>
              </h2>
              <div className="filters">
                {(["All", "To do", "Doing", "Done"] as const).map((x) => (
                  <button
                    key={x}
                    className={filter === x ? "selected" : ""}
                    onClick={() => setFilter(x)}
                  >
                    {x}
                  </button>
                ))}
              </div>
            </div>
            <label className="search">
              <Icon name="magnifying" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tasks..."
              />
            </label>
          </div>
          {notice && (
            <div className="notice">
              {notice}
              <button onClick={() => setNotice("")}>
                <Icon name="x" />
              </button>
            </div>
          )}
          {error && (
            <div className="error-state">
              <span>
                <Icon name="warning" />
              </span>
              <div>
                <b>Couldn&apos;t complete that request</b>
                <p>{error}</p>
              </div>
              <button onClick={load}>Retry</button>
            </div>
          )}
          {loading ? (
            <div className="loading">
              <span className="spinner" /> Loading your tasks...
            </div>
          ) : visible.length === 0 ? (
            <div className="empty">
              <div>
                <Icon name="sun" />
              </div>
              <h3>No tasks here yet</h3>
              <p>Clear space for what matters next.</p>
              {can(role, "create") && (
                <button className="primary-btn" onClick={() => setModal("add")}>
                  <Icon name="arrow" /> Create your first task
                </button>
              )}
            </div>
          ) : (
            <TaskList tasks={visible} canComplete={can(role, "complete")} canEdit={can(role, "edit")} canDelete={can(role, "delete")} onComplete={(task) => update(task as Task, "complete")} onEdit={(task) => setModal(current.find((item) => item.id === task.id) ?? null)} onDelete={(task) => update(task as Task, "delete")} />
          )}
          <footer>
            <span>
              Showing {visible.length} of {current.length} tasks
            </span>
            <span>
              Autosaved locally <i className="saved-dot" />
            </span>
          </footer>
        </div>
      </section>
      {modal && (
        <div className="modal-backdrop" onMouseDown={() => setModal(null)}>
          <form
            className="modal"
            onSubmit={saveTask}
            onMouseDown={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setModal(null)}
            >
              <Icon name="x" />
            </button>
            <div className="eyebrow">
              {modal === "add" ? "NEW TASK" : "EDIT TASK"}
            </div>
            <h2>{modal === "add" ? "Create a task" : "Update task"}</h2>
            <p>Keep it clear and actionable.</p>
            <label>
              Task title
              <input
                name="title"
                defaultValue={modal === "add" ? "" : modal.title}
                autoFocus
                placeholder="e.g. Prepare weekly report"
              />
            </label>
            <label>
              Due date
              <input
                type="date"
                name="dueDate"
                defaultValue={modal === "add" ? "" : modal.dueDate}
                min={today}
              />
            </label>
            <div className="modal-actions">
              <button
                type="button"
                className="secondary-btn"
                onClick={() => setModal(null)}
              >
                Cancel
              </button>
              <button className="primary-btn">Save task</button>
            </div>
          </form>
        </div>
      )}
    </main>
  );
}









