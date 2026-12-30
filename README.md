# SweetMeSoft Engineering Rules

Canonical source for engineering guidance used across SweetMeSoft projects.

## Rule modules

| Module | Use when |
| --- | --- |
| `dotnet-backend-rules.md` | Editing a .NET backend |
| `mobile-kmp-rules.md` | Editing a Kotlin Multiplatform mobile app |
| `mobile-store-release-rules.md` | Preparing or publishing a `MobileApp` release to Google Play or the App Store |
| `sql-database-rules.md` | Designing SQL schemas or EF Core data access |
| `firestore-rules.md` | Designing Firestore collections or queries |
| `firebase-functions-rules.md` | Editing Firebase Cloud Functions or seed scripts |
| `angular-rules.md` | Editing an Angular frontend |
| `angular-translation-rules.md` | Editing Angular translation resources |
| `nextjs-rules.md` | Editing a Next.js frontend |
| `astro-rules.md` | Editing an Astro frontend |
| `modern-web-guidance.md` | Any frontend work involving HTML, CSS, browser APIs, accessibility, performance, or user interaction |
| `readme-rules.md` | Editing a project README |
| `git-rules.md` | Any work that changes files; it defines when and how to commit |
| `credentials-rules.md` | Any work that adds, reads, stores, rotates, or handles credentials and secrets |

Apply only the modules relevant to the project and files being changed. Project-specific instructions may add detail; resolve conflicts in favor of the more specific project guidance unless it would violate company policy.

Always apply `credentials-rules.md` and `git-rules.md` in every project, whatever files are being changed.

For frontend work, always apply `modern-web-guidance.md` together with the relevant framework module. This also applies to Angular work; framework-specific rules do not replace browser-platform guidance.

## Use in a project

Add this repository as a Git submodule at `.sweetmesoft-rules`. In the project's `AGENTS.md`, identify the applicable modules and ask coding agents to read them before editing. Keep project-specific instructions in the project repository.

## Update rules in a project

After pushing a rules change to `main`, run these commands in each project:

```powershell
git pull
git submodule update --remote -- .sweetmesoft-rules
```

The second command checks out the latest rules locally. The project will show the submodule pointer as modified; leave it uncommitted unless you intend to publish that version for everyone using the project.
