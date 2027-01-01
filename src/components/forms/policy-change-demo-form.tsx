"use client";

import { DemoWorkflowForm, type DemoWorkflowField } from "./demo-workflow-form";

import { demoDisclosures } from "@/lib/demo/disclosures";
import { mockProviders } from "@/lib/demo/providers";
import type { AgencyManagementProvider } from "@/lib/integrations/contracts";
import { policyChangeDemoSchema } from "@/lib/validation/workflows";

const fields = [
  {
    name: "changeType",
    label: "Change category",
    description: "Choose a general topic, not a coverage instruction.",
    kind: "select",
    options: [
      { value: "vehicle", label: "Vehicle or driver question" },
      { value: "property", label: "Property question" },
      { value: "coverage-question", label: "Coverage question" },
      { value: "other", label: "Other general question" },
    ],
  },
  {
    name: "summary",
    label: "General summary",
    description:
      "Do not include real policy numbers, identities, payment data, or health details.",
    kind: "textarea",
  },
] as const satisfies readonly DemoWorkflowField[];

export function PolicyChangeDemoForm({
  submitServiceRequest = mockProviders.agencyManagement.submitServiceRequest,
  simulateError = false,
}: {
  submitServiceRequest?: AgencyManagementProvider["submitServiceRequest"];
  simulateError?: boolean;
}) {
  return (
    <DemoWorkflowForm
      ariaLabel="Demo policy change"
      fields={fields}
      schema={policyChangeDemoSchema}
      disclosure={demoDisclosures.policyChange}
      submitLabel="Create demo policy-change preview"
      submittingLabel="Creating demo service preview…"
      action={(values) =>
        simulateError
          ? Promise.resolve({
              status: "error",
              data: null,
              message:
                "This demo action could not be completed. Please try again.",
            })
          : submitServiceRequest({
              kind: "policy-change",
              summary: values.summary,
            })
      }
    />
  );
}
