"use client";

import { DemoWorkflowForm, type DemoWorkflowField } from "./demo-workflow-form";

import { demoDisclosures } from "@/lib/demo/disclosures";
import { mockProviders } from "@/lib/demo/providers";
import type { ClaimsProvider } from "@/lib/integrations/contracts";
import { claimReportDemoSchema } from "@/lib/validation/workflows";

const fields = [
  {
    name: "policyId",
    label: "Sample policy",
    description: "Fictional identifiers only.",
    kind: "select",
    options: [
      { value: "DEMO-HOME-1042", label: "Sample Home Policy" },
      { value: "DEMO-AUTO-2087", label: "Sample Auto Policy" },
      { value: "DEMO-BIZ-3114", label: "Sample Business Policy" },
    ],
  },
  {
    name: "incidentType",
    label: "Incident category",
    description:
      "Keep this broad; do not enter medical or identifying details.",
    kind: "select",
    options: [
      { value: "weather", label: "Weather event" },
      { value: "vehicle", label: "Vehicle incident" },
      { value: "property", label: "Property incident" },
      { value: "other", label: "Other general category" },
    ],
  },
  {
    name: "occurredAt",
    label: "Incident date",
    description: "Choose a fictional date for this demonstration.",
    kind: "date",
  },
] as const satisfies readonly DemoWorkflowField[];

export function ClaimReportDemoForm({
  report = mockProviders.claims.report,
  simulateError = false,
}: {
  report?: ClaimsProvider["report"];
  simulateError?: boolean;
}) {
  return (
    <DemoWorkflowForm
      ariaLabel="Demo claim report"
      fields={fields}
      schema={claimReportDemoSchema}
      disclosure={demoDisclosures.claim}
      submitLabel="Create demo claim preview"
      submittingLabel="Creating demo claim preview…"
      action={(values) =>
        simulateError
          ? Promise.resolve({
              status: "error",
              data: null,
              message:
                "This demo action could not be completed. Please try again.",
            })
          : report({
              policyId: values.policyId,
              incidentType: values.incidentType,
              occurredAt: values.occurredAt,
            })
      }
    />
  );
}
