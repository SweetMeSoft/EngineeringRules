---
trigger: manual
---

# Git Commit Rules

## Staging and commit safety

- Commit each advance as soon as it is finished and checked, without waiting for Erick to ask. The history must show how the work progressed.
- Make one commit per topic. Stage by path only the files of that topic, and leave out changes made by Erick or by other sessions.
- Do not unstage, reset, or remove files that Erick staged. If the index already holds his changes, commit only your own paths with `git commit -- <paths>`.
- Do not use `git reset` or `git rm` to change staging unless Erick explicitly asks.

## Review staged changes

Before creating a commit, inspect both `git diff --cached` and `git diff --cached --summary`.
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
