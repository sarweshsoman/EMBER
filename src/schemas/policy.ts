import { z } from "zod";

import { RECORD_TYPE } from "../constants/record-type.js";
import { SCHEMA_VERSION } from "../constants/schema-version.js";
import { baseRecordFieldsSchema } from "./base-record.js";
import { isoDateTimeSchema } from "./primitives.js";

export const POLICY_KIND = {
  ACCESS: "ACCESS",
  RETENTION: "RETENTION",
  SHARING: "SHARING",
  CUSTOM: "CUSTOM",
} as const;

export const policyKindSchema = z.enum(
  Object.values(POLICY_KIND) as [string, ...string[]],
);

export const policyRecordSchema = baseRecordFieldsSchema
  .extend({
    record_type: z.literal(RECORD_TYPE.POLICY),
    schema_version: z.literal(SCHEMA_VERSION.POLICY),
    name: z.string().min(1).max(256),
    kind: policyKindSchema,
    rules: z.record(z.unknown()),
    effective_from: isoDateTimeSchema.optional(),
    effective_until: isoDateTimeSchema.optional(),
    linked_record_id: z.string().uuid().optional(),
  })
  .strict();

export type PolicyRecord = z.infer<typeof policyRecordSchema>;
export type PolicyKind = z.infer<typeof policyKindSchema>;
