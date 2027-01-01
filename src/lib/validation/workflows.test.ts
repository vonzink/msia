import { describe, expect, it } from "vitest";

import {
  appointmentDemoSchema,
  certificateRequestDemoSchema,
  claimReportDemoSchema,
  paymentRoutingDemoSchema,
  policyChangeDemoSchema,
  secureMessageDemoSchema,
} from "@/lib/validation/workflows";

describe("demo workflow schemas", () => {
  it.each([
    claimReportDemoSchema,
    paymentRoutingDemoSchema,
    policyChangeDemoSchema,
    certificateRequestDemoSchema,
    secureMessageDemoSchema,
    appointmentDemoSchema,
  ])("rejects incomplete workflow input", (schema) => {
    expect(schema.safeParse({}).success).toBe(false);
  });

  it.each([
    "My policy number is 123456",
    "Use bank account 1234",
    "Here is my medical history",
    "Card number 4111 1111 1111 1111",
  ])("rejects restricted content: %s", (body) => {
    expect(
      secureMessageDemoSchema.safeParse({ topic: "general", body }).success,
    ).toBe(false);
  });

  it("accepts only the bounded fictional claim selections", () => {
    expect(
      claimReportDemoSchema.safeParse({
        policyId: "DEMO-HOME-1042",
        incidentType: "weather",
        occurredAt: "2026-08-01",
      }).success,
    ).toBe(true);
    expect(
      claimReportDemoSchema.safeParse({
        policyId: "REAL-POLICY-123",
        incidentType: "weather",
        occurredAt: "2026-08-01",
      }).success,
    ).toBe(false);
  });
});
