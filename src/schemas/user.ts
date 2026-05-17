import { z } from "zod";

import { RECORD_TYPE } from "../constants/record-type.js";
import { SCHEMA_VERSION } from "../constants/schema-version.js";
import { baseRecordFieldsSchema } from "./base-record.js";

export const userRecordSchema = baseRecordFieldsSchema
  .extend({
    record_type: z.literal(RECORD_TYPE.USER),
    schema_version: z.literal(SCHEMA_VERSION.USER),
    display_name: z.string().min(1).max(256),
    email: z.string().email().optional(),
    public_key: z.string().min(1).optional(),
    locale: z.string().max(16).optional(),
  })
  .strict();

export type UserRecord = z.infer<typeof userRecordSchema>;
