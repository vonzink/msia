import type { Metadata } from "next";

import { DemoPageHeader } from "@/components/demo/demo-page-header";
import { DemoResultView } from "@/components/demo/demo-result-view";
import { DemoScenarioControls } from "@/components/demo/demo-scenario-controls";
import { ServiceRequestStatus } from "@/components/demo/service-request-status";
import { CertificateRequestDemoForm } from "@/components/forms/certificate-request-demo-form";
import { PolicyChangeDemoForm } from "@/components/forms/policy-change-demo-form";
import { mockProviders } from "@/lib/demo/providers";
import { scenarioFromSearchParams } from "@/lib/demo/scenarios";

export const metadata: Metadata = { title: "Service Requests" };

export default async function ServiceRequestsPage({
  searchParams,
}: {
  searchParams: Promise<{ scenario?: string | string[] }>;
}) {
  const scenario = await scenarioFromSearchParams(searchParams);
  const result =
    await mockProviders.agencyManagement.listServiceRequests(scenario);

  return (
    <>
      <DemoPageHeader
        eyebrow="Fictional service file"
        title="Service requests"
        description="Review sample request statuses and try local-only policy-change and certificate previews. Neither creates a real request."
      />
      <DemoScenarioControls current={scenario} />

      <section aria-labelledby="sample-service-history" className="mt-9">
        <h2 id="sample-service-history" className="mb-5 text-2xl">
          Sample request history
        </h2>
        <DemoResultView result={result} emptyTitle="No sample service requests">
          {(requests) => <ServiceRequestStatus requests={requests} />}
        </DemoResultView>
      </section>

      <div className="mt-12 grid gap-8 xl:grid-cols-2">
        <section
          aria-labelledby="policy-change-demo"
          className="border border-pine/14 bg-white p-5 sm:p-7"
        >
          <h2 id="policy-change-demo" className="mb-6 text-2xl">
            Policy-change preview
          </h2>
          <PolicyChangeDemoForm simulateError={scenario === "error"} />
        </section>
        <section
          id="certificate-request"
          aria-labelledby="certificate-demo"
          className="scroll-mt-24 border border-pine/14 bg-white p-5 sm:p-7"
        >
          <h2 id="certificate-demo" className="mb-6 text-2xl">
            Certificate preview
          </h2>
          <CertificateRequestDemoForm simulateError={scenario === "error"} />
        </section>
      </div>
    </>
  );
}
