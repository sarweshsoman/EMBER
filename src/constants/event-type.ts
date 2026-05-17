export const EVENT_TYPE = {
  RECORD_CREATED: "record_created",
  RECORD_UPDATED: "record_updated",
  VISIBILITY_CHANGED: "visibility_changed",
  DOCUMENT_LINKED: "document_linked",
  REMINDER_TRIGGERED: "reminder_triggered",
} as const;

export type EventType = (typeof EVENT_TYPE)[keyof typeof EVENT_TYPE];

export const EVENT_TYPE_VALUES = Object.values(EVENT_TYPE);
