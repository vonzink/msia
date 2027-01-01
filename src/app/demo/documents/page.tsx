import type { Metadata } from "next";

import { DemoPageHeader } from "@/components/demo/demo-page-header";
import { DemoResultView } from "@/components/demo/demo-result-view";
import { DemoScenarioControls } from "@/components/demo/demo-scenario-controls";
import { DocumentRow } from "@/components/demo/document-row";
import { mockProviders } from "@/lib/demo/providers";
import { scenarioFromSearchParams } from "@/lib/demo/scenarios";

export const metadata: Metadata = { title: "Documents" };

export default async function DocumentsPage({
  searchParams,
}: {
  searchParams: Promise<{ scenario?: string | string[] }>;
}) {
  const scenario = await scenarioFromSearchParams(searchParams);
  const result = await mockProviders.documents.list(scenario);

  return (
    <>
      <DemoPageHeader
        eyebrow="Sample document file"
        title="Documents"
        description="Preview fictional document labels and the planned interaction. No file is created, retrieved, or downloaded."
      />
      <DemoScenarioControls current={scenario} />
      <section
        aria-label="Sample documents"
        className="mt-9 border border-pine/14"
      >
        <DemoResultView result={result} emptyTitle="No sample documents">
          {(documents) => (
            <div>
              {documents.map((document) => (
                <DocumentRow key={document.id} document={document} />
              ))}
            </div>
          )}
        </DemoResultView>
      </section>
    </>
  );
}
