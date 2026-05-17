import { z } from "zod";

import { assetRecordSchema } from "./asset.js";
import { circleRecordSchema } from "./circle.js";
import { documentRecordSchema } from "./document.js";
import { liabilityRecordSchema } from "./liability.js";
import { policyRecordSchema } from "./policy.js";
import { reminderRecordSchema } from "./reminder.js";
import { userRecordSchema } from "./user.js";

/** Discriminated union of all domain record schemas. */
export const hearthRecordSchema = z.discriminatedUnion("record_type", [
  circleRecordSchema,
  userRecordSchema,
  policyRecordSchema,
  assetRecordSchema,
  liabilityRecordSchema,
  documentRecordSchema,
  reminderRecordSchema,
]);

export type HearthRecord = z.infer<typeof hearthRecordSchema>;

export const RECORD_SCHEMA_BY_VERSION = {
  1: {
    circle: circleRecordSchema,
    user: userRecordSchema,
    policy: policyRecordSchema,
    asset: assetRecordSchema,
    liability: liabilityRecordSchema,
    document: documentRecordSchema,
    reminder: reminderRecordSchema,
  },
} as const;
