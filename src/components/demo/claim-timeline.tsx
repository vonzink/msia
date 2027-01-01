import { CircleCheck, Clock3, FileClock } from "lucide-react";

import { StatusChip } from "@/components/ui/status-chip";
import type { DemoClaim } from "@/lib/integrations/types";

const statusLabels = {
  "received-demo": "Received sample",
  "review-demo": "Review sample",
  "closed-demo": "Closed sample",
} as const;

export function ClaimTimeline({ claims }: { claims: readonly DemoClaim[] }) {
  return (
    <ol className="divide-y divide-pine/12 border-y border-pine/12 bg-white">
      {claims.map((claim, index) => (
        <li
          key={claim.id}
          className="grid gap-4 px-5 py-6 sm:grid-cols-[auto_1fr_auto] sm:items-center"
        >
          <span className="grid size-10 place-items-center rounded-full bg-prairie/30 text-pine">
            {claim.status === "closed-demo" ? (
              <CircleCheck aria-hidden="true" size={20} />
            ) : index === 0 ? (
              <Clock3 aria-hidden="true" size={20} />
            ) : (
              <FileClock aria-hidden="true" size={20} />
            )}
          </span>
          <div>
            <h2 className="text-xl">{claim.label}</h2>
            <p className="mt-1 text-sm text-ink/57">
              {claim.id} · {claim.policyId} ·{" "}
              <time dateTime={claim.occurredAt}>{claim.occurredAt}</time>
            </p>
          </div>
          <StatusChip>{statusLabels[claim.status]}</StatusChip>
        </li>
      ))}
    </ol>
  );
}
