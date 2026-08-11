import { ArrowUpRight, type LucideIcon } from "lucide-react";
import Link from "next/link";

export function CoverageCategoryCard({
  eyebrow,
  title,
  href,
  description,
  topics,
  icon: Icon,
}: {
  eyebrow: string;
  title: string;
  href: string;
  description: string;
  topics: readonly string[];
  icon: LucideIcon;
}) {
  return (
    <article className="group relative overflow-hidden rounded-lg border border-pine/15 bg-white p-7 shadow-[0_18px_50px_rgba(18,63,55,0.07)] sm:p-10">
      <div className="flex items-start justify-between gap-6">
        <div>
          <p className="text-xs font-bold tracking-[0.12em] text-pine/78 uppercase">
            {eyebrow}
          </p>
          <h3 className="mt-3 text-3xl">{title}</h3>
        </div>
        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-prairie/45 text-pine transition-colors group-hover:bg-wheat">
          <Icon aria-hidden="true" size={23} />
        </span>
      </div>
      <p className="mt-6 max-w-xl text-lg leading-8 text-ink/68">
        {description}
      </p>
      <ul className="mt-7 flex flex-wrap gap-2" aria-label={`${title} topics`}>
        {topics.map((topic) => (
          <li
            key={topic}
            className="rounded-full border border-pine/14 bg-paper px-3 py-1.5 text-sm font-semibold text-pine"
          >
            {topic}
          </li>
        ))}
      </ul>
      <Link
        href={href}
        className="mt-9 inline-flex min-h-11 items-center gap-2 font-bold text-pine underline decoration-wheat decoration-2 underline-offset-4"
      >
        {title}
        <ArrowUpRight aria-hidden="true" size={18} />
      </Link>
    </article>
  );
}
