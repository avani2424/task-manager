# Task Manager

A task management app built with Next.js 14, TypeScript, Redux Toolkit, Tanstack Query and Tailwind CSS.

---

## Setup

```bash
git clone <your-repo-url>
cd task-manager
npm install
cp .env.example .env.local
npm run dev
```

App runs at http://localhost:3000 and redirects to `/tasks`.

---

## How it works

The app fetches todos from `jsonplaceholder.typicode.com` and merges them with any tasks you create locally. Search is debounced at 300ms and you can filter by status (All / Pending / Completed).

Clicking a task opens a detail page at `/tasks/[id]` where you can toggle its completion status.

---

## Some decisions I made

**Redux only for local state** — I didn't want to put API data in Redux since Tanstack Query already handles that well. Redux just stores tasks created via the form and tracks completion toggles.

**useDebounce hook** — kept it separate so it's reusable and testable. Resets the timer on every keystroke so the filter only fires once you stop typing.

**Dark mode** — small inline script in `layout.tsx` reads localStorage before the page renders, so there's no flash on reload.

**Folder structure** — kept pages thin. Data fetching in hooks, types in one place, single-responsibility components.

---

## Bonus features

- Dark mode with localStorage persistence
- Optimistic UI for toggling task completion
- Unit tests for `FilterBar`, `useDebounce` and `tasksSlice`
- Background sync indicator ("Syncing...") during refetches

---

## Limitations / what I'd improve

- Local tasks don't persist on refresh — they live in Redux only. Would connect to an API or localStorage in a real app.
- Completion toggles reset on refresh for the same reason.
- API returns all 200 todos at once so pagination is client-side. Would prefer server-side with a real API.

---

## Tests

```bash
npm test
```

---

## Env variables

NEXT_PUBLIC_API_BASE_URL=https://jsonplaceholder.typicode.com

---

## Stack

- Next.js 14 (App Router)
- TypeScript (strict)
- Tailwind CSS v3
- Redux Toolkit
- Tanstack Query v5 + Axios
- Jest + React Testing Library