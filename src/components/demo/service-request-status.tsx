import { ClipboardCheck } from "lucide-react";

import { StatusChip } from "@/components/ui/status-chip";

type ServiceRequest = Readonly<{ id: string; label: string; status: string }>;

export function ServiceRequestStatus({
  requests,
}: {
  requests: readonly ServiceRequest[];
}) {
  return (
    <div className="divide-y divide-pine/12 border-y border-pine/12 bg-white">
      {requests.map((request) => (
        <article
          key={request.id}
          className="grid gap-4 px-5 py-5 sm:grid-cols-[auto_1fr_auto] sm:items-center"
        >
          <span className="grid size-10 place-items-center bg-prairie/28 text-pine">
            <ClipboardCheck aria-hidden="true" size={20} />
          </span>
          <div>
            <h2 className="text-lg">{request.label}</h2>
            <p className="mt-1 font-mono text-xs font-bold text-ink/48">
              {request.id}
            </p>
          </div>
          <StatusChip>{request.status}</StatusChip>
        </article>
      ))}
    </div>
  );
}
