import { CircleUserRound, ShieldCheck } from "lucide-react";
import Link from "next/link";

export function SampleClientHeader() {
  return (
    <header className="border-b border-pine/12 bg-white">
      <div className="flex min-h-20 items-center justify-between gap-5 px-5 py-4 sm:px-8 lg:px-10">
        <div className="flex items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-prairie/35 text-pine">
            <CircleUserRound aria-hidden="true" size={22} />
          </span>
          <div>
            <p className="font-display text-lg font-bold leading-tight text-pine">
              Sample Client
            </p>
            <p className="mt-0.5 text-xs font-semibold tracking-[0.06em] text-ink/55 uppercase">
              Fictional household · DEMO-CLIENT-001
            </p>
          </div>
        </div>
        <Link
          href="/service"
          className="hidden min-h-10 items-center gap-2 rounded-md border border-pine/20 px-4 text-sm font-bold text-pine hover:bg-prairie/20 sm:inline-flex"
        >
          <ShieldCheck aria-hidden="true" size={16} />
          Back to MSIA
        </Link>
      </div>
    </header>
  );
}
