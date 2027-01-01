import { FlaskConical } from "lucide-react";

export function DemoBanner() {
  return (
    <div className="sticky top-0 z-[70] border-b border-white/15 bg-pine text-white">
      <div className="mx-auto flex min-h-10 max-w-[100rem] items-center justify-center gap-2 px-4 py-2 text-center text-xs font-bold tracking-[0.08em] uppercase sm:text-sm">
        <FlaskConical
          aria-hidden="true"
          className="shrink-0 text-wheat"
          size={16}
        />
        Demo Experience · Fictional records · No real insurance actions
      </div>
    </div>
  );
}
