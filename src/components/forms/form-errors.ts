import type { ZodError } from "zod";

export type FieldErrors = Readonly<Record<string, string>>;

export function fieldErrorsFrom(error: ZodError): FieldErrors {
  const errors: Record<string, string> = {};

  for (const issue of error.issues) {
    const field = String(issue.path[0] ?? "form");
    errors[field] ??= issue.message;
  }

  return errors;
}
