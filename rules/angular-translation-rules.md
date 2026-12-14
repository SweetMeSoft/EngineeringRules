---
trigger: glob
globs: Frontend/**/*.*
---

## Version: 1.01

# Translation Structure

For frontend behavior or UI changes related to translations (such as forms, language selectors, or document metadata), also follow `modern-web-guidance.md`.

Translations are stored in JSON files under:

- `{src_path}/assets/i18n/{module}/{language}.json`

## Principles

- **One Folder Per Module**: Each translation namespace (e.g., `COMMON`, `HEADER`) has its own folder.
- **File Naming**: Use lowercase ISO codes for files (e.g., `en.json`, `es.json`) inside the module folder.
- **Module Registration**: Register new modules in the translation loader configuration (e.g., `transloco-loader.ts` or equivalent).
- **Content Structure**: The JSON file should contain only the keys for that module. Do **not** wrap them in the module name key; the loader handles this automatically.

## Structure Example

Directory: `assets/i18n/header/`

File: `en.json`
```json
{
  "HOME": "Home",
  "PROFILE": "Profile"
}
```

File: `es.json`
```json
{
  "HOME": "Inicio",
  "PROFILE": "Perfil"
}
```

## Top-Level Namespaces (Modules)

Define project-specific namespaces. Standard examples:

- COMMON
- DOCUMENTATION
- HEADER
- LOGIN
- PROFILE
- SIDEBAR
- SETTINGS
- FOOTER
