---
trigger: always_on
---

## Version: 1.02

[![SQL Server](https://img.shields.io/badge/SQL_Server-Rules-blue.svg)](https://learn.microsoft.com/sql)

# SQL Database Rules

## Table of Contents
- [Schema Doc Rule](#schema-doc-rule)
- [EF Core Migrations](#ef-core-migrations)
- [Relational Modeling & Design](#relational-modeling--design)
- [Generic Repository Pattern](#generic-repository-pattern)

## Schema Doc Rule
- [database.dbml](./database.dbml) = single source of truth for visual diagramming on [dbdiagram.io](https://dbdiagram.io).
- Schema mod (table/col/index/rel/key) → update [database.dbml](./database.dbml) immediately in same commit.
- DBML types generic (`varchar`, `decimal`, `datetime2`). `Ref:` match EF Core relationship exact.

## EF Core Migrations
- Direct DB edits forbidden. EF Core migrations only.
- Generate from root:
  `dotnet ef migrations add <Name> --project <PathToDataProject> --startup-project <PathToStartupApiProject>`
- Name: CamelCase action (e.g. `CreateInvoicesTable`, `AddStatusToUsers`).
- Review `<Name>.cs` + `<Name>.Designer.cs` before apply.
- Apply:
  `dotnet ef database update --project <PathToDataProject> --startup-project <PathToStartupApiProject>`

## Relational Modeling & Design
- PK: Every table must have `Id`.
- FK & Delete Behavior:
  - Declare FKs explicit in `OnModelCreating`.
  - `DeleteBehavior.Restrict` on parent entities. Never cascade delete top-level records.
- Indexes:
  - Index query filters (`Where` clauses, tenant keys, FKs).
  - Enforce business uniqueness with composite unique index (e.g. `CompanyId` + `InvoiceNumber`).
- Conventions:
  - Entities singular (`Invoice`, `Company`).
  - Tables plural (`Invoices`, `Companies`).
  - Columns PascalCase, match entity property names exact.

## Generic Repository Pattern
- Separate repo per table forbidden. Single generic `IRepository<T>` for all general DB ops.
- Use `IRepository<T>` and `Repository<T>` with `DbSet<T>`.
- Services inject `IRepository<Entity>` directly (e.g. `IRepository<Invoice>`, `IRepository<Company>`).
- Complex queries / tenant filtering / includes use `Query()` or `QueryNoTracking()`.