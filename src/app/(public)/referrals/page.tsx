import { Handshake } from "lucide-react";

import { ReferralForm } from "@/components/forms/referral-form";
import { PageHero } from "@/components/public/page-hero";
import { Container } from "@/components/ui/container";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Referral Partners",
  description:
    "Preview a local-only MSIA referral experience without submitting client information or uploading a file.",
  path: "/referrals",
});

const boundaries = [
  "Do not name or identify a client in the demonstration.",
  "Selected files are reduced to metadata; their contents are never read.",
  "No referral, notification, upload, or agency workflow is created.",
] as const;

export default function ReferralsPage() {
  return (
    <>
      <PageHero
        eyebrow="A careful handoff starts with clear boundaries"
        title="Referral Partners"
        description="This local-only experience previews a future referral path while keeping client identities and documents outside the demonstration."
        icon={Handshake}
      >
        <a
          href="#referral-demo"
          className="inline-flex min-h-12 items-center justify-center rounded-md bg-pine px-5 py-3 font-bold text-white shadow-[4px_4px_0_var(--wheat)] hover:bg-pine/92"
        >
          Preview a referral
        </a>
      </PageHero>

      <section
        id="referral-demo"
        className="scroll-mt-32 bg-white py-20 lg:py-28"
      >
        <Container className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <div>
            <p className="text-sm font-bold tracking-[0.12em] text-pine/78 uppercase">
              Demonstration boundaries
            </p>
            <h2 className="mt-4 text-4xl sm:text-5xl">
              Preview the handoff without making one.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-ink/68">
              Production partner eligibility, referral routing, and supporting
              document procedures remain subject to MSIA review and approval.
            </p>
            <ul className="mt-8 divide-y divide-pine/14 border-y border-pine/14">
              {boundaries.map((boundary) => (
                <li key={boundary} className="py-4 leading-7 text-ink/70">
                  {boundary}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-pine/14 bg-paper p-5 shadow-[10px_10px_0_var(--prairie)] sm:p-8">
            <ReferralForm />
          </div>
        </Container>
      </section>
    </>
  );
}
