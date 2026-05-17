import type { z } from "zod";

/** Successful parse result */
export type ParseSuccess<T> = {
  success: true;
  data: T;
};

/** Failed parse result with Zod error detail */
export type ParseFailure = {
  success: false;
  error: z.ZodError;
};

export type ParseResult<T> = ParseSuccess<T> | ParseFailure;
