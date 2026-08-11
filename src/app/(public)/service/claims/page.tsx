import { LifeBuoy, TriangleAlert } from "lucide-react";
import Link from "next/link";

import { PageHero } from "@/components/public/page-hero";
import { buttonStyles } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { demoDisclosures } from "@/lib/demo/disclosures";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Claims Guidance",
  description:
    "Safety-first claims guidance that does not present the MSIA demonstration as a live filing system.",
  path: "/service/claims",
});

const claimSteps = [
  {
    title: "Protect people first",
    description:
      "If anyone is in immediate danger, contact local emergency services. Take only reasonable steps that are safe for you to take.",
  },
  {
    title: "Find the confirmed reporting route",
    description:
      "Check your policy documents or carrier materials for current claim-reporting instructions and time-sensitive requirements.",
  },
  {
    title: "Keep useful records",
    description:
      "Preserve the notes and records your authorized representative or carrier requests. Do not upload them to this demonstration.",
  },
] as const;

export default function ClaimsGuidancePage() {
  return (
    <>
      <PageHero
        eyebrow="Current-client guidance"
        title="Claims guidance"
        description="This page helps you find a real reporting path. It does not file a claim, send incident details, or connect to an agency or carrier system."
        icon={LifeBuoy}
      >
        <Link href="/service" className={buttonStyles({ variant: "primary" })}>
          Return to Client Service
        </Link>
        <Link
          href="/demo/claims"
          className={buttonStyles({ variant: "quiet" })}
        >
          Preview a fictional claim
        </Link>
      </PageHero>

      <section className="bg-white py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.68fr_1.32fr] lg:gap-18">
          <div>
            <TriangleAlert
              aria-hidden="true"
              className="text-wheat-ink"
              size={30}
            />
            <h2 className="mt-6 text-4xl sm:text-5xl">
              A careful place to begin.
            </h2>
            <p className="mt-6 text-lg leading-8 text-ink/68">
              For real help, use the contact details on your policy documents,
              carrier materials, or current MSIA correspondence. Coverage and
              claim decisions can only be confirmed by an authorized party.
            </p>
          </div>
          <ol className="divide-y divide-pine/15 border-y border-pine/15">
            {claimSteps.map((step, index) => (
              <li
                key={step.title}
                className="grid gap-3 py-7 sm:grid-cols-[4rem_1fr]"
              >
                <span className="font-display text-2xl font-bold text-wheat-ink">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-2xl">{step.title}</h3>
                  <p className="mt-3 leading-7 text-ink/68">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-t border-pine/12 bg-paper py-14">
        <Container>
          <p className="rounded-lg border border-wheat/45 bg-white p-5 font-bold text-pine">
            {demoDisclosures.claim}
          </p>
        </Container>
      </section>
    </>
  );
}
