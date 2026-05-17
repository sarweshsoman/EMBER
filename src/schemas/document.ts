import { z } from "zod";

import { RECORD_TYPE } from "../constants/record-type.js";
import { SCHEMA_VERSION } from "../constants/schema-version.js";
import { baseRecordFieldsSchema } from "./base-record.js";
import {
  encryptionMetadataSchema,
  recordIdSchema,
} from "./primitives.js";

/**
 * Document records reference encrypted blobs elsewhere.
 * File bytes are never embedded in the record payload.
 */
export const documentRecordSchema = baseRecordFieldsSchema
  .extend({
    record_type: z.literal(RECORD_TYPE.DOCUMENT),
    schema_version: z.literal(SCHEMA_VERSION.DOCUMENT),
    title: z.string().min(1).max(512),
    mime_type: z.string().min(1).max(128).optional(),
    storage_reference: z.string().min(1),
    checksum: z.string().min(1),
    encryption_metadata: encryptionMetadataSchema,
    linked_record_id: recordIdSchema,
  })
  .strict();

export type DocumentRecord = z.infer<typeof documentRecordSchema>;
