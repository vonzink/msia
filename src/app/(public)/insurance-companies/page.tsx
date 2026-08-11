import { ArrowRightLeft, Building, CreditCard, FileSearch } from "lucide-react";
import Link from "next/link";

import { ContactStrip } from "@/components/public/contact-strip";
import { PageHero } from "@/components/public/page-hero";
import { buttonStyles } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { agencyContent } from "@/content/agency";
import { publicValue } from "@/content/types";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Insurance Companies",
  description:
    "Understand how a future verified carrier resource directory will support claims, payments, and policy service.",
  path: "/insurance-companies",
});

const resourcePurposes = [
  {
    title: "Claims",
    description:
      "Route a current client to verified reporting instructions without implying that this website files a claim.",
    icon: FileSearch,
  },
  {
    title: "Payments",
    description:
      "Point to an approved carrier billing destination without collecting payment details or making a payment here.",
    icon: CreditCard,
  },
  {
    title: "Policy service",
    description:
      "Provide verified portal and service links after the agency confirms each current business relationship.",
    icon: ArrowRightLeft,
  },
] as const;

export default function InsuranceCompaniesPage() {
  return (
    <>
      <PageHero
        eyebrow="Verified resources, when approved"
        title="Insurance Companies"
        description="This resource shell shows how carrier claims, payment, and policy-service links will be organized after MSIA confirms current relationships and permissions."
        icon={Building}
      >
        <Link href="/contact" className={buttonStyles({ variant: "primary" })}>
          Ask about current options
        </Link>
      </PageHero>

      <section className="bg-white py-20 lg:py-28">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
            <div>
              <p className="text-sm font-bold tracking-[0.12em] text-pine/78 uppercase">
                Directory purpose
              </p>
              <h2 className="mt-4 text-4xl sm:text-5xl">
                A service map, not an appointment claim.
              </h2>
              <p className="mt-6 text-lg leading-8 text-ink/68">
                Historical website assets are not proof of a current carrier
                relationship. Names, logos, products, and links stay unpublished
                until MSIA approves them.
              </p>
            </div>

            <div className="grid gap-4">
              {resourcePurposes.map((purpose) => {
                const Icon = purpose.icon;
                return (
                  <article
                    key={purpose.title}
                    className="grid gap-5 rounded-lg border border-pine/14 bg-paper p-6 sm:grid-cols-[auto_1fr] sm:p-8"
                  >
                    <span className="grid size-11 place-items-center rounded-md bg-prairie/42 text-pine">
                      <Icon aria-hidden="true" size={21} />
                    </span>
                    <div>
                      <h3 className="text-2xl">{purpose.title}</h3>
                      <p className="mt-3 leading-7 text-ink/68">
                        {purpose.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <p className="mt-14 border-l-4 border-wheat bg-prairie/20 p-6 text-lg font-semibold leading-8 text-pine sm:p-8">
            {publicValue(agencyContent.availability)}
          </p>
        </Container>
      </section>

      <ContactStrip
        title="Need a current carrier or product answer?"
        description="Contact MSIA for verified, current information. The directory remains intentionally blank until business approval is complete."
        action="Ask about current options"
      />
    </>
  );
}
