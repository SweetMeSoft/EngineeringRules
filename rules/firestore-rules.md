---
trigger: always_on
---

## Version: 1.0

[![Firestore](https://img.shields.io/badge/Firestore-Rules-orange.svg)](https://firebase.google.com/docs/firestore)

# Firestore DB Rules

## Table of Contents
- [Structure Doc Rule](#structure-doc-rule)
- [Collection Design](#collection-design)
- [Querying and Indexing](#querying-and-indexing)
- [Data Modeling](#data-modeling)

## Structure Doc Rule
- Keep DB structure file updated in Docs/DATABASE_STRUCTURE.md
- New coll/subcoll/field/type → update DB structure file immediately.

## Collection Design
- Tenant data → use subcolls (e.g. `tenants/{tenantId}/resources/{id}`).
- Shared configs → flat root colls.
- Flat root coll → only global data, no tenant scope.

## Querying and Indexing
- Tenant context → query must filter by tenant key or subcoll path.
- Compound query → custom index required. Build index before execution.
- Limit query results. Cursor pagg for big colls.

## Data Modeling
- Denormalization → allowed static fields (e.g., name on billing) to skip DB reads.
- Data types → strict schema types. No dynamic properties. Nested maps for complex structures.
