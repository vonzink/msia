import { FilePenLine, ShieldAlert } from "lucide-react";
import Link from "next/link";

import { PageHero } from "@/components/public/page-hero";
import { buttonStyles } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { demoDisclosures } from "@/lib/demo/disclosures";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Policy Change Guidance",
  description:
    "Prepare a policy-service conversation while keeping real coverage decisions with an authorized representative.",
  path: "/service/policy-changes",
});

export default function PolicyChangesPage() {
  return (
    <>
      <PageHero
        eyebrow="Current-client guidance"
        title="Policy changes"
        description="Describe the question—not sensitive policy details—then confirm every real change and its effective date with an authorized representative."
        icon={FilePenLine}
      >
        <Link href="/service" className={buttonStyles({ variant: "primary" })}>
          Return to Client Service
        </Link>
        <Link
          href="/demo/service-requests"
          className={buttonStyles({ variant: "quiet" })}
        >
          Preview service requests
        </Link>
      </PageHero>

      <section className="bg-white py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <div className="rounded-lg bg-pine p-8 text-white sm:p-10">
            <ShieldAlert aria-hidden="true" className="text-wheat" size={32} />
            <h2 className="mt-8 text-4xl text-white">
              A request is not a change.
            </h2>
            <p className="mt-5 text-lg leading-8 text-white/74">
              Do not assume coverage has started, changed, ended, or renewed
              until an authorized representative confirms the action and its
              effective date.
            </p>
          </div>

          <div>
            <p className="text-sm font-bold tracking-[0.12em] text-pine/78 uppercase">
              Prepare the conversation
            </p>
            <h2 className="mt-4 text-4xl sm:text-5xl">
              Bring context, then confirm.
            </h2>
            <ul className="mt-8 divide-y divide-pine/15 border-y border-pine/15">
              {[
                "Use the confirmed contact details in current MSIA correspondence.",
                "Explain the kind of change you are considering without sharing private identifiers here.",
                "Ask what information and documentation an authorized representative actually needs.",
                "Confirm any approved terms, timing, and next steps outside this demonstration.",
              ].map((item) => (
                <li key={item} className="py-5 leading-7 text-ink/70">
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-8 rounded-lg border border-wheat/45 bg-paper p-5 font-bold text-pine">
              {demoDisclosures.policyChange}
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
