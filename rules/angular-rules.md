---
trigger: glob
globs: Frontend/**/*.*
---

## Version: 1.03

# Frontend Project Rules

For all UI, browser API, accessibility, and frontend performance work, also read and follow `modern-web-guidance.md`.

## Directory Structure
- `public/assets` -> images
- `src/app/` -> base project
- `./services` -> services
- `./i18n` -> translations (Needed if more than one language translations is required)
- `./directives` -> directives
- `./pipes` -> pipes
- `./guards` -> guards
- `./models` -> models (Separated into subdirectories: `firestore`, `requests`, `responses`, `common`. One model per file).
- `./components` -> reusable components (`./components/{component}/{component}.component.{html|css|ts}`)
- `./pages` -> pages (`./pages/{page}/{page}.component.{html|css|ts}`)
- `./pages/{page}/{child}/{child}.component.{html|css|ts}` -> child components of a page

## Core Principles
- Check if project builds successfully with `npm run build:all`.
- Use Tailwind classes for styles, prioritizing dark and light themes.
- Avoid custom CSS.
- Use Lucide icons for Standalone components.
- Use SweetControls for UI controls, following the "SweetControls" section below. Do not use PrimeNG or add it to a project.
- Use `CoreDialogService` for confirmation/alert prompts and a shared dialog component around the native `<dialog class="sc-dialog">` for structured form modals. Use SweetControls drawers for side panels. Never build ad-hoc raw `<div class="fixed inset-0">` modal overlays.
- Use `cachedImage` pipe for image loading. (Note: Currently a structural placeholder returning the URL directly; designed to be extended to implement client-side caching of static assets using CacheStorage, Service Workers, or blob loading as needed).
- Use `BaseApiService` for all HTTP services to ensure consistent authentication and URL handling.
- For translations check `angular-translation-rules.md`.

## SweetControls
- Install `@sweetmesoft/sweetcontrols` from [its repository](https://github.com/SweetMeSoft/SweetControls), pinned to a commit. Its README documents every control.
- With Tailwind CSS 4, declare the layer order first in `styles.css` so utilities can override the controls: `@layer theme, base, sweetcontrols, components, utilities;`. Then import `tailwindcss` and `@sweetmesoft/sweetcontrols/all.css`.
- Keep native elements and add the library classes to them: `sc-input` for text, number, and date inputs, `sc-select` for native selects, and `sc-table` for tables. Never leave unstyled inputs on a page.
- Wrap form fields in `<div class="sc-float" data-variant="in">`, with the `sc-label` label after the control and `placeholder=" "` on text inputs. Give filters without a visible label an `aria-label`.
- Bind select options with `[ngValue]` so numbers and `null` keep their type.
- Use the library modules, such as `enhanceCombobox`, only when a native control is not enough. Call `destroy()` when the component is destroyed.
- If the library lacks something or has a bug, report it in its repository and keep any local workaround small.
- A project that still uses PrimeNG must not add new PrimeNG code. Migrate complete screens instead of mixing both libraries in one screen.

## Code Organization
- Follow Angular style guide conventions.
- Use barrel exports (`index.ts`) for clean imports.
- Organize files by feature, not by file type.
- Keep components focused and single-purpose.
- NEVER duplicate code functionality across components.
- ALWAYS extract common functionality into shared services.
- Avoid copy-pasting code between components.

## Naming Conventions
- File names: `kebab-case`
- Class names: `PascalCase`
- Variables and functions: `camelCase`
- Constants: `UPPER_SNAKE_CASE`

## Import Organization
- Group imports: Angular core, third-party, application modules.
- Use absolute paths for imports when configured.
- Avoid circular dependencies.

## Color Palette Rules
- ALWAYS theme SweetControls through its `--sc-*` tokens in `styles.css`, such as `--sc-accent` and `--sc-font`. Set `data-sc-theme` on `<html>` to `light`, `dark`, or `system`.
- NEVER use purple or other unauthorized random/weird colors.
- STRICTLY adhere to the following color semantics:
  - **primary-color**: Use exclusively for main controls and main icons.
  - **secondary-color**: Use for accent controls and secondary elements.
  - **green**: Use exclusively for success indicators and success-related messages.
  - **yellow**: Use exclusively for warnings.
  - **red**: Use exclusively for danger zone actions, errors, and critical warnings.
