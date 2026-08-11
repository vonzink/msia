import { ArrowUpRight, ShieldCheck } from "lucide-react";
import Link from "next/link";

import { MobileNavigation } from "@/components/public/mobile-navigation";
import { buttonStyles } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { publicNavigation } from "@/content/navigation";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-pine/15 bg-paper/96 backdrop-blur-md">
      <div className="bg-pine text-white">
        <Container className="flex min-h-9 items-center justify-between gap-4 py-1 text-xs font-semibold tracking-[0.03em]">
          <p className="flex items-center gap-2">
            <ShieldCheck aria-hidden="true" size={15} />
            Independent insurance guidance
          </p>
          <Link
            href="/service"
            prefetch={false}
            className="hidden items-center gap-1.5 underline decoration-wheat/70 underline-offset-4 hover:decoration-wheat sm:inline-flex"
          >
            Explore Client Services
            <ArrowUpRight aria-hidden="true" size={14} />
          </Link>
        </Container>
      </div>

      <Container className="relative flex min-h-20 items-center justify-between gap-6 py-3">
        <Link
          href="/"
          aria-label="MSIA home"
          className="group inline-flex min-w-max items-center gap-3"
        >
          <span className="grid size-11 place-items-center rounded-[0.3rem] bg-pine font-display text-xl font-bold tracking-[-0.08em] text-white shadow-[4px_4px_0_var(--wheat)] transition-transform group-hover:-translate-y-0.5">
            M
          </span>
          <span className="leading-none">
            <span className="block font-display text-xl font-bold tracking-[-0.04em] text-pine">
              MSIA
            </span>
            <span className="mt-1 hidden text-[0.68rem] font-bold tracking-[0.11em] text-pine/78 uppercase sm:block">
              Mountain State Insurance Agency
            </span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden lg:block">
          <ul className="flex items-center gap-1 xl:gap-2">
            {publicNavigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  prefetch={item.href === "/service" ? false : undefined}
                  className="inline-flex min-h-11 items-center rounded-md px-2.5 text-sm font-bold text-pine hover:bg-prairie/25 xl:px-3.5"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden min-w-max items-center gap-2 lg:flex">
          <Link
            href="/client-login"
            prefetch={false}
            className={buttonStyles({ variant: "quiet", size: "small" })}
          >
            Client Login
          </Link>
          <Link
            href="/contact"
            className={buttonStyles({ variant: "secondary", size: "small" })}
          >
            Request a Quote
          </Link>
        </div>

        <MobileNavigation />
      </Container>
    </header>
  );
}
