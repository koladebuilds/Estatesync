---
trigger: glob
globs: "app/**/*.php, routes/**/*.php, database/**/*.php"
description: "Simple, idiomatic Laravel + Inertia backend rules."
---

# Laravel + Inertia Backend Rules

1. Always check `laravel-boost` (`database-schema`) before writing queries or migrations, and `search-docs` for Laravel/Inertia APIs.
2. Put validation in dedicated Form Request classes (`php artisan make:request`). Keep controllers thin.
3. Return `Inertia::render(...)` with explicit, minimal fields—never pass raw unmapped models that leak extra columns.
4. Eager load relationships (`with(...)`) and paginate lists to prevent N+1 queries. Do not add Repository or Service Layer abstractions for simple CRUD.
5. After `POST`, `PUT`, `PATCH`, or `DELETE`, redirect with flash messages (`to_route(...)` or `back()`) instead of returning raw JSON.