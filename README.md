# Task Manager

A minimal, production-quality task management application built with Next.js 14, TypeScript, Redux Toolkit, Tanstack Query, and Tailwind CSS.

---

## Getting Started

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd task-manager

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env.local

# 4. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you will be redirected to `/tasks`.

---

## Architecture Decisions

### State Management Split
Redux Toolkit is used **only** for locally created tasks and optimistic completion toggles. All server state (fetched tasks, loading/error states) is managed entirely by Tanstack Query. This keeps the Redux store lean and avoids duplicating remote data in client state.

### Folder Structure
The project follows the structure specified in the assignment brief. App Router pages live under `src/app/`, reusable UI components under `src/components/`, and data-fetching logic is abstracted into custom hooks under `src/hooks/`. This separation keeps pages thin and business logic testable.

### Search Debouncing
A custom `useDebounce` hook delays search filtering by 300ms. The debounce timer is reset on every keystroke, so the filter only runs once the user pauses — avoiding unnecessary re-renders on every key press.

### Optimistic UI for Completion Toggle
Toggling a task's completion status dispatches immediately to the Redux store (`toggledTasks` map), giving instant visual feedback without a network round-trip. The `toggledTasks` map is merged with API data at render time in the task list.

### Tanstack Query Configuration
- `staleTime` is set to 5 minutes to avoid redundant refetches while navigating between list and detail views.
- Query keys follow the pattern `['tasks']` for the list and `['tasks', id]` for individual tasks, ensuring correct cache isolation.

### Dark Mode
Dark mode is toggled via a `DarkModeToggle` component that writes to `localStorage` and toggles the `dark` class on `<html>`. A small inline script in `layout.tsx` reads this value before first render to prevent flash-of-incorrect-theme (FOIT).

---

## Bonus Features Implemented

- **Dark mode toggle** — persisted via `localStorage`, no flash on reload
- **Optimistic UI** — task completion toggles instantly via Redux before any API call
- **Unit tests** — `FilterBar` component, `useDebounce` hook, and `tasksSlice` reducer are fully tested (Jest + React Testing Library)
- **isFetching indicator** — a subtle "Syncing..." label appears in the header during background refetches, distinct from the initial loading skeleton

---

## Known Limitations

- **No persistence for local tasks** — tasks created via the form live in Redux store only and are lost on page refresh. In a production app this would be backed by a real API or at minimum `localStorage`.
- **Toggle state is not persisted** — completion overrides stored in `toggledTasks` are in-memory only and reset on refresh, as the upstream API is read-only.
- **No pagination on the API level** — `jsonplaceholder.typicode.com` returns all 200 todos in one request. Client-side pagination (load more) is implemented to manage render performance.
- **No authentication** — out of scope for this assignment but would be a prerequisite for a multi-user production deployment.

---

## Running Tests

```bash
npm test
```

Tests cover:
- `FilterBar` — rendering, active state, and click interactions
- `useDebounce` — initial value, delay behaviour, and timer reset on rapid changes
- `tasksSlice` — all three reducers (`addLocalTask`, `toggleApiTaskCompletion`, `toggleLocalTaskCompletion`)

---

## Environment Variables

| Variable | Description | Default |
|---|---|---|
| `NEXT_PUBLIC_API_BASE_URL` | Base URL for the todos API | `https://jsonplaceholder.typicode.com` |

See `.env.example` for the full list.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v3 |
| State (local) | Redux Toolkit |
| State (server) | Tanstack Query v5 + Axios |
| Testing | Jest + React Testing Library |
