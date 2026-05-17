import { emberEventSchema } from "../events/schemas.js";
import type { EmberEventInput } from "../events/types.js";
import type { ParseResult } from "../types/validation.js";
import { parseOrThrow, safeParse } from "./parse.js";

export function validateEmberEvent(input: unknown): ParseResult<EmberEventInput> {
  return safeParse(emberEventSchema, input);
}

export function validateEmberEventOrThrow(input: unknown): EmberEventInput {
  return parseOrThrow(emberEventSchema, input);
}
