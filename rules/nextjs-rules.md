# Next.js Project Rules

Use these rules for Next.js applications. Also follow `modern-web-guidance.md` for frontend UI and browser behavior, and respect any more specific rules in the project.

## Project conventions

- First identify the installed Next.js version, the router in use (`app/` or `pages/`), and the repository's existing structure. Follow that version's documentation and local patterns; do not migrate routers as part of an unrelated change.
- Preserve the project's language, styling, validation, data-access, and component conventions. Do not add a dependency when the platform or an existing project utility already provides the needed behavior.
- Follow the file conventions and route structure for the router already in use. Keep route-specific UI close to its route and extract shared UI only when it is reused or has a clear shared responsibility.

## App Router and rendering boundaries

- In the App Router, layouts and pages are Server Components by default. Keep components on the server unless they need state, event handlers, effects, custom client hooks, or browser-only APIs.
- Add `'use client'` only at the smallest practical interactive boundary. Everything imported below that boundary joins the client module graph, so avoid marking a whole page or layout client-side for one interactive control.
- Keep secrets, privileged data access, and server-only dependencies on the server. Pass only the data needed by a Client Component, and never expose credentials through client props or environment variables.
- Keep server and client responsibilities explicit. Do not access `window`, `document`, storage, or other browser globals during server rendering; use an appropriate client boundary and handle hydration consistently.
- In the Pages Router, follow its data-fetching and rendering conventions instead of applying App Router assumptions.

## Data, routes, and user experience

- Use the project's established server data-fetching and mutation patterns. Before changing caching, revalidation, streaming, or rendering behavior, verify the installed Next.js version's current documentation and make the intended freshness and privacy behavior explicit.
- Choose Route Handlers, Server Actions/Functions, or existing API endpoints according to the project's architecture and current framework guidance. Validate untrusted input and enforce authorization on the server for every protected operation.
- Use Next.js navigation and image/font facilities where they fit the task and existing project conventions. Set meaningful page metadata using the router's supported conventions.
- Standardize dialogs and form controls across pages: use a shared dialog/alert service or accessible dialog/drawer primitive (`role="dialog"`, `aria-modal="true"`, focus trap, Escape handling) instead of ad-hoc `<div className="fixed inset-0">` modal overlays, and use standardized shared form field components instead of mixing inconsistent raw `<input>`/`<textarea>`/`<select>` markup across views.
- Represent loading, empty, success, and error states deliberately. Preserve accessible semantics, keyboard use, and responsive behavior; apply Modern Web Guidance for the relevant browser patterns.

## Documentation

When behavior is version-sensitive, consult the installed package's documentation (if present) and the current official [Next.js App Router documentation](https://nextjs.org/docs/app) or [Pages Router documentation](https://nextjs.org/docs/pages). In particular, verify server/client boundaries, data fetching, caching, routing, metadata, and deployment behavior instead of assuming APIs are unchanged.
