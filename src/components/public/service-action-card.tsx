import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function ServiceActionCard({
  title,
  description,
  href,
  index,
}: {
  title: string;
  description: string;
  href: string;
  index: number;
}) {
  return (
    <Link
      href={href}
      prefetch={false}
      className="group grid min-h-32 grid-cols-[auto_1fr_auto] items-center gap-5 rounded-lg border border-pine/14 bg-white p-5 shadow-[0_10px_35px_rgba(18,63,55,0.06)] transition-transform hover:-translate-y-1 sm:p-7"
    >
      <span className="font-display text-2xl font-bold text-wheat-ink">
        {String(index).padStart(2, "0")}
      </span>
      <span>
        <span className="block font-display text-xl font-bold tracking-[-0.025em] text-pine">
          {title}
        </span>
        <span className="mt-1 block text-sm leading-6 text-ink/64">
          {description}
        </span>
      </span>
      <ArrowRight
        aria-hidden="true"
        className="text-pine transition-transform group-hover:translate-x-1"
        size={20}
      />
    </Link>
  );
}
