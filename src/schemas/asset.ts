import { z } from "zod";

import { RECORD_TYPE } from "../constants/record-type.js";
import { SCHEMA_VERSION } from "../constants/schema-version.js";
import { baseRecordFieldsSchema } from "./base-record.js";
import { isoDateTimeSchema } from "./primitives.js";

export const assetRecordSchema = baseRecordFieldsSchema
  .extend({
    record_type: z.literal(RECORD_TYPE.ASSET),
    schema_version: z.literal(SCHEMA_VERSION.ASSET),
    name: z.string().min(1).max(256),
    asset_type: z.string().min(1).max(64),
    value: z.number().nonnegative(),
    currency: z.string().length(3).toUpperCase(),
    acquired_at: isoDateTimeSchema.optional(),
    notes: z.string().max(4096).optional(),
    linked_record_ids: z.array(z.string().uuid()),
  })
  .strict();

export type AssetRecord = z.infer<typeof assetRecordSchema>;
