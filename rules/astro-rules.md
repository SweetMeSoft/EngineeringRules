# Astro Project Rules

Use these rules for Astro applications. Also follow `modern-web-guidance.md` for frontend UI and browser behavior, and respect any more specific rules in the project.

## Project conventions

- First identify the installed Astro version, configured output mode, adapter, integrations, and existing project structure. Follow the repository's conventions and version-specific Astro documentation; do not change output mode or adapter as part of unrelated work.
- Keep pages and components in the locations and formats already used by the project. Prefer `.astro` components for markup rendered by Astro and reuse existing framework integrations where interactive framework components are needed.
- Avoid adding client-side JavaScript or dependencies for behavior the browser or Astro already provides.

## Rendering and islands

- Astro components render on the server/build side and do not ship their component JavaScript to the browser by default. Preserve this server-first behavior for static content.
- Hydrate a framework component only when it needs client-side interactivity, and choose the least eager `client:*` directive that satisfies the user experience. Use visibility- or interaction-based hydration when appropriate; do not default every island to `client:load`.
- Keep browser-only APIs inside hydrated components or client-side scripts. Do not assume `window` or `document` exists during build or server rendering.
- Use server islands or other dynamic rendering features only when the installed version, output mode, and adapter support the requirement. Verify caching, privacy, and fallback behavior before introducing them.

## Content, assets, and security

- Use the project's established content model. For local structured content, use Astro content collections and schemas when appropriate; use loaders and query APIs supported by the installed version.
- Use Astro's asset pipeline for local image optimization when appropriate, while preserving meaningful alternative text, intrinsic dimensions, and responsive behavior.
- Treat content, URL parameters, and form input as untrusted. Validate and authorize server-side operations, and avoid unsafe HTML insertion. Follow the existing project's security and data-fetching patterns.
- Preserve semantic HTML, accessibility, responsive behavior, and deliberate loading/error states. Apply Modern Web Guidance for the relevant browser capability and compatibility fallbacks.

## Documentation

For version-sensitive behavior, consult the installed package's documentation (if present) and the current official [Astro documentation](https://docs.astro.build/), especially [islands](https://docs.astro.build/en/concepts/islands/) and [content collections](https://docs.astro.build/en/guides/content-collections/). Verify integrations, client directives, output modes, adapters, and loaders before using them.
