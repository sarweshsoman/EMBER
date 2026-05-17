import { z } from "zod";

import { RECORD_TYPE } from "../constants/record-type.js";
import { SCHEMA_VERSION } from "../constants/schema-version.js";
import { baseRecordFieldsSchema } from "./base-record.js";

export const circleRecordSchema = baseRecordFieldsSchema
  .extend({
    record_type: z.literal(RECORD_TYPE.CIRCLE),
    schema_version: z.literal(SCHEMA_VERSION.CIRCLE),
    name: z.string().min(1).max(256),
    slug: z
      .string()
      .min(1)
      .max(64)
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "slug must be lowercase kebab-case"),
    description: z.string().max(2048).optional(),
    member_ids: z.array(z.string().uuid()),
  })
  .strict();

export type CircleRecord = z.infer<typeof circleRecordSchema>;
