# Decision log — Mini-shop (Task 3)

## 2026-12-28 — State library selection

- **Did:** Selected Zustand as the global state management library.
- **Options considered:** Redux Toolkit and Zustand; compared structure, selective subscriptions, persistence, testing compatibility.
- **Decision & justification:** Chose Zustand because it does not require a Provider wrapper and its persist middleware makes cart persistence straightforward.
- **Concepts explained:** Zustand stores, selectors, persist middleware.
- **TODO:** Define store shape and persistence configuration.

## 2026-12-28 — State architecture

- **Did:** Separated server data from client state.
- **Options considered:** Store products and cart together, or manage products separately from the cart.
- **Decision & justification:** Chose separate product data and cart state because server data and user-owned client state have different responsibilities and lifecycles.
- **Concepts explained:** Server state vs client state.
- **TODO:** Define cart item structure and selectors.

## 2026-12-28 — Cart item structure

- **Did:** Selected full product objects for cart items.
- **Options considered:** Store a complete product object or only productId and quantity.
- **Decision & justification:** Chose full product objects because the cart should retain all product information independently and provide a straightforward way to render cart items.
- **Concepts explained:** Product snapshots, server state vs client state, stale data.
- **TODO:** Define cart actions and selectors.

## 2026-12-28 — Derived cart values

- **Did:** Decided to calculate cart totals and item counts through selectors.
- **Options considered:** Store derived values separately or calculate them from cart items.
- **Decision & justification:** Chose selectors because derived values should stay synchronized with cart items without duplicating state.
- **Concepts explained:** Derived state, selectors, selective subscriptions.
- **TODO:** Configure cart persistence.

## 2026-12-28 — Cart persistence

- **Did:** Selected Zustand persist middleware for cart persistence.
- **Options considered:** Zustand persist middleware or a custom useEffect/custom hook.
- **Decision & justification:** Chose persist because it keeps persistence and rehydration inside the store without requiring a separate effect.
- **Concepts explained:** Persistence, rehydration, partialize.
- **TODO:** Configure persistence for cart items only.

## 2026-12-28 — Routing library

- **Did:** Selected React Router for application navigation.
- **Options considered:** React Router, TanStack Router, or no router.
- **Decision & justification:** Chose React Router because I am already familiar with it and can implement navigation without learning another routing library.
- **Concepts explained:** SPA navigation, layouts, nested routes.
- **TODO:** Define application routes and shared layout.

## 2026-12-28 — Product data source

- **Did:** Selected FakeStore API for product data.
- **Options considered:** FakeStore API or local products.json.
- **Decision & justification:** Chose FakeStore API to work with remote product data while keeping server state separate from the Zustand client-side cart.
- **Concepts explained:** Server state, client state, API fetching.
- **TODO:** Define product fetching and error handling.

## 2026-12-28 — Product fetching strategy

- **Did:** Selected useEffect with a separate API service.
- **Options considered:** React Router Loaders or useEffect with an API service.
- **Decision & justification:** Chose useEffect because it keeps loading and error states close to the product catalog and makes retry functionality straightforward.
- **Concepts explained:** API services, useEffect, loading/error states.
- **TODO:** Implement product fetching and retry handling.

## 2026-12-28 — Context vs Store

- **Did:** Assigned theme management to React Context and cart management to Zustand.
- **Options considered:** Using Context or a global store for application state.
- **Decision & justification:** Chose Context for theme because it changes infrequently and affects the entire UI. Chose Zustand for cart because it changes frequently and benefits from selective subscriptions.
- **Concepts explained:** Context propagation, selective subscriptions, global state.
- **TODO:** Implement Theme Context and Zustand cart store.

## 2026-12-28 — Cart add behavior

- **Did:** Defined repeated product addition behavior.
- **Options considered:** Increment quantity or ignore repeated additions.
- **Decision & justification:** Chose incrementing quantity because the same product should appear as one cart item with an increased quantity instead of multiple duplicate entries.
- **Concepts explained:** Cart item identity, quantity updates.
- **TODO:** Implement cart actions and selectors.

## 2026-12-28 — Zero quantity behavior

- **Did:** Defined automatic cart item removal when quantity reaches zero.
- **Options considered:** Keep quantity at 1 or remove the item at 0.
- **Decision & justification:** Chose automatic removal because it is simpler and more intuitive for the user.
- **Concepts explained:** Cart item lifecycle, quantity updates.
- **TODO:** Implement cart actions and selectors.

## 2026-12-28 — Product and cart types

- **Did:** Created ProductRating, Product and CartItem TypeScript interfaces.
- **Options considered:** Separate product and cart types, with CartItem extending Product.
- **Decision & justification:** Used a full product object with an additional quantity property to retain all product information inside the cart.
- **Concepts explained:** TypeScript interfaces, interface extension, API data structure.
- **TODO:** Use these types in the API service and cart store.

## 2026-12-28 — Zustand cart store implementation

- **Did:** Implemented the Zustand cart store with addItem, removeItem, updateQuantity and clearCart actions.
- **Options considered:** Immutable state updates, Zustand persist middleware, partialize and derived selectors.
- **Decision & justification:** Used Zustand persist to save cart items in localStorage, immutable updates to manage cart contents, and selectors to calculate item count and total price without duplicating state.
- **Concepts explained:** Zustand create, set, persist, partialize, selectors, immutable updates.
- **TODO:** Add unit tests for cart actions, selectors and persistence.

## 2026-12-28 — Cart store unit tests

- **Did:** Added 10 unit tests covering cart actions, selectors and localStorage persistence.
- **Options considered:** Tested state updates, derived values and persistence independently.
- **Decision & justification:** Used Vitest to verify cart behavior and ensure store logic works correctly.
- **Concepts explained:** Unit testing, test isolation, localStorage mocking and rehydration.
- **TODO:** Implement product API service and catalog.

## 2026-12-29 — FakeStore API service

- **Did:** Implemented fetchProducts for retrieving products from FakeStore API.
- **Options considered:** Trust API response types or validate external data at runtime.
- **Decision & justification:** Added a runtime type guard to validate product data before returning it as Product[]. This prevents invalid API responses from entering the application.
- **Concepts explained:** Fetch API, HTTP errors, unknown, runtime validation, Type Guards.
- **TODO:** Add API service tests and implement the product catalog.

## 2026-12-29 — Product API testing strategy

- **Did:** Selected the testing approach for the FakeStore API service.
- **Options considered:** Built-in Vitest fetch mocks (`vi.stubGlobal`, `vi.fn`) with native Response objects or MSW for network request interception.
- **Decision & justification:** Chose built-in Vitest mocks because the service makes one GET request and three scenarios can be tested in a small file without additional dependencies. Native Response objects provide realistic behavior for HTTP status checks and JSON parsing.
- **Concepts explained:** Fetch mocking, global stubs, Response, HTTP status codes, JSON parsing.
- **TODO:** Add tests for successful requests, HTTP errors and invalid response data.

## 2026-12-29 — Product API service tests

- **Did:** Added three unit tests for fetchProducts: successful response, HTTP error and invalid response data.
- **Options considered:** Native Response objects with Vitest fetch mocks.
- **Decision & justification:** Used native Response objects because they provide realistic HTTP status and JSON behavior without additional dependencies.
- **Concepts explained:** vi.fn, vi.stubGlobal, Response, HTTP errors, test cleanup.
- **TODO:** Connect the product API service to the catalog and implement loading, error and retry states.

## 2026-12-29 — Product loading hook

- **Did:** Selected a dedicated useProducts hook for product loading.
- **Options considered:** Manage loading in Catalog, create a reusable hook, or manage it in App.
- **Decision & justification:** Chose a separate hook to keep fetching, loading, error, retry and request cancellation outside UI components. Since CartItem stores the complete Product object, the catalog and cart do not need to share product data through Outlet context.
- **Concepts explained:** Custom hooks, separation of concerns, AbortController, React Router Outlet context.
- **TODO:** Implement useProducts and connect it to the catalog.

## 2026-12-29 — Product loading retry mechanism

- **Did:** Selected a state-based retry mechanism for useProducts.
- **Options considered:** A useState counter triggering useEffect or a separate loading function with useRef for AbortController management.
- **Decision & justification:** Chose a useState counter because it keeps the request lifecycle and AbortController cleanup inside one useEffect without manually synchronizing multiple request entry points.
- **Concepts explained:** useState, useEffect dependencies, effect cleanup, AbortController, request cancellation.
- **TODO:** Add AbortSignal support to the API service and implement the useProducts hook.

## 2026-12-29 — Abortable product API requests

- **Did:** Added AbortSignal support to fetchProducts and updated API service tests.
- **Options considered:** Keep requests non-cancellable or pass AbortSignal to the Fetch API.
- **Decision & justification:** Added a required AbortSignal parameter so the useProducts hook can cancel outdated requests during cleanup.
- **Concepts explained:** AbortController, AbortSignal, fetch options, runtime type guards, unknown.
- **TODO:** Implement useProducts with loading, error, retry and request cancellation.

## 2026-12-29 — Catalog component structure

- **Did:** Selected a two-component architecture: CatalogPage and ProductCard.
- **Options considered:** Two components or three components with a separate ProductGrid.
- **Decision & justification:** Chose two components because extracting the current simple map and CSS grid would add abstraction without meaningful independent functionality.
- **Concepts explained:** Component responsibilities, composition, props.
- **TODO:** Define ProductCard props and implement the catalog.

## 2026-12-29 — Product card cart interaction

- **Did:** Selected callback props for communication between CatalogPage and ProductCard.
- **Options considered:** Pass an onAddToCart callback through props or connect ProductCard directly to Zustand.
- **Decision & justification:** Chose callback props because ProductCard remains a presentational component, is easier to test independently and does not depend on Zustand. CatalogPage subscribes only to the stable addItem action.
- **Concepts explained:** Props, callback functions, presentational components, Zustand selectors.
- **TODO:** Implement ProductCard and connect it to CatalogPage.

## 2026-12-29 — ProductCard component and tests

- **Did:** Implemented ProductCard with product information, image, rating and Add to cart callback. Added three component tests.
- **Options considered:** Tested product rendering, image accessibility and user interaction independently.
- **Decision & justification:** Kept ProductCard independent of Zustand and tested its public props and callback behavior.
- **Concepts explained:** React props, callback functions, semantic HTML, accessible queries, userEvent.
- **TODO:** Implement CatalogPage and connect products to the cart store.

## 2026-12-29 — React Router mode

- **Did:** Selected Declarative Mode for React Router.
- **Options considered:** Declarative Mode with JSX routes or Data Mode with route objects.
- **Decision & justification:** Chose Declarative Mode because product loading is already handled by useProducts and the application only needs simple client-side navigation between a few pages.
- **Concepts explained:** BrowserRouter, Routes, Route, nested routes, MemoryRouter.
- **TODO:** Configure the router and shared Layout.

## 2026-12-29 — Declarative routing implementation

- **Did:** Installed React Router and configured BrowserRouter, Layout, Outlet, root catalog route and Not Found route.
- **Options considered:** JSX-based Declarative Mode and Data Mode with route objects.
- **Decision & justification:** Chose Declarative Mode for straightforward navigation between a small number of pages without route loaders.
- **Concepts explained:** BrowserRouter, MemoryRouter, Routes, Route, Outlet, nested routes.
- **TODO:** Implement CatalogPage with product loading and cart integration.

## 2026-12-29 — CatalogPage implementation and tests

- **Did:** Connected useProducts, ProductCard and Zustand addItem in CatalogPage. Added five component tests.
- **Options considered:** Mock product loading while keeping the real Zustand store for integration testing.
- **Decision & justification:** Mocked useProducts to test catalog states independently and used the real cart store to verify product addition.
- **Concepts explained:** Component integration testing, mocked hooks, partial mock state, Zustand getState, userEvent.
- **TODO:** Implement cart page and shared cart navigation.

## 2026-12-29 — Cart component architecture

- **Did:** Selected CartPage and CartItemRow as the cart component structure.
- **Options considered:** A single CartPage or a separate CartItemRow component.
- **Decision & justification:** Chose CartItemRow because each cart row contains independent UI logic for product details, quantity controls and removal. The child component receives data and callbacks through props without depending on Zustand.
- **Concepts explained:** Component composition, presentational components, callback props.
- **TODO:** Define CartItemRow props and implement cart functionality.

## 2026-12-29 — CartItemRow callback interface

- **Did:** Selected a single onQuantityChange callback for cart quantity controls.
- **Options considered:** Separate increase/decrease callbacks or one callback accepting productId and the new quantity.
- **Decision & justification:** Chose one callback because it matches the existing Zustand updateQuantity action directly and avoids duplicating quantity update logic.
- **Concepts explained:** Callback props, component composition, Zustand actions.
- **TODO:** Implement CartItemRow and its component tests.

## 2026-12-29 — CartItemRow component and tests

- **Did:** Implemented CartItemRow with product information, quantity controls and removal callback. Added four component tests.
- **Options considered:** Tested rendering, quantity changes and removal independently.
- **Decision & justification:** Kept CartItemRow independent of Zustand and passed actions through callback props.
- **Concepts explained:** Callback props, component testing, userEvent, accessible button names.
- **TODO:** Implement CartPage and cart summary.

## 2026-12-29 — CartPage Zustand subscriptions

- **Did:** Selected separate Zustand selectors for CartPage.
- **Options considered:** Individual selectors or one object selector with useShallow.
- **Decision & justification:** Chose separate selectors because they are straightforward for five values, reuse existing selectors and require no additional imports.
- **Concepts explained:** Zustand selectors, selective subscriptions, derived state.
- **TODO:** Implement CartPage and connect cart actions.

## 2026-12-29 — CartPage implementation and tests

- **Did:** Implemented CartPage with empty state, cart items, quantity updates, removal and calculated totals. Added five integration tests.
- **Options considered:** Individual Zustand selectors or useShallow object selector.
- **Decision & justification:** Chose individual selectors to reuse existing store selectors and keep subscriptions straightforward.
- **Concepts explained:** Zustand selectors, derived state, MemoryRouter, integration testing.
- **TODO:** Add cart navigation and persistent cart summary to Layout.

## 2026-12-29 — CartSummary component architecture

- **Did:** Selected a separate CartSummary component for persistent cart information in Layout.
- **Options considered:** Keep cart summary inside Layout or extract it into a separate component.
- **Decision & justification:** Chose a separate component to isolate Zustand subscriptions and prevent Layout from subscribing directly to frequently changing cart state.
- **Concepts explained:** Component composition, selective subscriptions, Zustand selectors, render isolation.
- **TODO:** Implement CartSummary and integrate it into Layout.

## 2026-12-29 — Theme Context API and persistence

- **Did:** Defined the Theme Context API and initial theme behavior.
- **Options considered:** A theme union with toggleTheme or isDark with toggleTheme; persist the theme in localStorage or reset it on reload.
- **Decision & justification:** Chose theme as 'light' | 'dark' with toggleTheme and no localStorage persistence. This keeps the Context focused on theme state and avoids adding unnecessary persistence logic.
- **Concepts explained:** React Context, context value, Provider, useContext, state initialization.
- **TODO:** Define the context file structure and implement the ThemeProvider and theme toggle.

## 2026-12-29 — Theme Context file structure

- **Did:** Selected a single module for Theme Context implementation.
- **Options considered:** One file containing context, provider, types and custom hook, or separate modules.
- **Decision & justification:** Chose one file because the theme context logic is small and closely related. Keeping it together makes the implementation easier to read, import and maintain.
- **Concepts explained:** Module structure, component composition, custom hooks, React Context.
- **TODO:** Implement ThemeContext, ThemeProvider and useTheme.

## 2026-12-29 — Theme Context missing Provider handling

- **Did:** Defined error handling for Theme Context consumers outside ThemeProvider.
- **Options considered:** A null initial context value with an explicit error or a default object with a no-op toggleTheme function.
- **Decision & justification:** Chose null and an explicit error because a missing Provider is a configuration bug that should be detected immediately instead of silently disabling theme switching.
- **Concepts explained:** createContext, useContext, fail-fast error handling, null checks.
- **TODO:** Implement ThemeContext, ThemeProvider and useTheme.

## 2026-12-29 — Theme DOM synchronization

- **Did:** Selected the global theme application mechanism.
- **Options considered:** Synchronize the document HTML attribute through useEffect or pass the theme attribute declaratively through Layout.
- **Decision & justification:** Chose useEffect with data-theme on document.documentElement because the theme should affect the entire HTML document, while ThemeProvider should own both theme state and DOM synchronization.
- **Concepts explained:** useEffect, effect dependencies, document.documentElement, DOM attributes, separation of concerns.
- **TODO:** Implement ThemeProvider and useTheme.

## 2026-12-29 — ThemeProvider application integration

- **Did:** Selected the application entry point for ThemeProvider.
- **Options considered:** Register ThemeProvider in main.tsx or App.tsx.
- **Decision & justification:** Chose main.tsx because it already contains BrowserRouter and serves as the central entry point for global application providers. App.tsx remains focused on routing and page composition.
- **Concepts explained:** Provider composition, application entry point, separation of concerns.
- **TODO:** Connect ThemeProvider and add the theme toggle to Layout.

## 2026-12-29 — ThemeToggle component architecture

- **Did:** Selected a separate ThemeToggle component.
- **Options considered:** Place the toggle directly in Layout or extract it into ThemeToggle.tsx.
- **Decision & justification:** Chose a separate component because it isolates the Theme Context subscription and keeps Layout focused on page composition.
- **Concepts explained:** Context consumers, component composition, selective subscriptions, render isolation.
- **TODO:** Implement ThemeToggle and integrate it into Layout.

## 2026-12-29 — Theme CSS organization

- **Did:** Selected separate CSS rule sets for light and dark themes.
- **Options considered:** Shared CSS variables with theme overrides or separate theme-specific CSS rules.
- **Decision & justification:** Chose separate theme-specific rules because I want each theme to have its own colors and visual appearance so that both look polished and consistent.
- **Concepts explained:** CSS selectors, data attributes, cascade, theme-specific styling.
- **TODO:** Implement light and dark theme styles.

## 2026-12-29 — Premium design direction and CSS structure

- **Did:** Selected the stylesheet organization and visual direction for the Mini-shop.
- **Options considered:** A single styles.css file or a styles directory with multiple files; Modern, Natural or Premium visual direction.
- **Decision & justification:** Chose one CSS file because it is simpler to maintain. Chose Premium because I want the shop to have a polished and distinctive visual appearance.
- **Concepts explained:** CSS organization, visual hierarchy, theme-specific styling, responsive design.
- **TODO:** Define the premium color palette and implement the global styles.

## 2026-12-29 — Midnight and Silver color palette

- **Did:** Selected the color palette for the Premium Mini Shop.
- **Options considered:** Obsidian & Champagne, Midnight & Silver, Espresso & Copper.
- **Decision & justification:** Chose Midnight & Silver because its cool navy, silver and white colors create a modern premium appearance.
- **Concepts explained:** Color palette, contrast, visual hierarchy.
- **TODO:** Apply the palette to both themes.

## 2026-12-29 — Component CSS class strategy

- **Did:** Selected custom CSS classes for component styling.
- **Options considered:** Semantic HTML selectors or dedicated component classes.
- **Decision & justification:** Chose custom classes because the same HTML elements serve different purposes across components. Dedicated classes prevent conflicting styles and fragile nested selectors.
- **Concepts explained:** CSS selectors, class naming, semantic HTML, style isolation.
- **TODO:** Add component classes and implement styles.css.

## 2026-12-29 — Compact Premium content width

- **Did:** Selected the maximum content width for the application.
- **Options considered:** Compact Premium (1200px) or Spacious Premium (1440px).
- **Decision & justification:** Chose 1200px because it keeps the product catalog balanced, makes cart rows easier to scan and preserves comfortable side margins on typical laptops.
- **Concepts explained:** CSS max-width, centered containers, responsive spacing.
- **TODO:** Implement global layout styles.

### Theme Context testing strategy

- Use React Testing Library with a small consumer component.
- Cover the default light theme, theme toggling, document data-theme attribute, and useTheme outside ThemeProvider.
- Prefer testing observable behavior instead of implementation details.

### Playwright E2E test organization

- Keep the existing smoke test in `example.spec.ts`.
- Add user journey tests in a separate `shop.spec.ts`.
- Mock the FakeStore API with Playwright `page.route()` for deterministic tests.
- Cover catalog, cart operations, persistence, theme switching, and not-found routing.

- Update the starter smoke test to verify an existing accessible navigation link instead of an outdated template heading.

## 2026-12-29 — Deployment platform

- **Did:** Selected GitHub Pages for deployment.
- **Options considered:** GitHub Pages, Netlify and Vercel.
- **Decision & justification:** Chose GitHub Pages because I am already familiar with it and have experience with its deployment workflow.
- **Concepts explained:** Static hosting, Vite base path, GitHub Actions deployment.
- **TODO:** Configure deployment workflow and publish the Mini Shop.

## 2026-12-29 — GitHub Pages deployment structure

- **Did:** Selected a combined GitHub Pages deployment for Task 2 and Task 3.
- **Options considered:** Replace the existing deployment or preserve both applications under separate paths.
- **Decision & justification:** Chose separate paths because I want both projects to remain available as separate websites.
- **Concepts explained:** GitHub Pages artifacts, Vite base paths, SPA basename, multi-app deployment.
- **TODO:** Configure the combined deployment workflow and publish both applications.
