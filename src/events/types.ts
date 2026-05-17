import type { z } from "zod";

import { EVENT_TYPE } from "../constants/event-type.js";
import type { RecordType } from "../constants/record-type.js";
import type { Visibility } from "../constants/visibility.js";
import type { HearthRecord } from "../schemas/record-union.js";
import type { emberEventSchema } from "./schemas.js";

export type EmberEventType = (typeof EVENT_TYPE)[keyof typeof EVENT_TYPE];

export interface EmberEventBase<TType extends EmberEventType, TPayload> {
  id: string;
  type: TType;
  occurred_at: string;
  circle_id: string;
  actor_id: string;
  record_id: string;
  record_type: RecordType;
  payload: TPayload;
  schema_version: number;
}

export interface RecordCreatedPayload {
  record: HearthRecord;
}

export interface RecordUpdatedPayload {
  record: HearthRecord;
  previous_record_version: number;
  changed_fields: string[];
}

export interface VisibilityChangedPayload {
  previous_visibility: Visibility;
  next_visibility: Visibility;
}

export interface DocumentLinkedPayload {
  document_id: string;
  linked_record_id: string;
}

export interface ReminderTriggeredPayload {
  reminder_id: string;
  linked_record_id: string;
  remind_at: string;
}

export type RecordCreatedEvent = EmberEventBase<
  typeof EVENT_TYPE.RECORD_CREATED,
  RecordCreatedPayload
>;

export type RecordUpdatedEvent = EmberEventBase<
  typeof EVENT_TYPE.RECORD_UPDATED,
  RecordUpdatedPayload
>;

export type VisibilityChangedEvent = EmberEventBase<
  typeof EVENT_TYPE.VISIBILITY_CHANGED,
  VisibilityChangedPayload
>;

export type DocumentLinkedEvent = EmberEventBase<
  typeof EVENT_TYPE.DOCUMENT_LINKED,
  DocumentLinkedPayload
>;

export type ReminderTriggeredEvent = EmberEventBase<
  typeof EVENT_TYPE.REMINDER_TRIGGERED,
  ReminderTriggeredPayload
>;

export type EmberEvent =
  | RecordCreatedEvent
  | RecordUpdatedEvent
  | VisibilityChangedEvent
  | DocumentLinkedEvent
  | ReminderTriggeredEvent;

export type EmberEventPayload = EmberEvent["payload"];

export type EmberEventInput = z.infer<typeof emberEventSchema>;
