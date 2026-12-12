# SweetMeSoft Engineering Rules

Canonical source for the engineering guidance used across SweetMeSoft projects.

## Rule modules

| Module | Use when |
| --- | --- |
| `dotnet-backend-rules.md` | Editing a .NET backend |
| `mobile-kmp-rules.md` | Editing a Kotlin Multiplatform mobile app |
| `sql-database-rules.md` | Designing SQL schemas or EF Core data access |
| `firestore-rules.md` | Designing Firestore collections or queries |
| `firebase-functions-rules.md` | Editing Firebase Cloud Functions or seed scripts |
| `angular-rules.md` | Editing an Angular frontend |
| `angular-translation-rules.md` | Editing Angular translation resources |
| `readme-rules.md` | Editing a project README |

Apply only the modules relevant to the project and files being changed. Project-specific instructions may add detail; resolve conflicts in favor of the more specific project guidance unless it would violate company policy.

## Use in a project

Add this repository as a Git submodule:

```powershell
git submodule add https://github.com/SweetMeSoft/EngineeringRules.git .sweetmesoft-rules
```

In the project's `AGENTS.md`, identify which modules apply and ask coding agents to read those files before editing. Avoid copying the rule text into project repositories.

## Updating rules

Edit and review the canonical files here, then commit and push them. From this repository, update all local project references with:

```powershell
.\update-all-projects.ps1
```

The script pulls the central repository and updates each project's submodule reference. It leaves project changes uncommitted so each project can be reviewed before publishing. Clone projects with `--recurse-submodules` to fetch the rule files.
