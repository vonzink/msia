import { CalendarDays, CreditCard, ShieldCheck } from "lucide-react";

export function BillingSummary({
  summary,
}: {
  summary: Readonly<{ amountLabel: string; dueDate: string; status: string }>;
}) {
  return (
    <section className="border border-pine/15 bg-white">
      <div className="grid gap-5 border-b border-pine/12 p-6 sm:grid-cols-[1fr_auto] sm:items-start">
        <div>
          <p className="text-xs font-bold tracking-[0.1em] text-wheat-ink uppercase">
            Fictional billing summary
          </p>
          <h2 className="mt-3 text-3xl">{summary.amountLabel}</h2>
          <p className="mt-2 font-bold text-pine">{summary.status}</p>
        </div>
        <span className="grid size-12 place-items-center bg-prairie/28 text-pine">
          <CreditCard aria-hidden="true" size={24} />
        </span>
      </div>
      <dl className="grid gap-5 p-6 sm:grid-cols-2">
        <div className="flex gap-3">
          <CalendarDays
            aria-hidden="true"
            className="mt-0.5 text-pine"
            size={19}
          />
          <div>
            <dt className="text-xs font-bold tracking-[0.08em] text-ink/50 uppercase">
              Sample due date
            </dt>
            <dd className="mt-1 font-bold text-pine">
              <time dateTime={summary.dueDate}>{summary.dueDate}</time>
            </dd>
          </div>
        </div>
        <div className="flex gap-3">
          <ShieldCheck
            aria-hidden="true"
            className="mt-0.5 text-pine"
            size={19}
          />
          <div>
            <dt className="text-xs font-bold tracking-[0.08em] text-ink/50 uppercase">
              Transaction status
            </dt>
            <dd className="mt-1 font-bold text-pine">No payment connection</dd>
          </div>
        </div>
      </dl>
    </section>
  );
}
