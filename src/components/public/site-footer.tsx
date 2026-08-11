import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/ui/container";
import { agencyContent } from "@/content/agency";
import {
  legalNavigation,
  publicNavigation,
  serviceNavigation,
} from "@/content/navigation";
import { publicValue } from "@/content/types";

const publicAvailability = publicValue(agencyContent.availability);

function FooterLinks({
  label,
  links,
}: {
  label: string;
  links: readonly { label: string; href: string }[];
}) {
  return (
    <nav aria-label={label}>
      <h2 className="font-body text-xs font-bold tracking-[0.13em] text-prairie uppercase">
        {label}
      </h2>
      <ul className="mt-4 grid gap-2.5">
        {links.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              prefetch={
                item.href.startsWith("/privacy") ||
                item.href.startsWith("/terms") ||
                item.href.startsWith("/accessibility")
                  ? false
                  : undefined
              }
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/82 hover:text-white"
            >
              {item.label}
              <ArrowUpRight aria-hidden="true" size={13} />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-pine text-white">
      <Container className="grid gap-12 py-14 md:grid-cols-[1.35fr_2fr] lg:py-18">
        <div>
          <p className="font-display text-3xl font-bold tracking-[-0.04em]">
            MSIA
          </p>
          <p className="mt-3 max-w-md text-lg leading-7 text-white/78">
            {publicValue(agencyContent.promise)}
          </p>
          {publicAvailability ? (
            <p className="mt-6 max-w-md border-l-2 border-wheat pl-4 text-sm leading-6 text-white/65">
              {publicAvailability}
            </p>
          ) : null}
        </div>

        <div className="grid gap-9 sm:grid-cols-3">
          <FooterLinks label="Explore" links={publicNavigation} />
          <FooterLinks label="Service" links={serviceNavigation} />
          <FooterLinks label="Information" links={legalNavigation} />
        </div>
      </Container>

      <div className="border-t border-white/12">
        <Container className="flex flex-col gap-3 py-6 text-xs leading-5 text-white/62 sm:flex-row sm:items-end sm:justify-between">
          <p>
            This website is a demonstration. Coverage cannot be bound, changed,
            canceled, or renewed through the demo.
          </p>
          <p className="min-w-max">
            © {new Date().getFullYear()} Mountain State Insurance Agency
          </p>
        </Container>
      </div>
    </footer>
  );
}
