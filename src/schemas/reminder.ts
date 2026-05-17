import { z } from "zod";

import { RECORD_TYPE } from "../constants/record-type.js";
import { SCHEMA_VERSION } from "../constants/schema-version.js";
import { baseRecordFieldsSchema } from "./base-record.js";
import { isoDateTimeSchema, recordIdSchema } from "./primitives.js";

export const REMINDER_RECURRENCE = {
  NONE: "NONE",
  DAILY: "DAILY",
  WEEKLY: "WEEKLY",
  MONTHLY: "MONTHLY",
  YEARLY: "YEARLY",
} as const;

export const reminderRecurrenceSchema = z.enum(
  Object.values(REMINDER_RECURRENCE) as [string, ...string[]],
);

export const reminderRecordSchema = baseRecordFieldsSchema
  .extend({
    record_type: z.literal(RECORD_TYPE.REMINDER),
    schema_version: z.literal(SCHEMA_VERSION.REMINDER),
    title: z.string().min(1).max(256),
    message: z.string().max(2048).optional(),
    remind_at: isoDateTimeSchema,
    recurrence: reminderRecurrenceSchema,
    linked_record_id: recordIdSchema,
    triggered_at: isoDateTimeSchema.optional(),
  })
  .strict();

export type ReminderRecord = z.infer<typeof reminderRecordSchema>;
export type ReminderRecurrence = z.infer<typeof reminderRecurrenceSchema>;
