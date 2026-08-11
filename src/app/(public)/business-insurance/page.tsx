import { BriefcaseBusiness, Building2, Truck, UsersRound } from "lucide-react";
import Link from "next/link";

import { ContactStrip } from "@/components/public/contact-strip";
import { PageHero } from "@/components/public/page-hero";
import { TrustStatement } from "@/components/public/trust-statement";
import { buttonStyles } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { insuranceCategories } from "@/content/insurance";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Business Insurance",
  description:
    "Organize operations, property, people, vehicles, and liability questions for a business insurance conversation with MSIA.",
  path: "/business-insurance",
});

const businessCategory = insuranceCategories.find(
  (category) => category.id === "business",
);
const topicIcons = [BriefcaseBusiness, Building2, UsersRound] as const;

export default function BusinessInsurancePage() {
  return (
    <>
      <PageHero
        eyebrow="Commercial insurance"
        title="Business Insurance"
        description="Start with how the work gets done, then organize the property, equipment, people, vehicles, contracts, and liability questions around it."
        icon={BriefcaseBusiness}
      >
        <Link href="/contact" className={buttonStyles({ variant: "primary" })}>
          Start a business quote request
        </Link>
      </PageHero>

      <section className="bg-white py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div>
            <p className="text-sm font-bold tracking-[0.12em] text-pine/78 uppercase">
              Operations first
            </p>
            <h2 className="mt-4 text-4xl sm:text-5xl">
              Build the insurance picture around the business.
            </h2>
            <p className="mt-6 text-lg leading-8 text-ink/68">
              Business protection is easier to understand when the review
              follows the work itself: where it happens, what it depends on, and
              who can be affected.
            </p>
            <Truck aria-hidden="true" className="mt-10 text-wheat" size={42} />
          </div>

          <div className="divide-y divide-pine/15 border-y border-pine/15">
            {businessCategory?.topics.map((topic, index) => {
              const Icon = topicIcons[index] ?? BriefcaseBusiness;
              return (
                <article
                  key={topic.title}
                  className="grid gap-5 py-8 sm:grid-cols-[auto_1fr]"
                >
                  <span className="grid size-12 place-items-center rounded-md bg-pine text-white">
                    <Icon aria-hidden="true" size={22} />
                  </span>
                  <div>
                    <h3 className="text-2xl">{topic.title}</h3>
                    <p className="mt-3 leading-7 text-ink/68">
                      {topic.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-paper py-20">
        <Container>
          <TrustStatement
            eyebrow="No unsupported specialty claims"
            title="Industry and carrier fit must be confirmed."
          >
            <p>
              This site does not promise a carrier appointment, product,
              industry specialty, licensed location, or eligibility. Coverage
              options and availability vary by product and location.
            </p>
          </TrustStatement>
        </Container>
      </section>

      <ContactStrip
        title="Describe the operation before naming the product."
        description="Use the demo form for a general business summary only. Do not enter client data, financial details, policy numbers, or other sensitive information."
      />
    </>
  );
}
