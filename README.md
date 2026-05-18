# Ember

**Ember** is the canonical schema and domain layer for [Hearth](https://github.com/hearth) — a local-first encrypted records ecosystem.

Ember is infrastructure-agnostic protocol code: Zod schemas, TypeScript types, validators, events, and JSON Schema exports. It is not an application and has no framework or storage dependencies.

## Philosophy

> Everything is a record.

Every domain entity extends `BaseRecord` with shared fields: identity, lineage, visibility, tags, status, and versioning.

## Install

```bash
pnpm add @sssoman/ember zod
```

## Quick start

```typescript
import {
  VISIBILITY,
  RECORD_TYPE,
  SCHEMA_VERSION,
  createBaseRecordDefaults,
  validateDocumentRecord,
} from "@sssoman/ember";

const doc = {
  ...createBaseRecordDefaults({
    id: crypto.randomUUID(),
    created_by: userId,
    circle_id: circleId,
    visibility: VISIBILITY.PRIVATE,
    schema_version: SCHEMA_VERSION.DOCUMENT,
  }),
  record_type: RECORD_TYPE.DOCUMENT,
  title: "Insurance policy PDF",
  storage_reference: "blob://local/vault/abc123",
  checksum: "sha256:…",
  encryption_metadata: { algorithm: "AES-256-GCM", key_id: "key-1" },
  linked_record_id: policyRecordId,
};

const result = validateDocumentRecord(doc);
if (result.success) {
  console.log(result.data.storage_reference);
}
```

## Core entities

| Entity | Purpose |
|--------|---------|
| `CircleRecord` | Shared boundary for records and members |
| `UserRecord` | Identity within a circle |
| `PolicyRecord` | Access, retention, and sharing rules |
| `AssetRecord` | Owned value (property, accounts, etc.) |
| `LiabilityRecord` | Obligations and debts |
| `DocumentRecord` | Encrypted blob reference (no embedded files) |
| `ReminderRecord` | Time-based alerts linked to records |

## Visibility

- `PRIVATE` — Creator only
- `CIRCLE` — All circle members
- `SHARED` — Explicitly shared subset

## Events

| Event | When |
|-------|------|
| `record_created` | New record persisted |
| `record_updated` | Record revision applied |
| `visibility_changed` | Visibility field changed |
| `document_linked` | Document attached to another record |
| `reminder_triggered` | Reminder fired |

```typescript
import { EmberEventBus, createRecordCreatedEvent, EVENT_TYPE } from "@sssoman/ember";

const bus = new EmberEventBus();
bus.on(EVENT_TYPE.RECORD_CREATED, (e) => { /* … */ });
bus.emit(createRecordCreatedEvent({ /* … */ }));
```

## JSON Schema

Generate JSON Schema artifacts from Zod definitions:

```bash
pnpm run generate:json-schema
# → generated/json-schema/*.json
```

Programmatic access:

```typescript
import { JSON_SCHEMA_REGISTRY, getJsonSchemaByName } from "@sssoman/ember";

const circle = getJsonSchemaByName("CircleRecord");
```

## Package exports

| Subpath | Contents |
|---------|----------|
| `@sssoman/ember` | Full barrel |
| `@sssoman/ember/schemas` | Zod schemas |
| `@sssoman/ember/types` | TypeScript types |
| `@sssoman/ember/validators` | Parse helpers |
| `@sssoman/ember/events` | Event model |
| `@sssoman/ember/constants` | Enums and version pins |

## Development

```bash
pnpm install
pnpm run typecheck
pnpm run build
pnpm exec tsx examples/basic-usage.ts
```

## Publishing

See [docs/publishing.md](docs/publishing.md) for publishing `@sssoman/ember` under the **sssoman** npm organization.

## License

MIT
