import { CalendarRange } from "lucide-react";

import type { DemoPolicy } from "@/lib/integrations/types";

export function RenewalTimeline({
  policies,
}: {
  policies: readonly DemoPolicy[];
}) {
  const orderedPolicies = [...policies].sort((a, b) =>
    a.renewalDate.localeCompare(b.renewalDate),
  );

  return (
    <ol className="border-l-2 border-prairie pl-6">
      {orderedPolicies.map((policy) => (
        <li key={policy.id} className="relative pb-9 last:pb-0">
          <span
            aria-hidden="true"
            className="absolute top-1 -left-[2.08rem] grid size-4 place-items-center rounded-full border-4 border-paper bg-pine"
          />
          <div className="border border-pine/14 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl">{policy.label}</h2>
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-wheat-ink">
                <CalendarRange aria-hidden="true" size={16} />
                <time dateTime={policy.renewalDate}>{policy.renewalDate}</time>
              </span>
            </div>
            <p className="mt-3 text-sm leading-6 text-ink/64">
              Fictional renewal marker only. No renewal terms, offer, or action
              is represented.
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
