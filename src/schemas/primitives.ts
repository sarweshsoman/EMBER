import { z } from "zod";

import { RECORD_STATUS_VALUES } from "../constants/record-status.js";
import { VISIBILITY_VALUES } from "../constants/visibility.js";

/** RFC 4122 UUID */
export const recordIdSchema = z
  .string()
  .uuid({ message: "id must be a valid UUID" });

/** ISO 8601 datetime with offset */
export const isoDateTimeSchema = z
  .string()
  .datetime({ offset: true, message: "must be an ISO 8601 datetime" });

export const visibilitySchema = z.enum(
  VISIBILITY_VALUES as [string, ...string[]],
);

export const recordStatusSchema = z.enum(
  RECORD_STATUS_VALUES as [string, ...string[]],
);

export const tagsSchema = z.array(z.string().min(1));

export const schemaVersionSchema = z.number().int().positive();

export const recordVersionSchema = z.number().int().nonnegative();

export const encryptionMetadataSchema = z
  .object({
    algorithm: z.string().min(1),
    key_id: z.string().min(1).optional(),
    iv: z.string().min(1).optional(),
    wrapped_key: z.string().min(1).optional(),
  })
  .passthrough();

export type EncryptionMetadata = z.infer<typeof encryptionMetadataSchema>;
