import type { z } from "zod";

import { RECORD_TYPE, type RecordType } from "../constants/record-type.js";
import {
  assetRecordSchema,
  circleRecordSchema,
  documentRecordSchema,
  hearthRecordSchema,
  liabilityRecordSchema,
  policyRecordSchema,
  reminderRecordSchema,
  userRecordSchema,
} from "../schemas/index.js";
import type {
  AssetRecord,
  CircleRecord,
  DocumentRecord,
  HearthRecord,
  LiabilityRecord,
  PolicyRecord,
  ReminderRecord,
  UserRecord,
} from "../types/records.js";
import type { ParseResult } from "../types/validation.js";
import { parseOrThrow, safeParse } from "./parse.js";

const schemaByRecordType = {
  [RECORD_TYPE.CIRCLE]: circleRecordSchema,
  [RECORD_TYPE.USER]: userRecordSchema,
  [RECORD_TYPE.POLICY]: policyRecordSchema,
  [RECORD_TYPE.ASSET]: assetRecordSchema,
  [RECORD_TYPE.LIABILITY]: liabilityRecordSchema,
  [RECORD_TYPE.DOCUMENT]: documentRecordSchema,
  [RECORD_TYPE.REMINDER]: reminderRecordSchema,
} satisfies Record<RecordType, z.ZodTypeAny>;

export function validateHearthRecord(input: unknown): ParseResult<HearthRecord> {
  return safeParse(hearthRecordSchema, input);
}

export function validateHearthRecordOrThrow(input: unknown): HearthRecord {
  return parseOrThrow(hearthRecordSchema, input);
}

export function validateRecordByType<T extends RecordType>(
  recordType: T,
  input: unknown,
): ParseResult<Extract<HearthRecord, { record_type: T }>> {
  const result = safeParse(schemaByRecordType[recordType], input);
  return result as ParseResult<Extract<HearthRecord, { record_type: T }>>;
}

export function validateCircleRecord(input: unknown): ParseResult<CircleRecord> {
  return safeParse(circleRecordSchema, input);
}

export function validateUserRecord(input: unknown): ParseResult<UserRecord> {
  return safeParse(userRecordSchema, input);
}

export function validatePolicyRecord(input: unknown): ParseResult<PolicyRecord> {
  return safeParse(policyRecordSchema, input);
}

export function validateAssetRecord(input: unknown): ParseResult<AssetRecord> {
  return safeParse(assetRecordSchema, input);
}

export function validateLiabilityRecord(
  input: unknown,
): ParseResult<LiabilityRecord> {
  return safeParse(liabilityRecordSchema, input);
}

export function validateDocumentRecord(
  input: unknown,
): ParseResult<DocumentRecord> {
  return safeParse(documentRecordSchema, input);
}

export function validateReminderRecord(
  input: unknown,
): ParseResult<ReminderRecord> {
  return safeParse(reminderRecordSchema, input);
}
