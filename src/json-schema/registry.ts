import { zodToJsonSchema } from "zod-to-json-schema";
import type { z } from "zod";

import { emberEventSchema } from "../events/schemas.js";
import {
  assetRecordSchema,
  baseRecordSchema,
  circleRecordSchema,
  documentRecordSchema,
  hearthRecordSchema,
  liabilityRecordSchema,
  policyRecordSchema,
  reminderRecordSchema,
  userRecordSchema,
} from "../schemas/index.js";

export interface JsonSchemaDefinition {
  name: string;
  schema: Record<string, unknown>;
}

function toDefinition(name: string, zodSchema: z.ZodTypeAny): JsonSchemaDefinition {
  return {
    name,
    schema: zodToJsonSchema(zodSchema, {
      name,
      $refStrategy: "none",
    }) as Record<string, unknown>,
  };
}

/** All exportable JSON Schema definitions for Ember domain objects. */
export const JSON_SCHEMA_REGISTRY: readonly JsonSchemaDefinition[] = [
  toDefinition("BaseRecord", baseRecordSchema),
  toDefinition("CircleRecord", circleRecordSchema),
  toDefinition("UserRecord", userRecordSchema),
  toDefinition("PolicyRecord", policyRecordSchema),
  toDefinition("AssetRecord", assetRecordSchema),
  toDefinition("LiabilityRecord", liabilityRecordSchema),
  toDefinition("DocumentRecord", documentRecordSchema),
  toDefinition("ReminderRecord", reminderRecordSchema),
  toDefinition("HearthRecord", hearthRecordSchema),
  toDefinition("EmberEvent", emberEventSchema),
] as const;

export function getJsonSchemaByName(name: string): JsonSchemaDefinition | undefined {
  return JSON_SCHEMA_REGISTRY.find((entry) => entry.name === name);
}
