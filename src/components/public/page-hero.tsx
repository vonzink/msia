import type { LucideIcon } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/ui/container";

export function PageHero({
  eyebrow,
  title,
  description,
  icon: Icon,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  icon: LucideIcon;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-pine/12 bg-paper py-16 sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-0 w-[18%] border-l border-pine/8 bg-prairie/18"
      />
      <Container className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="max-w-4xl">
          <Link
            href="/"
            className="text-xs font-bold tracking-[0.12em] text-pine/78 uppercase underline decoration-wheat decoration-2 underline-offset-4"
          >
            MSIA home
          </Link>
          <p className="mt-8 text-sm font-bold tracking-[0.12em] text-pine/78 uppercase">
            {eyebrow}
          </p>
          <h1 className="mt-4 max-w-[14ch] text-5xl sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-ink/70 sm:text-xl">
            {description}
          </p>
          {children ? (
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {children}
            </div>
          ) : null}
        </div>

        <div className="hidden size-28 place-items-center rounded-lg border border-pine/12 bg-white text-pine shadow-[8px_8px_0_var(--wheat)] lg:grid">
          <Icon aria-hidden="true" size={42} strokeWidth={1.6} />
        </div>
      </Container>
    </section>
  );
}
