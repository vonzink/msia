import type { Metadata } from "next";

import { AppointmentCard } from "@/components/demo/appointment-card";
import { DemoPageHeader } from "@/components/demo/demo-page-header";
import { DemoResultView } from "@/components/demo/demo-result-view";
import { DemoScenarioControls } from "@/components/demo/demo-scenario-controls";
import { AppointmentDemoForm } from "@/components/forms/appointment-demo-form";
import { mockProviders } from "@/lib/demo/providers";
import { scenarioFromSearchParams } from "@/lib/demo/scenarios";

export const metadata: Metadata = { title: "Appointments" };

export default async function AppointmentsPage({
  searchParams,
}: {
  searchParams: Promise<{ scenario?: string | string[] }>;
}) {
  const scenario = await scenarioFromSearchParams(searchParams);
  const result = await mockProviders.scheduling.slots(scenario);

  return (
    <>
      <DemoPageHeader
        eyebrow="Fictional scheduling file"
        title="Appointments"
        description="Preview sample availability and a local confirmation. No calendar, staff member, or scheduling service is connected."
      />
      <DemoScenarioControls current={scenario} />

      <section aria-labelledby="sample-times" className="mt-9">
        <h2 id="sample-times" className="mb-5 text-2xl">
          Sample times
        </h2>
        <DemoResultView
          result={result}
          emptyTitle="No sample appointment times"
        >
          {(slots) => (
            <div className="grid gap-5 md:grid-cols-3">
              {slots.map((slot) => (
                <AppointmentCard key={slot} slot={slot} />
              ))}
            </div>
          )}
        </DemoResultView>
      </section>

      <section
        aria-labelledby="appointment-demo-form"
        className="mt-12 grid gap-8 lg:grid-cols-[0.62fr_1.38fr]"
      >
        <div>
          <p className="text-xs font-bold tracking-[0.1em] text-wheat-ink uppercase">
            Scheduling demonstration
          </p>
          <h2 id="appointment-demo-form" className="mt-3 text-3xl">
            Preview a time selection
          </h2>
          <p className="mt-4 leading-7 text-ink/65">
            Selecting a fictional time creates only an on-screen confirmation
            for this browser view.
          </p>
        </div>
        <div className="border border-pine/14 bg-white p-5 sm:p-7">
          <AppointmentDemoForm simulateError={scenario === "error"} />
        </div>
      </section>
    </>
  );
}
