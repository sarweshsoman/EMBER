import { z } from "zod";

import { RECORD_TYPE, type RecordType } from "../constants/record-type.js";
import {
  SCHEMA_VERSION,
  type SchemaVersionKey,
} from "../constants/schema-version.js";
import { RECORD_SCHEMA_BY_VERSION } from "../schemas/record-union.js";
import type { HearthRecord } from "../types/records.js";
import type { ParseResult } from "../types/validation.js";
import { safeParse } from "./parse.js";

const recordTypeToSchemaKey: Record<
  RecordType,
  keyof (typeof RECORD_SCHEMA_BY_VERSION)[1]
> = {
  [RECORD_TYPE.CIRCLE]: "circle",
  [RECORD_TYPE.USER]: "user",
  [RECORD_TYPE.POLICY]: "policy",
  [RECORD_TYPE.ASSET]: "asset",
  [RECORD_TYPE.LIABILITY]: "liability",
  [RECORD_TYPE.DOCUMENT]: "document",
  [RECORD_TYPE.REMINDER]: "reminder",
};

const recordTypeToVersionKey: Record<RecordType, SchemaVersionKey> = {
  [RECORD_TYPE.CIRCLE]: "CIRCLE",
  [RECORD_TYPE.USER]: "USER",
  [RECORD_TYPE.POLICY]: "POLICY",
  [RECORD_TYPE.ASSET]: "ASSET",
  [RECORD_TYPE.LIABILITY]: "LIABILITY",
  [RECORD_TYPE.DOCUMENT]: "DOCUMENT",
  [RECORD_TYPE.REMINDER]: "REMINDER",
};

export function getCurrentSchemaVersion(recordType: RecordType): number {
  const key = recordTypeToVersionKey[recordType];
  return SCHEMA_VERSION[key];
}

export function isSupportedSchemaVersion(
  recordType: RecordType,
  version: number,
): boolean {
  return version === getCurrentSchemaVersion(recordType);
}

/**
 * Validates a record against the schema registry for its declared version.
 * When migrating, register additional versions in RECORD_SCHEMA_BY_VERSION.
 */
export function validateRecordAtVersion(
  recordType: RecordType,
  schemaVersion: number,
  input: unknown,
): ParseResult<HearthRecord> {
  const versionMap =
    RECORD_SCHEMA_BY_VERSION[
      schemaVersion as keyof typeof RECORD_SCHEMA_BY_VERSION
    ];
  if (!versionMap) {
    return {
      success: false,
      error: new z.ZodError([
        {
          code: z.ZodIssueCode.custom,
          message: `Unsupported schema_version: ${schemaVersion}`,
          path: ["schema_version"],
        },
      ]),
    };
  }

  const schemaKey = recordTypeToSchemaKey[recordType];
  const schema = versionMap[schemaKey];
  return safeParse(schema as z.ZodType<HearthRecord>, input);
}
