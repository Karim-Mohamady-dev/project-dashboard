# Project Dashboard

An original project-level management dashboard, written from scratch in
React 19 + TypeScript + Vite + Tailwind CSS v4. All code, copy, and demo
content in this project is original.

## Honest note on the inspiration

This dashboard was inspired by a Code & Chill Facebook reel titled
"Project Dashboard Animation" (137k views). Only the reel's title was
visible — Facebook's login wall blocked watching the video itself — so this
is **not** a frame-by-frame copy of anything. It is a faithful
interpretation of the dashboard type (project-level portfolio view with
progress, budgets, timelines, and milestones) in a clean modern house
style. It is deliberately distinct from the batch-3 task dashboard, which
is Kanban at task level; this one manages whole projects.

## What it does

- **Header** — today's date, an EN / عربي language toggle (saved in
  `localStorage` under `project-dash-lang`; switches the whole UI to Arabic
  with RTL layout), and a New project button.
- **Live stats row** — every number is computed from the data, not
  hard-coded: total projects, active projects, average progress, and total
  budget used vs total budget (with a progress bar).
- **Project cards** — each shows a status badge (On track / At risk /
  Delayed), a progress bar **computed from that project's own tasks +
  milestones**, budget used vs total with a bar, team avatars (initials),
  and a Gantt-style timeline bar on a shared scale across all projects.
- **Timeline view** — all projects as Gantt bars on one shared timeline;
  clicking a row opens the project detail.
- **Filters** — by status (All / On track / At risk / Delayed, with counts)
  plus a search box over project name, description, and team. All filters
  combine, with a clear-all action and an empty state.
- **Project detail view** — click a project to open it: overview stats,
  Gantt bar, task list with check-off, milestones list with check-off,
  budget breakdown by category, and the team. Checking a task or a
  milestone **updates the project's progress live** everywhere (card,
  detail, stats).
- **Add tasks** — add a task to a project from its detail view; it counts
  toward progress immediately.
- **Add-project form** — name, description, status, total budget, start/end
  dates, and team (comma-separated names). Creates a real working project
  card that appears in the grid, timeline, and stats.
- **Persistence** — all projects, task/milestone check-offs, added tasks,
  and added projects persist in `localStorage` under keys prefixed
  `project-dash-`, so they survive a reload. A reset button restores the
  demo data (two-step confirm).

## Demo data

All six projects, people, budgets, and dates are **sample/demo content**
for a fictional portfolio. The footer labels the page as demo data, and
everything is stored only in the visitor's own browser — nothing is sent
anywhere.

## Run it

```bash
npm run build   # tsc + vite build -> dist/
npm run dev     # local dev server
npm run preview # serve the production build
```

## Tech

- React 19, TypeScript (strict), Vite 8
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Phosphor icons (`@phosphor-icons/react`)
- Hand-rolled JSON i18n (`src/i18n.ts`, `locales/en/common.json`,
  `locales/ar/common.json`) — no i18n library
