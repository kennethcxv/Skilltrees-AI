import { z } from "zod";

/**
 * SQLite columns store JSON as TEXT. These helpers are the single
 * (de)serialization point so malformed rows degrade gracefully instead
 * of crashing a page.
 */
export function toJson(value: unknown): string {
  return JSON.stringify(value);
}

export function fromJson<T>(
  raw: string | null | undefined,
  schema: z.ZodType<T>,
  fallback: T,
): T {
  if (!raw) return fallback;
  try {
    const parsed = schema.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : fallback;
  } catch {
    return fallback;
  }
}

export const stringArraySchema = z.array(z.string());
export const numberArraySchema = z.array(z.number());

export function parseStringArray(raw: string | null | undefined): string[] {
  return fromJson(raw, stringArraySchema, []);
}

export function parseNumberArray(raw: string | null | undefined): number[] {
  return fromJson(raw, numberArraySchema, []);
}
