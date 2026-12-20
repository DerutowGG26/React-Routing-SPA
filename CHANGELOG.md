# Decision log — Character Catalog (Task 2)

## 2026-12-20 — Router selection

- **Did:** Selected React Router as the routing library.
- **Options considered:** React Router and TanStack Router. Compared route configuration, TypeScript support, URL parameters, data loading, learning complexity and future library-stack compatibility. Reading: `docs/router.md`.
- **Decision & justification:** Chose React Router because the project does not require complex TypeScript route typing, and its routing API is expected to be sufficient for the application.
- **Concepts explained:** Both routers support nested routes and URL-driven navigation. TanStack Router provides more extensive built-in type inference for routes and search parameters. The router choice also affects possible future state/query library combinations.
- **TODO:** Choose React Router mode.

## 2026-12-20 — React Router mode

- **Did:** Selected React Router Data Mode.
- **Options considered:** Declarative Mode and Data Mode. Compared route configuration, data loading, navigation states and learning complexity. Reading: `docs/router.md`.
- **Decision & justification:** Chose Data Mode because it provides more built-in APIs for working with route data. I am willing to accept some additional complexity because I want to understand these features and use them in the project.
- **Concepts explained:** createBrowserRouter, RouterProvider, loaders, actions, useLoaderData and navigation states.
- **TODO:** Define URL schema for pagination, search and selected character.

## 2026-12-20 — URL schema

- **Did:** Selected path parameters for character details and query parameters for pagination and search.
- **Options considered:** Query-based details (`?details=1`) versus path-based details (`/characters/1`). Compared shareable URLs, browser history, navigation and preserving list state.
- **Decision & justification:** Chose `/characters/:id?page=2&search=rick` because sharing a direct link to a specific character is useful, and browser Back should return to the previous list state.
- **Concepts explained:** Dynamic route parameters, query parameters, browser history and nested routes.
- **TODO:** Define Playwright E2E scope and test organization.

## 2026-12-20 — Playwright E2E strategy

- **Did:** Selected Page Object Model for organizing Playwright tests.
- **Options considered:** Inline selectors and Page Object Model. Compared simplicity, code reuse, maintainability and test organization.
- **Decision & justification:** [Student's own justification.]
- **Concepts explained:** Page Object Model, locators, reusable page interactions and separation of test logic.
- **TODO:** Define page objects and E2E test scenarios.
