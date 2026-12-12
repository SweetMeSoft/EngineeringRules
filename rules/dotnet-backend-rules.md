---
trigger: glob
globs: Backend/**/*.*
---

## Version: 1.06

# .NET Backend Rules

1. **SKILL FIRST**: Always apply SweetMeSoft .NET skill first in dotnet project.
2. **NO INPUT VALIDATION / BADREQUEST IN CONTROLLERS OR SERVICES**: Do NOT write null, empty, length, or parameter presence checks returning `BadRequest(...)` or throwing `ArgumentException(...)` for invalid payload input. Global middleware handle validation and 400 Bad Request responses. Keep controllers and services thin and clean.

## Arch & Layers
- Clean Architecture / N-Layer: Presentation/API (`Facade`), Business/Application (`Business`), Data/Infrastructure (`Data`), Extensions/Utilities/Enums/Helpers (`Common`), ThirdParty pecific Implementations (`Handlers`).
- Business logic in `Business/Services` only.
- No `try...catch` or `ILogger` in Controllers. Global middleware handle errors.
- Async/await for all I/O ops. Suffix async methods with `Async`.
- No generic `object`, `dynamic`, `Dictionary<string, object>` returns in services/controllers. Use concrete DTOs (`Response` models).

## Models & Files
- One class per `.cs` file.
- Request models end `Request` (`../Models/Requests`). Response models end `Response` (`../Models/Responses`).
- Persistence models decorated with `[FirestoreData]` / `[Table]` in `Data`.
- **NO DUAL BINDING ALIASES**: Do NOT create secondary or shadow alias properties or duplicate binding attributes (e.g., dual properties to bind `countries[]` alongside `countries`) in models. Request models must remain clean, canonical, and simple.
- **NO SINGLE-PRIMITIVE BOILERPLATE WRAPPERS**: Do NOT create model classes solely to wrap a single primitive property (e.g., class with only `string Id`, `bool Success`, `string FinalMessage`).
  - Controller inputs: receive primitive directly (`[FromQuery] string id`, `[FromBody] string message`, `[FromRoute] string name`).
  - Controller outputs: return standard `IActionResult` (`Ok()`, `Ok(value)`), primitive directly (`Task<string>`, `Task<bool>`), or use existing shared models.
  - External API JSON: parse single value directly with `JsonDocument`/`JsonElement` or return primitive from handler.

## HTTP Verbs & Routing
- `[HttpGet]` read, `[HttpPost]` create/action, `[HttpPut]` full update, `[HttpPatch]` partial update, `[HttpDelete]` delete.
- Explicit param binding mandatory:
  - `[FromBody]`: Default for DTOs, objects, lists (`POST`/`PUT`/`PATCH`). Client send `application/json`.
  - `[FromForm]`: File uploads (`IFormFile`), multipart only. No complex DTOs without files.
  - `[FromQuery]`: Filters, search, pagination, date ranges in URL query (`GET`).
  - `[FromRoute]`: IDs embedded in URL path (`{id}`).
- **SINGLE CANONICAL ROUTE PER ACTION**: Avoid double paths or alias routes on endpoints (e.g. stacking multiple `[HttpGet("path1")]` and `[HttpGet("path2")]` attributes on a single method). Keep a single canonical route and ensure frontend/clients call that single path.