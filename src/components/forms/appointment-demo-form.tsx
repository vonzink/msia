"use client";

import { DemoWorkflowForm, type DemoWorkflowField } from "./demo-workflow-form";

import { demoDisclosures } from "@/lib/demo/disclosures";
import { mockProviders } from "@/lib/demo/providers";
import type { SchedulingProvider } from "@/lib/integrations/contracts";
import { appointmentDemoSchema } from "@/lib/validation/workflows";

const fields = [
  {
    name: "slot",
    label: "Sample appointment time",
    description: "Fictional availability only; no calendar is connected.",
    kind: "select",
    options: [
      {
        value: "Tuesday, September 15 at 10:00 AM",
        label: "Tuesday, September 15 at 10:00 AM",
      },
      {
        value: "Wednesday, September 16 at 2:30 PM",
        label: "Wednesday, September 16 at 2:30 PM",
      },
      {
        value: "Friday, September 18 at 9:00 AM",
        label: "Friday, September 18 at 9:00 AM",
      },
    ],
  },
] as const satisfies readonly DemoWorkflowField[];

export function AppointmentDemoForm({
  reserve = mockProviders.scheduling.reserve,
  simulateError = false,
}: {
  reserve?: SchedulingProvider["reserve"];
  simulateError?: boolean;
}) {
  return (
    <DemoWorkflowForm
      ariaLabel="Demo appointment"
      fields={fields}
      schema={appointmentDemoSchema}
      disclosure={demoDisclosures.appointment}
      submitLabel="Create demo appointment preview"
      submittingLabel="Creating demo appointment preview…"
      action={(values) =>
        simulateError
          ? Promise.resolve({
              status: "error",
              data: null,
              message:
                "This demo action could not be completed. Please try again.",
            })
          : reserve(values.slot)
      }
    />
  );
}
