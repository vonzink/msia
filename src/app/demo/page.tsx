import type { Metadata } from "next";
import {
  ArrowRight,
  Files,
  MessageSquareText,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";

import { DemoPageHeader } from "@/components/demo/demo-page-header";
import { DemoResultView } from "@/components/demo/demo-result-view";
import { DemoScenarioControls } from "@/components/demo/demo-scenario-controls";
import { PolicySummaryCard } from "@/components/demo/policy-summary-card";
import { StatusChip } from "@/components/ui/status-chip";
import { mockProviders } from "@/lib/demo/providers";
import { scenarioFromSearchParams } from "@/lib/demo/scenarios";

export const metadata: Metadata = {
  title: "Overview",
};

const quickPaths = [
  {
    label: "Review sample documents",
    description: "See fictional declarations, an ID card, and a certificate.",
    href: "/demo/documents",
    icon: Files,
  },
  {
    label: "Preview service requests",
    description: "Explore local-only policy and certificate workflows.",
    href: "/demo/service-requests",
    icon: ShieldCheck,
  },
  {
    label: "Open sample messages",
    description: "Read and compose fictional, non-persistent messages.",
    href: "/demo/messages",
    icon: MessageSquareText,
  },
] as const;

export default async function DemoOverviewPage({
  searchParams,
}: {
  searchParams: Promise<{ scenario?: string | string[] }>;
}) {
  const scenario = await scenarioFromSearchParams(searchParams);
  const policies = await mockProviders.policies.list(scenario);

  return (
    <>
      <DemoPageHeader
        eyebrow="Sample coverage desk"
        title="Overview"
        description="A fictional policy-and-service workspace for evaluating the future client experience. It is not a client account."
        actions={<StatusChip>Demo data current</StatusChip>}
      />
      <DemoScenarioControls current={scenario} />

      <section aria-labelledby="coverage-files" className="mt-9">
        <div className="flex items-end justify-between gap-5">
          <div>
            <p className="text-xs font-bold tracking-[0.1em] text-wheat-ink uppercase">
              Sample records
            </p>
            <h2 id="coverage-files" className="mt-2 text-2xl">
              Coverage files
            </h2>
          </div>
          <Link
            href="/demo/policies"
            className="text-sm font-bold text-pine underline decoration-wheat decoration-2 underline-offset-4"
          >
            View all policies
          </Link>
        </div>
        <div className="mt-5">
          <DemoResultView result={policies} emptyTitle="No sample policies">
            {(data) => (
              <div className="grid gap-5 xl:grid-cols-3">
                {data.map((policy) => (
                  <PolicySummaryCard key={policy.id} policy={policy} />
                ))}
              </div>
            )}
          </DemoResultView>
        </div>
      </section>

      <section aria-labelledby="quick-paths" className="mt-12">
        <p className="text-xs font-bold tracking-[0.1em] text-wheat-ink uppercase">
          Task paths
        </p>
        <h2 id="quick-paths" className="mt-2 text-2xl">
          Continue the sample journey
        </h2>
        <div className="mt-5 divide-y divide-pine/12 border-y border-pine/12 bg-white">
          {quickPaths.map((path) => {
            const Icon = path.icon;
            return (
              <Link
                key={path.href}
                href={path.href}
                prefetch={
                  path.href.includes("service-requests") ||
                  path.href.includes("messages")
                    ? false
                    : undefined
                }
                className="group grid gap-3 px-5 py-5 hover:bg-prairie/12 sm:grid-cols-[auto_1fr_auto] sm:items-center"
              >
                <span className="grid size-10 place-items-center bg-prairie/28 text-pine">
                  <Icon aria-hidden="true" size={20} />
                </span>
                <span>
                  <span className="block font-bold text-pine">
                    {path.label}
                  </span>
                  <span className="mt-0.5 block text-sm text-ink/62">
                    {path.description}
                  </span>
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="hidden text-pine group-hover:translate-x-1 sm:block"
                  size={18}
                />
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
