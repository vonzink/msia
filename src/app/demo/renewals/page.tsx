import type { Metadata } from "next";

import { DemoPageHeader } from "@/components/demo/demo-page-header";
import { DemoResultView } from "@/components/demo/demo-result-view";
import { DemoScenarioControls } from "@/components/demo/demo-scenario-controls";
import { RenewalTimeline } from "@/components/demo/renewal-timeline";
import { mockProviders } from "@/lib/demo/providers";
import { scenarioFromSearchParams } from "@/lib/demo/scenarios";

export const metadata: Metadata = { title: "Renewals" };

export default async function RenewalsPage({
  searchParams,
}: {
  searchParams: Promise<{ scenario?: string | string[] }>;
}) {
  const scenario = await scenarioFromSearchParams(searchParams);
  const result = await mockProviders.policies.list(scenario);

  return (
    <>
      <DemoPageHeader
        eyebrow="Fictional planning timeline"
        title="Renewals"
        description="Sample dates show a future review sequence. They are not renewal notices, offers, or confirmed coverage actions."
      />
      <DemoScenarioControls current={scenario} />
      <section aria-label="Sample renewal timeline" className="mt-9">
        <DemoResultView result={result} emptyTitle="No sample renewals">
          {(policies) => <RenewalTimeline policies={policies} />}
        </DemoResultView>
      </section>
    </>
  );
}
