---
trigger: glob
globs: Backend/**/*.*
---

## Version: 1.08

# .NET Backend Rules

1. **SKILL FIRST**: Always apply SweetMeSoft .NET skill first in dotnet project.
2. **NO INPUT VALIDATION / BADREQUEST IN CONTROLLERS OR SERVICES**: Do NOT write null, empty, length, or parameter presence checks returning `BadRequest(...)` or throwing `ArgumentException(...)` for invalid payload input. Global middleware handle validation and 400 Bad Request responses. Keep controllers and services thin and clean.

## Arch & Layers
- Clean Architecture / N-Layer with dedicated single-responsibility projects:
  - `Facade` (`Facade/Controllers`, `Facade/Program.cs`, `appsettings*.json`): **Ultra-thin HTTP entry facade only.** Must contain **ONLY** thin `Controllers` with endpoint definitions delegating directly to `Business` services, plus startup/host configuration (`Program.cs`, `appsettings*.json`, `web.config`, `Properties/`). **Forbidden in `Facade`**: business logic, data mapping/stream processing, helper classes, DTO/model classes, validators, middleware classes, health checks, rate limiters, or background services.
  - `Hub` (`Hub/Hubs`, `Hub/Program.cs`, `appsettings*.json`): Thin SignalR real-time host containing only `Hubs` and startup/host configuration.
  - `Middleware` (`Middleware/*`): Cross-cutting ASP.NET Core HTTP pipeline shared across hosts (global exception handling, request logging, validation action filters, JWT/session & policy authorization, rate limiting, health checks, and DI/startup registration extensions).
  - `Business` (`Business/Services`, `Business/Interfaces`, `Business/BackgroundServices`, `Business/Validators`): Domain and application business logic, hosted background workers, and domain/request validators only. Never embed third-party SDKs, direct external provider HTTP implementations, or ASP.NET Core HTTP middleware inside `Business`.
  - `Handlers` (`Handlers/{Provider}Handler`): Dedicated project for all third-party external service implementations (e.g., `N8nHandler`, `FirebaseHandler`, `GoogleStorageHandler`, `ApnsVoipHandler`, `CloudflareTurnHandler`, `LabsMobileHandler`), exposed through clean interfaces.
  - `Data` (`Data/Models`, `Data/Migrations`, `DataContext`, `IRepository<T>`): Database connection, persistence entities, and EF Core migrations.
  - `Base` (`Base/Models/Requests`, `Base/Models/Responses`, `Base/Enums`, `Base/Options`, `Base/Exceptions`, `Base/Tools`): Shared DTOs, enums, constants, strongly-typed options, exceptions, and pure stateless utilities.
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
