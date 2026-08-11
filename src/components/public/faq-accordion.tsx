import { Plus } from "lucide-react";

import type { FaqItem } from "@/content/resources";

export function FAQAccordion({ items }: { items: readonly FaqItem[] }) {
  return (
    <div className="divide-y divide-pine/15 border-y border-pine/15">
      {items.map((item) => (
        <details key={item.question} className="group">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-5 py-5 text-left font-display text-xl font-bold tracking-[-0.025em] text-pine marker:content-none">
            {item.question}
            <Plus
              aria-hidden="true"
              className="shrink-0 transition-transform duration-200 group-open:rotate-45"
              size={20}
            />
          </summary>
          <p className="max-w-3xl pb-6 pr-10 leading-7 text-ink/68">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
