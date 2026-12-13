---
trigger: manual
---

# Git Commit Rules

## Staging and commit safety

- Do not stage, unstage, reset, or remove files from the Git index. Do not use `git add`, `git reset`, or `git rm` to change staging unless Erick explicitly asks.
- Create a commit only when Erick explicitly requests one.
- When asked to commit, commit only the changes already staged by Erick.

## Review staged changes

Before creating an explicitly requested commit, inspect both `git diff --cached` and `git diff --cached --summary`.
Analyze the staged changes in detail, including additions and deletions. Do not alter the index while reviewing.

## Commit message

Use Conventional Commits with a descriptive body:

`<type>(<scope>): <short lowercase summary>`

- Use only `feat`, `fix`, `docs`, `refactor`, or `chore` as the type.
- Keep the summary specific, technical, and lowercase.
- Describe important changes in concise bullets. Group files that changed for the same reason instead of listing each file separately.
- If the commit covers different types of work, separate the descriptions by type.
- Avoid vague summaries such as “update code,” “fix bugs,” or “changes.”

When asked to prepare a commit message, return only the plain text message, without quotes or a Markdown code block.
