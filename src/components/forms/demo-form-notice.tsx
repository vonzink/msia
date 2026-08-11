import { ShieldAlert } from "lucide-react";

export function DemoFormNotice({
  actionStatement,
}: {
  actionStatement?: string;
}) {
  return (
    <aside className="rounded-md border border-wheat/55 bg-[#fffaf0] p-5">
      <div className="flex gap-3">
        <ShieldAlert
          aria-hidden="true"
          className="mt-0.5 shrink-0 text-pine"
          size={22}
        />
        <div>
          <p className="font-bold text-pine">Demonstration only</p>
          {actionStatement ? (
            <p className="mt-2 font-bold text-pine">{actionStatement}</p>
          ) : null}
          <p className="mt-1 text-sm leading-6 text-ink/68">
            Do not enter sensitive personal, payment, health, policy, claim,
            government-ID, or banking information. This form stays in the
            current component and does not send or store data.
          </p>
        </div>
      </div>
    </aside>
  );
}
