"use client";

import { DemoWorkflowForm, type DemoWorkflowField } from "./demo-workflow-form";

import { demoDisclosures } from "@/lib/demo/disclosures";
import { mockProviders } from "@/lib/demo/providers";
import type { PaymentsProvider } from "@/lib/integrations/contracts";
import { paymentRoutingDemoSchema } from "@/lib/validation/workflows";

const fields = [
  {
    name: "routeId",
    label: "Sample payment destination",
    description: "No amount, card, bank, or account information is requested.",
    kind: "select",
    options: [
      {
        value: "DEMO-ROUTE-PAYMENTS",
        label: "Sample Auto Carrier · fictional billing route",
      },
    ],
  },
] as const satisfies readonly DemoWorkflowField[];

export function PaymentRoutingDemoForm({
  routeToCarrier = mockProviders.payments.routeToCarrier,
  simulateError = false,
}: {
  routeToCarrier?: PaymentsProvider["routeToCarrier"];
  simulateError?: boolean;
}) {
  return (
    <DemoWorkflowForm
      ariaLabel="Demo payment routing"
      fields={fields}
      schema={paymentRoutingDemoSchema}
      disclosure={demoDisclosures.payment}
      submitLabel="Preview carrier payment route"
      submittingLabel="Preparing route preview…"
      action={() =>
        simulateError
          ? Promise.resolve({
              status: "error",
              data: null,
              message:
                "This demo action could not be completed. Please try again.",
            })
          : routeToCarrier()
      }
    />
  );
}
