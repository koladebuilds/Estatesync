---
trigger: glob
globs: "resources/js/**/*.{js,jsx,ts,tsx}"
description: "Simple, idiomatic React + Inertia.js rules."
---

# React + Inertia.js Rules

1. Always check `laravel-boost` (`search-docs`) for Inertia.js APIs and `context7` (`/reactjs/react.dev`) for React patterns before writing unfamiliar code.
2. Never install Redux, Zustand, React Router, or use `axios`/`fetch` for normal page loads or forms. Use Inertia's `Link`, `router`, and `useForm`.
3. Follow React's "You Might Not Need an Effect": never use `useEffect` for derived state or user click/submit logic. Compute values during render and run actions in event handlers.
4. Keep components flat and simple. Do not invent custom hooks, Context providers, or wrapper abstractions for single-use code.
5. Never install new npm packages without asking first.