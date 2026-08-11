import { describe, expect, it } from "vitest";

import {
  contactSchema,
  createDemoReference,
  fileMetadataSchema,
  quoteSchema,
  referralSchema,
} from "@/lib/validation/forms";

const safeBase = {
  fullName: "Taylor Morgan",
  email: "taylor@example.com",
};

describe("public demo form validation", () => {
  it("rejects empty names and malformed email addresses", () => {
    expect(
      quoteSchema.safeParse({
        ...safeBase,
        fullName: "",
        email: "not-an-email",
        coverageInterest: "personal",
        phone: "",
        message: "",
      }).success,
    ).toBe(false);

    expect(
      contactSchema.safeParse({
        ...safeBase,
        fullName: "",
        email: "missing-at-sign",
        topic: "general",
        message: "A general question",
      }).success,
    ).toBe(false);
  });

  it("rejects unsupported or oversized file metadata", () => {
    expect(
      fileMetadataSchema.safeParse({
        name: "policy.exe",
        size: 400,
        type: "application/x-msdownload",
      }).success,
    ).toBe(false);
    expect(
      fileMetadataSchema.safeParse({
        name: "inspection.pdf",
        size: 10_000_001,
        type: "application/pdf",
      }).success,
    ).toBe(false);
  });

  it.each([
    "My policy number is 123456789",
    "Here is my credit card 4111 1111 1111 1111",
    "My Social Security number is 123-45-6789",
    "Use bank routing number 021000021",
  ])("rejects sensitive-looking message content: %s", (message) => {
    expect(
      referralSchema.safeParse({
        ...safeBase,
        organization: "Example Partners",
        opportunitySummary: message,
      }).success,
    ).toBe(false);
  });

  it("creates a deterministic demo reference from an injected clock", () => {
    const now = () => new Date("2026-08-10T21:19:30.000Z");

    expect(createDemoReference("QUOTE", now)).toBe("DEMO-QUOTE-20260810211930");
  });
});
