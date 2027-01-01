import type { Metadata } from "next";

import { DemoPageHeader } from "@/components/demo/demo-page-header";
import { DemoResultView } from "@/components/demo/demo-result-view";
import { DemoScenarioControls } from "@/components/demo/demo-scenario-controls";
import { PolicySummaryCard } from "@/components/demo/policy-summary-card";
import { mockProviders } from "@/lib/demo/providers";
import { scenarioFromSearchParams } from "@/lib/demo/scenarios";

export const metadata: Metadata = { title: "Policies" };

export default async function PoliciesPage({
  searchParams,
}: {
  searchParams: Promise<{ scenario?: string | string[] }>;
}) {
  const scenario = await scenarioFromSearchParams(searchParams);
  const result = await mockProviders.policies.list(scenario);

  return (
    <>
      <DemoPageHeader
        eyebrow="Fictional policy file"
        title="Policies"
        description="Sample records show how coverage could be organized. They are not evidence of insurance or coverage."
      />
      <DemoScenarioControls current={scenario} />
      <section aria-label="Sample policies" className="mt-9">
        <DemoResultView result={result} emptyTitle="No sample policies">
          {(policies, reference) => (
            <>
              <p className="mb-4 font-mono text-xs font-bold text-ink/48">
                {reference}
              </p>
              <div className="grid gap-5 xl:grid-cols-2">
                {policies.map((policy) => (
                  <PolicySummaryCard key={policy.id} policy={policy} />
                ))}
              </div>
            </>
          )}
        </DemoResultView>
      </section>
    </>
  );
}
