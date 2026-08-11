import type { Metadata } from "next";

import { ClaimTimeline } from "@/components/demo/claim-timeline";
import { DemoPageHeader } from "@/components/demo/demo-page-header";
import { DemoResultView } from "@/components/demo/demo-result-view";
import { DemoScenarioControls } from "@/components/demo/demo-scenario-controls";
import { ClaimReportDemoForm } from "@/components/forms/claim-report-demo-form";
import { mockProviders } from "@/lib/demo/providers";
import { scenarioFromSearchParams } from "@/lib/demo/scenarios";

export const metadata: Metadata = { title: "Claims" };

export default async function ClaimsPage({
  searchParams,
}: {
  searchParams: Promise<{ scenario?: string | string[] }>;
}) {
  const scenario = await scenarioFromSearchParams(searchParams);
  const result = await mockProviders.claims.list(scenario);

  return (
    <>
      <DemoPageHeader
        eyebrow="Fictional claim file"
        title="Claims"
        description="Review sample claim stages, then exercise a local-only report preview. No incident data reaches an agency or carrier."
      />
      <DemoScenarioControls current={scenario} />

      <section aria-labelledby="sample-claim-history" className="mt-9">
        <h2 id="sample-claim-history" className="mb-5 text-2xl">
          Sample claim history
        </h2>
        <DemoResultView result={result} emptyTitle="No sample claims">
          {(claims) => <ClaimTimeline claims={claims} />}
        </DemoResultView>
      </section>

      <section
        aria-labelledby="claim-preview-form"
        className="mt-12 grid gap-8 lg:grid-cols-[0.62fr_1.38fr]"
      >
        <div>
          <p className="text-xs font-bold tracking-[0.1em] text-wheat-ink uppercase">
            Interactive demonstration
          </p>
          <h2 id="claim-preview-form" className="mt-3 text-3xl">
            Preview a claim report
          </h2>
          <p className="mt-4 leading-7 text-ink/65">
            Use only fictional selections. A real incident requires the
            confirmed reporting path on current policy or carrier materials.
          </p>
        </div>
        <div className="border border-pine/14 bg-white p-5 sm:p-7">
          <ClaimReportDemoForm simulateError={scenario === "error"} />
        </div>
      </section>
    </>
  );
}
