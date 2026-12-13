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

Edit and review the canonical files under `rules/`, then commit and push them to `main`. The GitHub Actions workflow opens a pull request in each listed consumer repository to advance its `.sweetmesoft-rules` submodule pointer. It skips repositories whose default branch does not yet contain that submodule or is already current.

The consumer list is maintained in `consumers.json`. To add a project, add its GitHub owner and repository name there after the project has the `.sweetmesoft-rules` submodule on its default branch.

The workflow requires fine-grained GitHub tokens stored as Actions repository secrets in `EngineeringRules`: `RULES_SYNC_TOKEN_SWEETMESOFT`, `RULES_SYNC_TOKEN_ERICKVELASCO11`, `RULES_SYNC_TOKEN_TECNOCOMINGENIERIA`, and `RULES_SYNC_TOKEN_CTCMAINTENANCE`. Each token must be limited to the listed consumer repositories under that owner, with `Contents: read and write` and `Pull requests: read and write`. No editor or local script is involved. Review and merge each generated PR to publish the new submodule pointer in that project.

New project clones should use `git clone --recurse-submodules` to fetch the rule files.
