/**
 * Example: validate records and dispatch domain events.
 * Run with: pnpm exec tsx examples/basic-usage.ts
 */
import { randomUUID } from "node:crypto";

import {
  EVENT_TYPE,
  RECORD_TYPE,
  SCHEMA_VERSION,
  VISIBILITY,
  createBaseRecordDefaults,
  createRecordCreatedEvent,
  EmberEventBus,
  validateAssetRecord,
  validateHearthRecord,
} from "../src/index.js";

const circleId = randomUUID();
const userId = randomUUID();

const asset = {
  ...createBaseRecordDefaults({
    id: randomUUID(),
    created_by: userId,
    circle_id: circleId,
    visibility: VISIBILITY.CIRCLE,
    schema_version: SCHEMA_VERSION.ASSET,
  }),
  record_type: RECORD_TYPE.ASSET,
  name: "Primary residence",
  asset_type: "real_estate",
  value: 450_000,
  currency: "USD",
  linked_record_ids: [],
  tags: [],
};

const parsed = validateAssetRecord(asset);
if (!parsed.success) {
  console.error(parsed.error.format());
  process.exit(1);
}

console.log("Valid asset:", parsed.data.name);

const union = validateHearthRecord(asset);
console.log("Union parse:", union.success);

const bus = new EmberEventBus();
bus.on(EVENT_TYPE.RECORD_CREATED, (event) => {
  console.log("Event:", event.type, event.record_id);
});

bus.emit(
  createRecordCreatedEvent({
    type: EVENT_TYPE.RECORD_CREATED,
    circle_id: circleId,
    actor_id: userId,
    record_id: parsed.data.id,
    record_type: RECORD_TYPE.ASSET,
    payload: { record: parsed.data },
  }),
);
