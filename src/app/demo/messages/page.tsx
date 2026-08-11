import type { Metadata } from "next";

import { DemoPageHeader } from "@/components/demo/demo-page-header";
import { DemoResultView } from "@/components/demo/demo-result-view";
import { DemoScenarioControls } from "@/components/demo/demo-scenario-controls";
import { MessageThread } from "@/components/demo/message-thread";
import { SecureMessageDemoForm } from "@/components/forms/secure-message-demo-form";
import { mockProviders } from "@/lib/demo/providers";
import { scenarioFromSearchParams } from "@/lib/demo/scenarios";

export const metadata: Metadata = { title: "Messages" };

export default async function MessagesPage({
  searchParams,
}: {
  searchParams: Promise<{ scenario?: string | string[] }>;
}) {
  const scenario = await scenarioFromSearchParams(searchParams);
  const result = await mockProviders.messaging.list(scenario);

  return (
    <>
      <DemoPageHeader
        eyebrow="Fictional message file"
        title="Messages"
        description="Read a sample thread and compose a local-only message preview. No message is sent, stored, or attached to a client record."
      />
      <DemoScenarioControls current={scenario} />

      <section aria-label="Sample message thread" className="mt-9">
        <DemoResultView result={result} emptyTitle="No sample messages">
          {(messages) => <MessageThread messages={messages} />}
        </DemoResultView>
      </section>

      <section
        aria-labelledby="message-demo-form"
        className="mt-12 grid gap-8 lg:grid-cols-[0.62fr_1.38fr]"
      >
        <div>
          <p className="text-xs font-bold tracking-[0.1em] text-wheat-ink uppercase">
            Messaging demonstration
          </p>
          <h2 id="message-demo-form" className="mt-3 text-3xl">
            Compose a sample message
          </h2>
          <p className="mt-4 leading-7 text-ink/65">
            Use generic demonstration text only. Real client or policy
            information does not belong in this preview.
          </p>
        </div>
        <div className="border border-pine/14 bg-white p-5 sm:p-7">
          <SecureMessageDemoForm simulateError={scenario === "error"} />
        </div>
      </section>
    </>
  );
}
