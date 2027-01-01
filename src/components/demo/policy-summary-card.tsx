import { CarFront, House, Store } from "lucide-react";

import { StatusChip } from "@/components/ui/status-chip";
import type { DemoPolicy } from "@/lib/integrations/types";

const policyIcons = {
  home: House,
  auto: CarFront,
  business: Store,
} as const;

function formatDate(value: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}

export function PolicySummaryCard({ policy }: { policy: DemoPolicy }) {
  const Icon = policyIcons[policy.policyType];

  return (
    <article className="relative border border-pine/16 bg-white p-6 shadow-[6px_6px_0_var(--prairie)]">
      <div
        className="absolute top-0 left-6 h-1 w-20 bg-wheat"
        aria-hidden="true"
      />
      <div className="flex items-start justify-between gap-4">
        <div className="flex gap-3">
          <span className="grid size-10 shrink-0 place-items-center bg-prairie/28 text-pine">
            <Icon aria-hidden="true" size={21} />
          </span>
          <div>
            <h2 className="text-xl">{policy.label}</h2>
            <p className="mt-1 font-mono text-xs font-bold tracking-[0.05em] text-ink/55">
              {policy.id}
            </p>
          </div>
        </div>
        <StatusChip>
          {policy.status === "renewal-demo"
            ? "Renewal sample"
            : "Active sample"}
        </StatusChip>
      </div>
      <dl className="mt-7 grid grid-cols-2 gap-x-5 gap-y-4 border-t border-pine/12 pt-5 text-sm">
        <div className="col-span-2">
          <dt className="text-xs font-bold tracking-[0.08em] text-ink/50 uppercase">
            Fictional carrier
          </dt>
          <dd className="mt-1 font-bold text-pine">{policy.carrierLabel}</dd>
        </div>
        <div>
          <dt className="text-xs font-bold tracking-[0.08em] text-ink/50 uppercase">
            Effective
          </dt>
          <dd className="mt-1 text-ink/72">
            <time dateTime={policy.effectiveDate}>
              {formatDate(policy.effectiveDate)}
            </time>
          </dd>
        </div>
        <div>
          <dt className="text-xs font-bold tracking-[0.08em] text-ink/50 uppercase">
            Renewal
          </dt>
          <dd className="mt-1 text-ink/72">
            <time dateTime={policy.renewalDate}>
              {formatDate(policy.renewalDate)}
            </time>
          </dd>
        </div>
      </dl>
    </article>
  );
}
