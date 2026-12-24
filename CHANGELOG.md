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
- **Decision & justification:** Chose Page Object Model because reusable page locators and actions will reduce repeated code and make tests easier to maintain.
- **Concepts explained:** Page Object Model, locators, reusable page interactions and separation of test logic.
- **TODO:** Define page objects and E2E test scenarios.

## 2026-12-20 — Nested master-detail layout

- **Did:** Approved a nested layout with a persistent character list and a detail view rendered through Outlet.
- **Options considered:** Separate detail page versus nested master-detail layout. Compared navigation convenience, preserved list context and user experience.
- **Decision & justification:** Chose nested master-detail because users can correct a mistaken character selection by choosing another character without leaving the catalog or losing the current list context.
- **Concepts explained:** Nested routes, Outlet and master-detail interface.
- **TODO:** Implement route hierarchy, list and detail loaders.

## 2026-12-20 — Nested master-detail layout

- **Did:** Approved a nested layout with a persistent character list and a detail view rendered through Outlet.
- **Options considered:** Separate detail page versus nested master-detail layout. Compared navigation convenience, preserved list context and user experience.
- **Decision & justification:** Chose nested master-detail because users can correct a mistaken character selection by choosing another character without leaving the catalog or losing the current list context.
- **Concepts explained:** Nested routes, Outlet and master-detail interface.
- **TODO:** Implement route hierarchy, list and detail loaders.

## 2026-12-20 — API service architecture

- **Did:** Selected a separate service layer for API requests.
- **Options considered:** API requests inside route loaders versus a separate service module. Compared separation of responsibilities, reusability and testability.
- **Decision & justification:** Chose a separate service layer because it simplifies code reuse and makes API logic easier to test independently.
- **Concepts explained:** Service layer, HTTP requests, route loaders and separation of concerns.
- **TODO:** Define character types and API service functions.

## 2026-12-20 — Character data model

- **Did:** Selected a minimal TypeScript model for character data.
- **Options considered:** Full API response model versus a model containing only fields required by the UI.
- **Decision & justification:** Chose only the fields used by the UI to avoid unnecessary types and keep the implementation focused.
- **Concepts explained:** TypeScript interfaces, API response types and pagination metadata.
- **TODO:** Implement character types and API service functions.

## 2026-12-20 — Network testing strategy

- **Did:** Selected Vitest mocks for network testing.
- **Options considered:** Vitest fetch mocks and Mock Service Worker (MSW).
- **Decision & justification:** Chose Vitest mocks because they require less setup and make it easier to write focused service tests.
- **Concepts explained:** vi.stubGlobal, vi.fn, mocked fetch and HTTP response testing.
- **TODO:** Test character API service.

## 2026-12-21 — Loader organization

- **Did:** Selected inline route loaders inside `router.tsx`.
- **Options considered:** Loaders inside `router.tsx` versus a separate `characterLoaders.ts` module.
- **Decision & justification:** Chose inline loaders because keeping route configuration and related loading logic together reduces unnecessary files and makes the project easier to navigate.
- **Concepts explained:** React Router loaders, request, params, URLSearchParams and AbortSignal.
- **TODO:** Implement list and detail loaders and connect loader data to components.

## 2026-12-21 — Character route loaders

- **Did:** Connected character API service to React Router loaders for the character list and character details.
- **Options considered:** Inline loaders in router.tsx versus a separate loader module.
- **Decision & justification:** Kept loaders inside router.tsx to keep route configuration and related loading logic together.
- **Concepts explained:** LoaderFunctionArgs, request.signal, URLSearchParams, useLoaderData and route parameters.
- **TODO:** Implement character navigation, detail closing, loading states, search and pagination.

## 2026-12-21 — Master-detail navigation

- **Did:** Added clickable character links, selected character highlighting, detail closing and navigation loading state. Added RTL tests for catalog loading and opening/closing details.
- **Options considered:** Navigating to character details while preserving query parameters versus returning to a default catalog URL.
- **Decision & justification:** Preserved page and search parameters so users do not lose their current catalog context.
- **Concepts explained:** useParams, useLocation, useNavigation, Link, aria-current and navigation testing.
- **TODO:** Implement URL-synced search and pagination.

## 2026-12-21 — Search implementation

- **Did:** Selected React Router Form with GET method for URL-synced search.
- **Options considered:** React Router Form versus useSearchParams.
- **Decision & justification:** Chose React Router Form because I am more familiar with forms and find this approach simpler and easier to understand.
- **Concepts explained:** GET forms, URLSearchParams, form submission and loader revalidation.
- **TODO:** Implement URL-synced search and pagination.

## 2026-12-21 — Search and pagination controls

- **Did:** Selected React Router GET Form for search and useSearchParams for pagination.
- **Options considered:** React Router Form versus useSearchParams for search; Link versus useSearchParams for pagination.
- **Decision & justification:** Chose Form because I am more familiar with HTML forms and find them simpler. Chose useSearchParams because I consider it more suitable for our website.
- **Concepts explained:** GET forms, URL parameters, useSearchParams and navigation history.
- **TODO:** Implement URL-synced pagination and search tests.

## 2026-12-21 — E2E network mocking

- **Did:** Selected Playwright page.route() for API mocking in E2E tests.
- **Options considered:** Real Rick and Morty API versus intercepted API responses.
- **Decision & justification:** Chose page.route() because I want to test our application itself without depending on external API availability.
- **Concepts explained:** Network interception, mocked API responses, deterministic E2E tests.
- **TODO:** Implement Page Objects and user journey tests.

## 2026-12-21 — E2E Page Object structure

- **Did:** Selected one CharactersPage object for catalog interactions.
- **Options considered:** One combined CharactersPage versus separate CharactersPage and CharacterDetailsPanel objects.
- **Decision & justification:** Chose one CharactersPage because I prefer keeping all catalog interactions together in one file.
- **Concepts explained:** Page Object Model, locators, reusable page actions.
- **TODO:** Implement CharactersPage and E2E user journeys.

## 2026-12-24 — 404 E2E test navigation

- **Did:** Selected direct navigation with page.goto() for testing an unknown route.
- **Options considered:** Direct navigation in the test versus adding a method to CharactersPage. Compared responsibility, reusability and code simplicity. Reading: docs/README.md — Playwright.
- **Decision & justification:** Chose direct navigation because the 404 check is an occasional standalone action and does not justify adding another method to CharactersPage.
- **Concepts explained:** Direct browser navigation in Playwright, testing unknown routes and user-visible behavior.
- **TODO:** Implement and run the 404 E2E test.

## 2026-12-24 — Complete Playwright E2E coverage

- **Did:** Completed five Playwright E2E tests covering application loading, pagination, master-detail navigation, search and 404 handling.
- **Options considered:** Direct navigation with page.goto() versus adding a reusable method to CharactersPage for the 404 scenario.
- **Decision & justification:** Chose direct navigation because the 404 check is an occasional standalone action and does not justify another Page Object method.
- **Concepts explained:** E2E testing, API mocking, Page Object Model, URL assertions and user-visible behavior.
- **TODO:** Implement responsive dark visual design, complete About page and deployment.

## 2026-12-24 — Visual design direction

- **Did:** Selected a simple modern dark visual style for the Character Catalog.
- **Options considered:** Dark Sci-Fi, Modern Minimal and Premium Dark. Compared visual complexity, readability and suitability for a character catalog.
- **Decision & justification:** Chose a simple modern dark design because I think it will look good for this type of page without unnecessary visual complexity.
- **Concepts explained:** Visual hierarchy, color palette, typography and responsive design.
- **TODO:** Choose CSS organization and implement the visual design.

## 2026-12-24 — Shared CSS organization

- **Did:** Selected one shared stylesheet for the application.
- **Options considered:** One global CSS file versus separate component CSS files.
- **Decision & justification:** Chose one shared CSS file because it is faster to develop and easier to maintain for this project's size.
- **Concepts explained:** Global styles, CSS variables, typography, responsive layouts.
- **TODO:** Implement the modern dark visual design.

## 2026-12-24 — Global route error handling

- **Did:** Selected a root-level error boundary for handling application route errors.
- **Options considered:** Error boundary on the character details route, characters route or root route. Compared error isolation and application-wide coverage.
- **Decision & justification:** Chose root-level error handling because I want errors from any part of the application to be handled consistently.
- **Concepts explained:** React Router errorElement, route error boundaries, loader errors and fallback UI.
- **TODO:** Implement a global error page with a user-friendly message and navigation back to the catalog.

### Added

- Completed the About page with the author's GitHub profile and a link to the official RS School React course.
- Added consistent styling for About page links, including accent colors and hover effects.

## 2026-12-24 — Deployment platform

- **Did:** Selected GitHub Pages with GitHub Actions for deploying the SPA.
- **Options considered:** GitHub Pages, Netlify and Vercel. Compared GitHub integration, setup complexity and hosting.
- **Decision & justification:** Chose GitHub Pages because the project is already hosted on GitHub, the repository is public, and GitHub Actions can build and publish the application without an external hosting platform.
- **Additional decision:** Use the same `/React-Routing-SPA/` base path in development and production so local and deployed URLs follow the same structure.
- **Concepts explained:** Vite base path, React Router basename, GitHub Actions deployment workflow and SPA fallback.
- **TODO:** Configure the project base path, router basename, 404 fallback and deployment workflow.
