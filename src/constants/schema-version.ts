/**
 * Current schema versions per record kind.
 * Bump when breaking field changes occur; consumers use `schema_version` on records.
 */
export const SCHEMA_VERSION = {
  BASE: 1,
  CIRCLE: 1,
  USER: 1,
  POLICY: 1,
  ASSET: 1,
  LIABILITY: 1,
  DOCUMENT: 1,
  REMINDER: 1,
} as const;

export type SchemaVersionKey = keyof typeof SCHEMA_VERSION;
