import { z } from "zod";

const fullNameSchema = z
  .string()
  .trim()
  .min(2, "Enter your name.")
  .max(80, "Keep the name under 80 characters.");

const emailSchema = z
  .string()
  .trim()
  .min(1, "Enter your email address.")
  .max(120, "Keep the email address under 120 characters.")
  .email("Enter a valid email address.");

const phoneSchema = z
  .string()
  .trim()
  .max(30, "Keep the phone number under 30 characters.")
  .refine(
    (value) => value === "" || /^[+().\-\d\s]+$/.test(value),
    "Use only numbers and standard phone punctuation.",
  );

const sensitivePatterns = [
  /\b(?:social\s+security|ssn|government\s+id|driver'?s?\s+license)\b/i,
  /\b(?:credit\s*card|debit\s*card|card\s+number|payment\s+number)\b/i,
  /\b(?:bank\s+account|routing\s+number)\b/i,
  /\b(?:policy|account)\s*(?:number|no\.?|#)\b/i,
  /\b\d{3}-\d{2}-\d{4}\b/,
  /\b(?:\d[ -]*?){13,19}\b/,
] as const;

function containsSensitiveLookingData(value: string): boolean {
  return sensitivePatterns.some((pattern) => pattern.test(value));
}

const safeMessageSchema = z
  .string()
  .trim()
  .max(800, "Keep the message under 800 characters.")
  .refine(
    (value) => !containsSensitiveLookingData(value),
    "Remove policy, payment, banking, government-ID, or other sensitive details.",
  );

export const fileMetadataSchema = z.object({
  name: z.string().min(1).max(120),
  size: z.number().int().nonnegative().max(10_000_000),
  type: z.enum(["application/pdf", "image/jpeg", "image/png"]),
});

export const quoteSchema = z.object({
  fullName: fullNameSchema,
  email: emailSchema,
  phone: phoneSchema,
  coverageInterest: z.enum(["personal", "business", "unsure"], {
    error: "Choose a general coverage interest.",
  }),
  message: safeMessageSchema,
});

export const contactSchema = z.object({
  fullName: fullNameSchema,
  email: emailSchema,
  topic: z.enum(["quote", "service", "general"], {
    error: "Choose a general topic.",
  }),
  message: safeMessageSchema.min(10, "Add a short general question."),
});

export const referralSchema = z.object({
  fullName: fullNameSchema,
  email: emailSchema,
  organization: z
    .string()
    .trim()
    .max(120, "Keep the organization under 120 characters."),
  opportunitySummary: safeMessageSchema.min(
    10,
    "Add a short, non-sensitive summary.",
  ),
  fileMetadata: fileMetadataSchema.optional(),
});

export type QuoteInput = z.infer<typeof quoteSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
export type ReferralInput = z.infer<typeof referralSchema>;
export type FileMetadata = z.infer<typeof fileMetadataSchema>;

export function createDemoReference(
  prefix: "QUOTE" | "CONTACT" | "REFERRAL",
  now: () => Date = () => new Date(),
): string {
  return `DEMO-${prefix}-${now().toISOString().replace(/\D/g, "").slice(0, 14)}`;
}
