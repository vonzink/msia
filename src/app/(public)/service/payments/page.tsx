import { CreditCard, ExternalLink } from "lucide-react";
import Link from "next/link";

import { PageHero } from "@/components/public/page-hero";
import { buttonStyles } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { demoDisclosures } from "@/lib/demo/disclosures";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Payment Guidance",
  description:
    "Find general carrier-payment guidance without entering payment details or making a transaction.",
  path: "/service/payments",
});

export default function PaymentsGuidancePage() {
  return (
    <>
      <PageHero
        eyebrow="Current-client guidance"
        title="Payment guidance"
        description="MSIA does not collect payment details on this demonstration. Use a carrier route you can independently confirm from your current invoice, policy documents, or carrier correspondence."
        icon={CreditCard}
      >
        <Link href="/service" className={buttonStyles({ variant: "primary" })}>
          Return to Client Service
        </Link>
        <Link
          href="/demo/payments"
          className={buttonStyles({ variant: "quiet" })}
        >
          Preview payment routing
        </Link>
      </PageHero>

      <section className="bg-white py-20 lg:py-28">
        <Container className="grid gap-8 lg:grid-cols-3">
          {[
            [
              "Check the source",
              "Start with a current carrier invoice, policy document, or known carrier account—not a link you cannot verify.",
            ],
            [
              "Confirm the destination",
              "Verify the carrier name and destination before sharing any billing or payment information outside this website.",
            ],
            [
              "Ask when unsure",
              "Use confirmed MSIA or carrier contact information if a due date, balance, cancellation warning, or route is unclear.",
            ],
          ].map(([title, description], index) => (
            <article
              key={title}
              className="rounded-lg border border-pine/14 bg-paper p-7 shadow-[7px_7px_0_var(--prairie)]"
            >
              <span className="font-display text-3xl font-bold text-wheat-ink">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h2 className="mt-8 text-2xl">{title}</h2>
              <p className="mt-4 leading-7 text-ink/68">{description}</p>
            </article>
          ))}
        </Container>
      </section>

      <section className="border-t border-pine/12 bg-pine py-14 text-white">
        <Container className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-4">
            <ExternalLink
              aria-hidden="true"
              className="mt-1 shrink-0 text-wheat"
              size={24}
            />
            <div>
              <h2 className="text-2xl text-white">No live carrier links yet</h2>
              <p className="mt-2 max-w-2xl text-white/72">
                {demoDisclosures.payment}
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
