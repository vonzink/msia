import Link from "next/link";

import type { DemoScenario } from "@/lib/integrations/types";

const scenarios = ["success", "empty", "unavailable", "error"] as const;

export function DemoScenarioControls({ current }: { current: DemoScenario }) {
  if (process.env.NODE_ENV !== "development") return null;

  return (
    <aside
      className="mt-6 border border-dashed border-pine/25 bg-white p-4"
      aria-label="Developer demo states"
    >
      <p className="text-xs font-bold tracking-[0.1em] text-pine uppercase">
        Developer states
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {scenarios.map((scenario) => (
          <Link
            key={scenario}
            href={`?scenario=${scenario}`}
            aria-current={current === scenario ? "page" : undefined}
            className="rounded-full border border-pine/20 px-3 py-1 text-xs font-bold text-pine aria-[current=page]:bg-pine aria-[current=page]:text-white"
          >
            {scenario}
          </Link>
        ))}
      </div>
    </aside>
  );
}
