import { z } from "zod";

import { EVENT_TYPE } from "../constants/event-type.js";
import { RECORD_TYPE_VALUES } from "../constants/record-type.js";
import { VISIBILITY_VALUES } from "../constants/visibility.js";
import {
  isoDateTimeSchema,
  recordIdSchema,
  schemaVersionSchema,
} from "../schemas/primitives.js";
import { hearthRecordSchema } from "../schemas/record-union.js";

const emberEventBaseSchema = z.object({
  id: recordIdSchema,
  occurred_at: isoDateTimeSchema,
  circle_id: recordIdSchema,
  actor_id: recordIdSchema,
  record_id: recordIdSchema,
  record_type: z.enum(RECORD_TYPE_VALUES as [string, ...string[]]),
  schema_version: schemaVersionSchema,
});

export const recordCreatedEventSchema = emberEventBaseSchema.extend({
  type: z.literal(EVENT_TYPE.RECORD_CREATED),
  payload: z.object({
    record: hearthRecordSchema,
  }),
});

export const recordUpdatedEventSchema = emberEventBaseSchema.extend({
  type: z.literal(EVENT_TYPE.RECORD_UPDATED),
  payload: z.object({
    record: hearthRecordSchema,
    previous_record_version: z.number().int().nonnegative(),
    changed_fields: z.array(z.string().min(1)),
  }),
});

export const visibilityChangedEventSchema = emberEventBaseSchema.extend({
  type: z.literal(EVENT_TYPE.VISIBILITY_CHANGED),
  payload: z.object({
    previous_visibility: z.enum(VISIBILITY_VALUES as [string, ...string[]]),
    next_visibility: z.enum(VISIBILITY_VALUES as [string, ...string[]]),
  }),
});

export const documentLinkedEventSchema = emberEventBaseSchema.extend({
  type: z.literal(EVENT_TYPE.DOCUMENT_LINKED),
  payload: z.object({
    document_id: recordIdSchema,
    linked_record_id: recordIdSchema,
  }),
});

export const reminderTriggeredEventSchema = emberEventBaseSchema.extend({
  type: z.literal(EVENT_TYPE.REMINDER_TRIGGERED),
  payload: z.object({
    reminder_id: recordIdSchema,
    linked_record_id: recordIdSchema,
    remind_at: isoDateTimeSchema,
  }),
});

export const emberEventSchema = z.discriminatedUnion("type", [
  recordCreatedEventSchema,
  recordUpdatedEventSchema,
  visibilityChangedEventSchema,
  documentLinkedEventSchema,
  reminderTriggeredEventSchema,
]);
