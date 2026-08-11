"use client";

import { DemoWorkflowForm, type DemoWorkflowField } from "./demo-workflow-form";

import { demoDisclosures } from "@/lib/demo/disclosures";
import { mockProviders } from "@/lib/demo/providers";
import type { DocumentsProvider } from "@/lib/integrations/contracts";
import { certificateRequestDemoSchema } from "@/lib/validation/workflows";

const fields = [
  {
    name: "policyId",
    label: "Sample policy",
    description: "Only fictional DEMO identifiers are available.",
    kind: "select",
    options: [
      { value: "DEMO-HOME-1042", label: "Sample Home Policy" },
      { value: "DEMO-AUTO-2087", label: "Sample Auto Policy" },
      { value: "DEMO-BIZ-3114", label: "Sample Business Policy" },
    ],
  },
  {
    name: "purpose",
    label: "Certificate purpose",
    description:
      "Choose a generic purpose; no recipient details are collected.",
    kind: "select",
    options: [
      { value: "vendor", label: "Vendor request" },
      { value: "landlord", label: "Landlord request" },
      { value: "lender", label: "Lender request" },
      { value: "general", label: "General example" },
    ],
  },
] as const satisfies readonly DemoWorkflowField[];

export function CertificateRequestDemoForm({
  request = mockProviders.documents.request,
  simulateError = false,
}: {
  request?: DocumentsProvider["request"];
  simulateError?: boolean;
}) {
  return (
    <DemoWorkflowForm
      ariaLabel="Demo certificate request"
      fields={fields}
      schema={certificateRequestDemoSchema}
      disclosure={demoDisclosures.document}
      submitLabel="Create demo certificate preview"
      submittingLabel="Creating demo document preview…"
      action={() =>
        simulateError
          ? Promise.resolve({
              status: "error",
              data: null,
              message:
                "This demo action could not be completed. Please try again.",
            })
          : request("certificate")
      }
    />
  );
}
