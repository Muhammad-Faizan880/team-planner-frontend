# Team Planner

A responsive task-planning demo for personal and team workspaces. Tasks can be searched, filtered by status, viewed as a board or list, edited, completed, deleted, and moved between board columns.

## Run locally

```bash
npm install
npm run dev
```

Run `npm run lint` and `npm run build` to validate changes.

## Dashboard flow

- The App Router page renders the dashboard through a small server component boundary.
- `DashboardView` composes the layout and focused dashboard UI components.
- `usePlannerDashboard` owns workspace, role, filtering, task actions, and request state.
- `taskRepository` loads and validates browser storage before displaying tasks.
- `taskService` isolates the assessment's mock request latency and failure behavior.
- Task data is stored in this browser under `team-planner-tasks`.

The demo has role-based action limits and a five-task-per-workspace cap. Mock requests can fail intentionally; failed writes are reported and do not replace the current task data.

## Demo limitations

This is a front-end demo, not a production multi-user planner. Local storage is device- and browser-specific; there is no authentication, server-side persistence, or synchronization between users.
