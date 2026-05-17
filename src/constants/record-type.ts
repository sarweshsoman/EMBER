export const RECORD_TYPE = {
  CIRCLE: "circle",
  USER: "user",
  POLICY: "policy",
  ASSET: "asset",
  LIABILITY: "liability",
  DOCUMENT: "document",
  REMINDER: "reminder",
} as const;

export type RecordType = (typeof RECORD_TYPE)[keyof typeof RECORD_TYPE];

export const RECORD_TYPE_VALUES = Object.values(RECORD_TYPE);
