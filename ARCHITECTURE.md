# Nexagile Application Architecture

This document serves as the official architecture guide and folder structure layout for the Nexagile application. It has been structured for optimal maintainability, scalability, and clean code separation.

## Core Architectural Principles

1. **Separation of Concerns**: UI rendering, global state, backend models, and page-specific data belong in distinct areas.
2. **Feature-Based Pages**: Operations like `Analytics`, `Quality`, and `SupplyChain` strictly map to standalone folders mapping to individual core competencies of the business.
3. **Model Decoupling**: Static data models and initial array mock behaviors are extracted away from UI elements into discrete `.data.js` files per feature.
4. **Global Utilities**: Any common layouts, contextual hooks, and shared global modals map into the root `./src/components/`, ensuring local scopes inside Pages remain pristine.

## Directory Tree Breakdown

### `/src` (Root Directory)
The heart of the React source code.

* `App.jsx` / `main.jsx`
  The root configuration layer initializing React context boundaries and React Router capabilities.

### `/src/components` (Global Components)
Universal hooks and UI blocks that are re-used heavily.
* `/common` -> Helper tools like `FilterButton` and `SearchFilter`.
* `/layout` -> Structural page frames defining headers, active sidebars, and CSS base grids.
* `/modals` -> Shared global overlay systems like the operational Shopping Cart (`CartModal.jsx`).
  * `/forms` -> Specific, pure CRUD field definitions linked dynamically to backend systems. Highly decoupled so they can easily be extended globally without altering Page logics.

### `/src/context` (State Manager)
Unified React Context stores enabling simple prop-drilling avoidance.
* `AuthContext` -> User session authentication flows.
* `CrudContext` -> Application-wide CRUD execution interceptor processing items, dynamically launching the `CrudModal`, injecting form bodies seamlessly.

### `/src/pages` (Feature Core)
The business logic modules grouping route endpoints. Each sub-folder acts as an independent application micro-interface. E.g., `Quality` explicitly manages Quality capabilities.

#### Internal Structure of a Feature folder (Example: `/Analytics/`)
```
/Analytics
  |- Analytics.jsx         (Main logic rendering the central component structure and controlling local generic state).
  |- data.js               (Static models extracted cleanly: initial table states, hardcoded lookup dictionaries, definitions for active tabs context).
  |- /components
      |- ExpandMatrixModal.jsx  (Domain-specific modals only needed by Analytics and highly specific visual tools built entirely separated from the unified `/src/components`).
      |- ScrapDetailsModal.jsx 
```

### Why Data is in `data.js` rather than inside `.jsx`?
When `.jsx` files have giant 300-line embedded arrays of JSON objects defining tables, readability suffers and finding React variables becomes tedious. By shipping these "Database Model mock arrays" to a `./data.js` module:
- Modifying values is seamless.
- The React page solely focuses on hooks, UX, and JSX rendering.
- When an API is ready to hook up later, simply replacing the `data.js` reference with a unified `useEffect` fetch request instantly converts the application into full-stack seamlessly.

## Global Header Notifications
Notifications are securely encapsulated inside the overarching `<Header />` layout logic and natively support interactive unread counts, dynamic reading mechanisms, deleting, and robust empty state behaviors.
