---
trigger: always_on
---

# Credentials and Secrets Rules

## Source of truth

- Store every secret in the SweetMeSoft Infisical instance at `https://secrets.sweetmesoft.com`.
- Create one Infisical project per product, with the environments `dev`, `qa`, and `prod`.
- Name each secret after its configuration path, with `__` as the section separator. For example, `HeyGen__ApiKey` maps to `HeyGen:ApiKey`.
- A secret is any value that grants access or proves identity:
  - API keys, client secrets, access and refresh tokens
  - passwords
  - connection strings that contain credentials
  - webhook signing and verification secrets
  - private keys and service account files
- Public identifiers are not secrets and stay in committed configuration. These include client IDs, publishable keys, project IDs, and URLs.

## Never commit secrets

- Do not put secret values in committed files. This covers:
  - `appsettings*.json`, `.env` files, and source code
  - client-side code, tests, and seed scripts
  - documentation, comments, and examples
- Committed configuration keeps the key with an empty value (`"ApiKey": ""`), so the expected shape stays documented.
- Every file that holds a real secret on disk must be git-ignored before it is created. Verify this with `git check-ignore <path>`.
- Do not commit credential files such as service account JSON files, `.pfx` and `.pem` files, or keystores.
  - Store their content in Infisical, or keep them outside the repository.
  - Reference them by path only.

## How applications read secrets

- **.NET APIs:**
  - Load secrets with the Infisical configuration provider at startup, which refreshes them periodically and keeps an encrypted cache.
  - The provider authenticates with a machine identity. Its credentials live in the git-ignored `appsettings.Secrets.json`, which is published with the app.
  - The Infisical environment follows `ASPNETCORE_ENVIRONMENT`: `Development` reads `dev`, `QA` reads `qa`, `Production` reads `prod`.
  - Precedence, lowest to highest: `appsettings*.json`, `appsettings.Secrets.json`, Infisical, environment variables.
- **Firebase Functions:** bind secrets with `defineSecret`. Do not read them from committed config or `.env` files.
- **n8n:** keep secrets in n8n credentials, never in node parameters, Code nodes, or workflow JSON.
- **Frontends and mobile apps:** never embed secrets. Only public keys may ship to clients. Anything privileged goes through a backend.
- Read secrets through the configuration system. Do not hardcode fallbacks or default values for them.

## Machine identities and access

- Use one machine identity per application, with Universal Auth and the read-only `Viewer` role. Never run an application with a personal account.
- Keep a machine identity's client secret only in the application's git-ignored secrets file or in the host's environment variables.
- Infisical admin accounts must use two-factor authentication. Keep public signup disabled.
- Back up the Infisical encryption key and database. Without the encryption key, the stored secrets cannot be recovered.

## Environment separation

- `prod` secrets are used only by production.
- `qa` and `dev` use sandbox or test credentials and non-production databases. This matters most for payment providers, messaging channels, and anything that can charge money or contact real users.
- Do not copy production secrets into lower environments, except temporarily while migrating. Replace them afterwards.

## Handling secrets as an engineer or agent

- Never print, log, echo, or return secret values.
  - When checking configuration, report only key names, counts, lengths, or whether two values match.
  - Mask secrets in logs and error messages.
- Never paste secrets into chat, issues, pull requests, commit messages, tickets, or shared documents.
- Never put secrets in URLs or query strings. Send them in headers or request bodies.
- Write temporary export files (for example, `.env` files for an import) outside the repository, and delete them right after use.
- Do not enter credentials into third-party sites or forms on someone's behalf. The owner of the account does that.

## Adding, rotating, and removing secrets

- **To add a secret:**
  1. Add the key with an empty value to committed configuration.
  2. Add the value in Infisical for every environment that needs it.
  3. Document the key in the project's infrastructure notes.
- **To rotate a secret:**
  1. Issue the new value at the provider.
  2. Update it in Infisical.
  3. Confirm the applications picked it up after the refresh interval.
  4. Revoke the old value.
  No redeploy is needed.
- **If a secret leaks** (it was committed, logged, shared, or pasted anywhere outside Infisical):
  1. Rotate it at the provider immediately.
  2. Then clean up the source.
  Rewriting Git history does not undo the exposure.
- **To remove a secret,** delete it from Infisical only after no deployed version reads it.
