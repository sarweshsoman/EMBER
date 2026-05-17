import { randomUUID } from "node:crypto";

import { SCHEMA_VERSION } from "../constants/schema-version.js";
import type {
  DocumentLinkedEvent,
  EmberEvent,
  EmberEventBase,
  EmberEventType,
  RecordCreatedEvent,
  RecordUpdatedEvent,
  ReminderTriggeredEvent,
  VisibilityChangedEvent,
} from "./types.js";

type EventFactoryInput<TType extends EmberEventType, TPayload> = Omit<
  EmberEventBase<TType, TPayload>,
  "id" | "occurred_at" | "schema_version"
> &
  Partial<Pick<EmberEventBase<TType, TPayload>, "id" | "occurred_at" | "schema_version">>;

function createEvent<TType extends EmberEventType, TPayload>(
  input: EventFactoryInput<TType, TPayload>,
): EmberEventBase<TType, TPayload> {
  return {
    id: input.id ?? randomUUID(),
    occurred_at: input.occurred_at ?? new Date().toISOString(),
    schema_version: input.schema_version ?? SCHEMA_VERSION.BASE,
    ...input,
  };
}

export function createRecordCreatedEvent(
  input: EventFactoryInput<
    RecordCreatedEvent["type"],
    RecordCreatedEvent["payload"]
  >,
): RecordCreatedEvent {
  return createEvent(input) as RecordCreatedEvent;
}

export function createRecordUpdatedEvent(
  input: EventFactoryInput<
    RecordUpdatedEvent["type"],
    RecordUpdatedEvent["payload"]
  >,
): RecordUpdatedEvent {
  return createEvent(input) as RecordUpdatedEvent;
}

export function createVisibilityChangedEvent(
  input: EventFactoryInput<
    VisibilityChangedEvent["type"],
    VisibilityChangedEvent["payload"]
  >,
): VisibilityChangedEvent {
  return createEvent(input) as VisibilityChangedEvent;
}

export function createDocumentLinkedEvent(
  input: EventFactoryInput<
    DocumentLinkedEvent["type"],
    DocumentLinkedEvent["payload"]
  >,
): DocumentLinkedEvent {
  return createEvent(input) as DocumentLinkedEvent;
}

export function createReminderTriggeredEvent(
  input: EventFactoryInput<
    ReminderTriggeredEvent["type"],
    ReminderTriggeredEvent["payload"]
  >,
): ReminderTriggeredEvent {
  return createEvent(input) as ReminderTriggeredEvent;
}

export type EmberEventListener<T extends EmberEvent = EmberEvent> = (
  event: T,
) => void;

/** Minimal in-process event bus for protocol-level dispatch. */
export class EmberEventBus {
  private readonly listeners = new Map<EmberEventType, Set<EmberEventListener>>();

  on<TType extends EmberEventType>(
    type: TType,
    listener: EmberEventListener<Extract<EmberEvent, { type: TType }>>,
  ): () => void {
    const set = this.listeners.get(type) ?? new Set();
    set.add(listener as EmberEventListener);
    this.listeners.set(type, set);
    return () => {
      set.delete(listener as EmberEventListener);
      if (set.size === 0) this.listeners.delete(type);
    };
  }

  emit(event: EmberEvent): void {
    const set = this.listeners.get(event.type);
    if (!set) return;
    for (const listener of set) {
      listener(event);
    }
  }

  clear(): void {
    this.listeners.clear();
  }
}
