import type { Metadata } from "next";

import { BillingSummary } from "@/components/demo/billing-summary";
import { DemoPageHeader } from "@/components/demo/demo-page-header";
import { DemoResultView } from "@/components/demo/demo-result-view";
import { DemoScenarioControls } from "@/components/demo/demo-scenario-controls";
import { PaymentRoutingDemoForm } from "@/components/forms/payment-routing-demo-form";
import { mockProviders } from "@/lib/demo/providers";
import { scenarioFromSearchParams } from "@/lib/demo/scenarios";

export const metadata: Metadata = { title: "Payments" };

export default async function PaymentsPage({
  searchParams,
}: {
  searchParams: Promise<{ scenario?: string | string[] }>;
}) {
  const scenario = await scenarioFromSearchParams(searchParams);
  const result = await mockProviders.payments.summary(scenario);

  return (
    <>
      <DemoPageHeader
        eyebrow="Fictional billing file"
        title="Payments"
        description="Review a sample billing summary and preview a carrier-routing handoff. This site never accepts payment credentials."
      />
      <DemoScenarioControls current={scenario} />

      <section aria-label="Sample billing summary" className="mt-9">
        <DemoResultView result={result} emptyTitle="No sample billing summary">
          {(summary) => <BillingSummary summary={summary} />}
        </DemoResultView>
      </section>

      <section
        aria-labelledby="payment-route-form"
        className="mt-12 grid gap-8 lg:grid-cols-[0.62fr_1.38fr]"
      >
        <div>
          <p className="text-xs font-bold tracking-[0.1em] text-wheat-ink uppercase">
            Routing demonstration
          </p>
          <h2 id="payment-route-form" className="mt-3 text-3xl">
            Preview the carrier path
          </h2>
          <p className="mt-4 leading-7 text-ink/65">
            The interaction ends in a local confirmation. It does not open a
            carrier site, transfer an amount, or collect financial information.
          </p>
        </div>
        <div className="border border-pine/14 bg-white p-5 sm:p-7">
          <PaymentRoutingDemoForm simulateError={scenario === "error"} />
        </div>
      </section>
    </>
  );
}
