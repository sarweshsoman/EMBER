import { z } from "zod";

import { RECORD_TYPE } from "../constants/record-type.js";
import { SCHEMA_VERSION } from "../constants/schema-version.js";
import { baseRecordFieldsSchema } from "./base-record.js";
import { isoDateTimeSchema } from "./primitives.js";

export const liabilityRecordSchema = baseRecordFieldsSchema
  .extend({
    record_type: z.literal(RECORD_TYPE.LIABILITY),
    schema_version: z.literal(SCHEMA_VERSION.LIABILITY),
    name: z.string().min(1).max(256),
    liability_type: z.string().min(1).max(64),
    amount: z.number().nonnegative(),
    currency: z.string().length(3).toUpperCase(),
    due_at: isoDateTimeSchema.optional(),
    creditor: z.string().max(256).optional(),
    linked_record_ids: z.array(z.string().uuid()),
  })
  .strict();

export type LiabilityRecord = z.infer<typeof liabilityRecordSchema>;
