import { CircleDotDashed, UsersRound } from "lucide-react";
import Link from "next/link";

import { ContactStrip } from "@/components/public/contact-strip";
import { PageHero } from "@/components/public/page-hero";
import { TeamCard } from "@/components/public/team-card";
import { TrustStatement } from "@/components/public/trust-statement";
import { buttonStyles } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { agencyContent } from "@/content/agency";
import { publicValue } from "@/content/types";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "About MSIA",
  description:
    "Learn the approved facts behind Mountain State Insurance Agency and the content still awaiting business confirmation.",
  path: "/about",
});

const approvalItems = [
  "Complete team biographies, titles, photos, and license details",
  "Current phone, email, office address, and business hours",
  "Licensed locations, carrier relationships, and product availability",
  "Awards, testimonials, ownership history, and relationship language",
] as const;

export default function AboutPage() {
  const ownerName = publicValue(agencyContent.ownerName);
  const ownerRole = publicValue(agencyContent.ownerRole);

  return (
    <>
      <PageHero
        eyebrow="A relationship-led agency"
        title="About MSIA"
        description="Mountain State Insurance Agency is being shaped around a simple promise: independent guidance, people who answer questions, and clear next steps."
        icon={UsersRound}
      >
        <Link href="/contact" className={buttonStyles({ variant: "primary" })}>
          Start a conversation
        </Link>
      </PageHero>

      <section className="bg-white py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <TrustStatement
            eyebrow="What is approved"
            title="Publish the facts we know. Hold back the rest."
          >
            <p>
              The MSIA brand and Robert Hoff&apos;s ownership are directly
              supplied facts. Other business details remain in the
              approval-aware content model and are not rendered publicly until
              confirmed.
            </p>
          </TrustStatement>

          {ownerName && ownerRole ? (
            <TeamCard
              name={ownerName}
              role={ownerRole}
              description="Robert Hoff is the owner of Mountain State Insurance Agency. A full biography, photo, license details, and direct contact information will be added only after business approval."
            />
          ) : null}
        </Container>
      </section>

      <section className="bg-paper py-20 lg:py-24">
        <Container className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <div>
            <p className="text-sm font-bold tracking-[0.12em] text-pine/78 uppercase">
              Intentionally unfinished
            </p>
            <h2 className="mt-4 text-4xl sm:text-5xl">
              Approval gaps stay visible to the team—not invented for visitors.
            </h2>
          </div>
          <ul className="divide-y divide-pine/15 border-y border-pine/15">
            {approvalItems.map((item) => (
              <li key={item} className="flex gap-4 py-5 leading-7 text-ink/70">
                <CircleDotDashed
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-wheat"
                  size={20}
                />
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <ContactStrip
        title="Start with the agency, not an assumption."
        description="Use the contact path for a general question. Direct business details and production routing will appear only after approval."
        action="Start a conversation"
      />
    </>
  );
}
