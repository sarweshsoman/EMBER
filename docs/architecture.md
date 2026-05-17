# Ember architecture

Ember is the canonical schema and domain layer for Hearth. It is infrastructure-agnostic: no UI, storage, sync, or auth implementations.

## Design principles

1. **Everything is a record** — All entities extend `BaseRecord` with shared lineage, visibility, and versioning fields.
2. **Schema-first** — Zod schemas are the source of truth; TypeScript types are inferred.
3. **Explicit contracts** — Events describe domain transitions without prescribing transport or persistence.
4. **Documents are references** — `DocumentRecord` never embeds file bytes; only storage pointers and encryption metadata.

## Module layout

| Module | Responsibility |
|--------|----------------|
| `constants` | Enums and version pins (`VISIBILITY`, `RECORD_TYPE`, `SCHEMA_VERSION`, `EVENT_TYPE`) |
| `schemas` | Zod definitions for records, primitives, and unions |
| `types` | Re-exported inferred types and validation result types |
| `validators` | Safe parse helpers and version-aware validation |
| `events` | Event schemas, factories, and an optional in-process bus |
| `json-schema` | JSON Schema export registry |

## Versioning

- `schema_version` — Contract version for a record kind (bump on breaking changes).
- `record_version` — Monotonic revision counter for a single record instance.

Register new versions in `RECORD_SCHEMA_BY_VERSION` when evolving schemas. Use `validateRecordAtVersion` during migrations.

## Extending

1. Add a `RECORD_TYPE` constant and `SCHEMA_VERSION` entry.
2. Define a Zod schema extending `baseRecordFieldsSchema` with `record_type` literal.
3. Register in `hearthRecordSchema` and `RECORD_SCHEMA_BY_VERSION`.
4. Export validators and JSON Schema registry entry.
