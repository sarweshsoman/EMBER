import { z } from "zod";

import { SCHEMA_VERSION } from "../constants/schema-version.js";
import {
  isoDateTimeSchema,
  recordIdSchema,
  recordStatusSchema,
  recordVersionSchema,
  schemaVersionSchema,
  tagsSchema,
  visibilitySchema,
} from "./primitives.js";

/**
 * Fields shared by every Hearth record.
 * All domain entities extend this contract.
 */
export const baseRecordFieldsSchema = z.object({
  id: recordIdSchema,
  created_at: isoDateTimeSchema,
  updated_at: isoDateTimeSchema,
  created_by: recordIdSchema,
  circle_id: recordIdSchema,
  visibility: visibilitySchema,
  tags: tagsSchema,
  status: recordStatusSchema,
  schema_version: schemaVersionSchema,
  record_version: recordVersionSchema,
});

export const baseRecordSchema = baseRecordFieldsSchema.strict();

export type BaseRecordFields = z.infer<typeof baseRecordFieldsSchema>;
export type BaseRecord = z.infer<typeof baseRecordSchema>;

/** Factory defaults for new records (caller supplies identity & lineage fields). */
export function createBaseRecordDefaults(
  overrides: Pick<
    BaseRecordFields,
    "id" | "created_by" | "circle_id" | "visibility"
  > &
    Partial<
      Pick<
        BaseRecordFields,
        | "created_at"
        | "updated_at"
        | "tags"
        | "status"
        | "schema_version"
        | "record_version"
      >
    >,
): BaseRecordFields {
  const now = new Date().toISOString();
  return {
    tags: [],
    status: "ACTIVE",
    schema_version: SCHEMA_VERSION.BASE,
    record_version: 0,
    created_at: now,
    updated_at: now,
    ...overrides,
  };
}
