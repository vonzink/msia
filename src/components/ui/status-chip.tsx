import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export function StatusChip({
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-pine/15 bg-prairie/35 px-2.5 py-1 font-body text-xs font-bold tracking-[0.08em] text-pine uppercase",
        className,
      )}
      {...props}
    />
  );
}
