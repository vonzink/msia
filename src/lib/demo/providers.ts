import type { MockProviders } from "@/lib/integrations/contracts";
import type { DemoScenario } from "@/lib/integrations/types";

import { demoFixtures } from "./fixtures";
import { resolveDemoScenario } from "./scenarios";

const success = <T>(data: T, reference: string) =>
  resolveDemoScenario(data, "success", reference);

export const mockProviders: MockProviders = Object.freeze({
  policies: Object.freeze({
    list: (scenario?: DemoScenario) =>
      resolveDemoScenario(demoFixtures.policies, scenario, "DEMO-POLICIES-001"),
  }),
  documents: Object.freeze({
    list: (scenario?: DemoScenario) =>
      resolveDemoScenario(
        demoFixtures.documents,
        scenario,
        "DEMO-DOCUMENTS-001",
      ),
    request: () =>
      success(
        Object.freeze({ label: "Sample document request preview" }),
        "DEMO-DOCUMENT-REQUEST-001",
      ),
  }),
  claims: Object.freeze({
    list: (scenario?: DemoScenario) =>
      resolveDemoScenario(demoFixtures.claims, scenario, "DEMO-CLAIMS-001"),
    report: () =>
      success(
        Object.freeze({ label: "Sample claim report preview" }),
        "DEMO-CLAIM-REPORT-001",
      ),
  }),
  payments: Object.freeze({
    summary: (scenario?: DemoScenario) =>
      resolveDemoScenario(demoFixtures.billing, scenario, "DEMO-BILLING-001"),
    routeToCarrier: () =>
      success(
        Object.freeze({ label: "Sample carrier payment route preview" }),
        "DEMO-PAYMENT-ROUTE-001",
      ),
  }),
  messaging: Object.freeze({
    list: (scenario?: DemoScenario) =>
      resolveDemoScenario(demoFixtures.messages, scenario, "DEMO-MESSAGES-001"),
    send: () =>
      success(
        Object.freeze({ label: "Sample message preview" }),
        "DEMO-MESSAGE-001",
      ),
  }),
  scheduling: Object.freeze({
    slots: (scenario?: DemoScenario) =>
      resolveDemoScenario(
        demoFixtures.appointmentSlots,
        scenario,
        "DEMO-SLOTS-001",
      ),
    reserve: () =>
      success(
        Object.freeze({ label: "Sample appointment preview" }),
        "DEMO-APPOINTMENT-001",
      ),
  }),
  auth: Object.freeze({
    status: () =>
      success(
        Object.freeze({
          productionConnected: false as const,
          label: "Production client login is not connected",
        }),
        "DEMO-AUTH-STATUS-001",
      ),
  }),
  agencyManagement: Object.freeze({
    listServiceRequests: (scenario?: DemoScenario) =>
      resolveDemoScenario(
        demoFixtures.serviceRequests,
        scenario,
        "DEMO-SERVICE-REQUESTS-001",
      ),
    submitServiceRequest: () =>
      success(
        Object.freeze({ label: "Sample service request preview" }),
        "DEMO-SERVICE-REQUEST-001",
      ),
  }),
  carrierPortal: Object.freeze({
    routes: (scenario?: DemoScenario) =>
      resolveDemoScenario(
        demoFixtures.carrierRoutes,
        scenario,
        "DEMO-CARRIER-ROUTES-001",
      ),
  }),
  leadRouting: Object.freeze({
    preview: () =>
      success(
        Object.freeze({ label: "Sample lead-routing preview" }),
        "DEMO-LEAD-ROUTE-001",
      ),
  }),
});
