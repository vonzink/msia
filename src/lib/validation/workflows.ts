import { z } from "zod";

const restrictedContent = [
  /\b(?:social\s+security|ssn|government\s+id|driver'?s?\s+license)\b/i,
  /\b(?:credit\s*card|debit\s*card|card\s+number|bank\s+account|routing\s+number)\b/i,
  /\b(?:policy|account)\s*(?:number|no\.?|#)\b/i,
  /\b(?:medical\s+history|diagnosis|treatment|medication)\b/i,
  /\b\d{3}-\d{2}-\d{4}\b/,
  /\b(?:\d[ -]*?){13,19}\b/,
] as const;

const safeWorkflowText = z
  .string()
  .trim()
  .min(10, "Add a short, general summary.")
  .max(500, "Keep the summary under 500 characters.")
  .refine(
    (value) => !restrictedContent.some((pattern) => pattern.test(value)),
    "Remove policy, payment, banking, medical, government-ID, or other sensitive details.",
  );

export const claimReportDemoSchema = z.object({
  policyId: z.enum(["DEMO-HOME-1042", "DEMO-AUTO-2087", "DEMO-BIZ-3114"], {
    error: "Choose a fictional sample policy.",
  }),
  incidentType: z.enum(["weather", "vehicle", "property", "other"], {
    error: "Choose a general incident category.",
  }),
  occurredAt: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a sample incident date."),
});

export const paymentRoutingDemoSchema = z.object({
  routeId: z.literal("DEMO-ROUTE-PAYMENTS", {
    error: "Choose the fictional carrier payment route.",
  }),
});

export const policyChangeDemoSchema = z.object({
  changeType: z.enum(["vehicle", "property", "coverage-question", "other"], {
    error: "Choose a general change category.",
  }),
  summary: safeWorkflowText,
});

export const certificateRequestDemoSchema = z.object({
  policyId: z.enum(["DEMO-HOME-1042", "DEMO-AUTO-2087", "DEMO-BIZ-3114"], {
    error: "Choose a fictional sample policy.",
  }),
  purpose: z.enum(["vendor", "landlord", "lender", "general"], {
    error: "Choose a general certificate purpose.",
  }),
});

export const secureMessageDemoSchema = z.object({
  topic: z.enum(["renewal", "documents", "service", "general"], {
    error: "Choose a general message topic.",
  }),
  body: safeWorkflowText,
});

export const appointmentDemoSchema = z.object({
  slot: z.enum(
    [
      "Tuesday, September 15 at 10:00 AM",
      "Wednesday, September 16 at 2:30 PM",
      "Friday, September 18 at 9:00 AM",
    ],
    { error: "Choose a fictional appointment time." },
  ),
});
