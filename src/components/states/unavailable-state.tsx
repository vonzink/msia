import { Unplug } from "lucide-react";

export function UnavailableState({ reason }: { reason: string }) {
  return (
    <section
      role="status"
      className="grid min-h-64 place-items-center border border-wheat/45 bg-[#fffaf0] p-8 text-center"
    >
      <div>
        <Unplug
          aria-hidden="true"
          className="mx-auto text-wheat-ink"
          size={32}
        />
        <h2 className="mt-5 text-2xl">Demo connection unavailable</h2>
        <p className="mx-auto mt-3 max-w-md text-ink/68">{reason}</p>
        <p className="mx-auto mt-2 max-w-md text-sm text-ink/58">
          No production system was contacted.
        </p>
      </div>
    </section>
  );
}
