import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { buttonStyles } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function ContactStrip({
  eyebrow = "Keep the next step simple",
  title,
  description,
  action = "Request a Quote",
  href = "/contact",
}: {
  eyebrow?: string;
  title: string;
  description: string;
  action?: string;
  href?: string;
}) {
  return (
    <section className="border-t border-pine/12 bg-pine py-14 text-white lg:py-18">
      <Container className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-3xl">
          <p className="text-sm font-bold tracking-[0.12em] text-prairie uppercase">
            {eyebrow}
          </p>
          <h2 className="mt-3 text-3xl text-white sm:text-4xl">{title}</h2>
          <p className="mt-4 max-w-2xl leading-7 text-white/68">
            {description}
          </p>
        </div>
        <Link
          href={href}
          className={buttonStyles({ variant: "secondary", size: "large" })}
        >
          {action}
          <ArrowRight aria-hidden="true" size={18} />
        </Link>
      </Container>
    </section>
  );
}
