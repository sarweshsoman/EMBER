import type { z } from "zod";

import type { ParseResult } from "../types/validation.js";

export function safeParse<T>(schema: z.ZodTypeAny, input: unknown): ParseResult<T> {
  const result = schema.safeParse(input);
  if (result.success) {
    return { success: true, data: result.data };
  }
  return { success: false, error: result.error };
}

export function parseOrThrow<T>(schema: z.ZodType<T>, input: unknown): T {
  return schema.parse(input);
}
