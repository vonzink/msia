"use client";

import { DemoWorkflowForm, type DemoWorkflowField } from "./demo-workflow-form";

import { demoDisclosures } from "@/lib/demo/disclosures";
import { mockProviders } from "@/lib/demo/providers";
import type { MessagingProvider } from "@/lib/integrations/contracts";
import { secureMessageDemoSchema } from "@/lib/validation/workflows";

const fields = [
  {
    name: "topic",
    label: "Message topic",
    description: "Choose a broad topic only.",
    kind: "select",
    options: [
      { value: "renewal", label: "Renewal question" },
      { value: "documents", label: "Document question" },
      { value: "service", label: "Service question" },
      { value: "general", label: "General question" },
    ],
  },
  {
    name: "body",
    label: "General message",
    description:
      "Do not include real identifying, policy, claim, payment, medical, or banking details.",
    kind: "textarea",
  },
] as const satisfies readonly DemoWorkflowField[];

export function SecureMessageDemoForm({
  send = mockProviders.messaging.send,
  simulateError = false,
}: {
  send?: MessagingProvider["send"];
  simulateError?: boolean;
}) {
  return (
    <DemoWorkflowForm
      ariaLabel="Demo secure message"
      fields={fields}
      schema={secureMessageDemoSchema}
      disclosure={demoDisclosures.message}
      submitLabel="Create demo message preview"
      submittingLabel="Creating demo message preview…"
      action={(values) =>
        simulateError
          ? Promise.resolve({
              status: "error",
              data: null,
              message:
                "This demo action could not be completed. Please try again.",
            })
          : send(values.body)
      }
    />
  );
}
