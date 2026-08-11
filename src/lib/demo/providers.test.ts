import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { demoDisclosures } from "@/lib/demo/disclosures";
import { demoFixtures } from "@/lib/demo/fixtures";
import { mockProviders } from "@/lib/demo/providers";

describe("mock insurance providers", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("returns deterministic fictional policy data for the success scenario", async () => {
    const result = await mockProviders.policies.list("success");

    expect(result.status).toBe("success");
    if (result.status === "success") {
      expect(result.data).toHaveLength(3);
      expect(result.demoReference).toMatch(/^DEMO-/);
      expect(result.data.every((policy) => policy.id.startsWith("DEMO-"))).toBe(
        true,
      );
      expect(result.data.map((policy) => policy.carrierLabel)).toEqual(
        expect.arrayContaining(["Sample Home Carrier", "Sample Auto Carrier"]),
      );
    }
    expect(globalThis.fetch).not.toHaveBeenCalled();
  });

  it.each(["empty", "unavailable", "error"] as const)(
    "resolves the %s scenario without network activity",
    async (scenario) => {
      const result = await mockProviders.documents.list(scenario);

      if (scenario === "empty") {
        expect(result).toEqual({ status: "empty", data: null });
      }
      if (scenario === "unavailable") {
        expect(result.status).toBe("unavailable");
        if (result.status === "unavailable") {
          expect(result.reason).toMatch(/demo/i);
        }
      }
      if (scenario === "error") {
        expect(result.status).toBe("error");
        if (result.status === "error") {
          expect(result.message).toBe(
            "This demo view could not be loaded. Please try again.",
          );
        }
      }
      expect(globalThis.fetch).not.toHaveBeenCalled();
    },
  );

  it("keeps fixtures deeply frozen and independent from submitted values", async () => {
    expect(Object.isFrozen(demoFixtures)).toBe(true);
    expect(Object.isFrozen(demoFixtures.policies)).toBe(true);
    expect(demoFixtures.policies.every(Object.isFrozen)).toBe(true);

    const result = await mockProviders.messaging.send(
      "private value that must not be echoed",
    );

    expect(result.status).toBe("success");
    if (result.status === "success") {
      expect(JSON.stringify(result.data)).not.toContain("private value");
    }
    expect(globalThis.fetch).not.toHaveBeenCalled();
  });

  it("supports every integration boundary without fetch", async () => {
    const results = await Promise.all([
      mockProviders.documents.request("certificate"),
      mockProviders.claims.list(),
      mockProviders.claims.report({
        policyId: "DEMO-HOME-1042",
        incidentType: "weather",
        occurredAt: "2026-07-18",
      }),
      mockProviders.payments.summary(),
      mockProviders.payments.routeToCarrier(),
      mockProviders.messaging.list(),
      mockProviders.scheduling.slots(),
      mockProviders.scheduling.reserve("Tuesday at 10:00 AM"),
      mockProviders.auth.status(),
      mockProviders.agencyManagement.listServiceRequests(),
      mockProviders.agencyManagement.submitServiceRequest({
        kind: "question",
        summary: "A private question",
      }),
      mockProviders.carrierPortal.routes(),
      mockProviders.leadRouting.preview({
        kind: "contact",
        summary: "Private contact text",
      }),
    ]);

    expect(results.every((result) => result.status === "success")).toBe(true);
    expect(globalThis.fetch).not.toHaveBeenCalled();
  });

  it("publishes exact immutable non-action disclosures", () => {
    expect(Object.isFrozen(demoDisclosures)).toBe(true);
    expect(demoDisclosures).toEqual({
      quote: "No quote was requested and no information was sent or stored.",
      claim: "No claim was filed.",
      payment: "No payment was made and no payment details were collected.",
      policyChange: "No coverage was changed, bound, canceled, or renewed.",
      document: "No document was requested, created, or downloaded.",
      message: "No message was sent or stored.",
      appointment: "No appointment was scheduled.",
      login: "No account was accessed and no credentials were collected.",
    });
  });
});
