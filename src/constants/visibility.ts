export const VISIBILITY = {
  PRIVATE: "PRIVATE",
  CIRCLE: "CIRCLE",
  SHARED: "SHARED",
} as const;

export type Visibility = (typeof VISIBILITY)[keyof typeof VISIBILITY];

export const VISIBILITY_VALUES = Object.values(VISIBILITY);
