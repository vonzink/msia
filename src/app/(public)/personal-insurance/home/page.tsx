import { Building2, Home, KeyRound } from "lucide-react";
import Link from "next/link";

import { ContactStrip } from "@/components/public/contact-strip";
import { PageHero } from "@/components/public/page-hero";
import { TrustStatement } from "@/components/public/trust-statement";
import { buttonStyles } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { insuranceCategories } from "@/content/insurance";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Home and Property Insurance",
  description:
    "Prepare for a home and property coverage conversation with MSIA without assuming product availability.",
  path: "/personal-insurance/home",
});

const homeCategory = insuranceCategories.find(
  (category) => category.id === "home",
);
const topicIcons = [Home, Building2, KeyRound] as const;

export default function HomeInsurancePage() {
  return (
    <>
      <PageHero
        eyebrow="Personal insurance"
        title="Home and Property"
        description="Start with the place itself, then make room for belongings, temporary living needs, personal liability, and the details that make the property distinct."
        icon={Home}
      >
        <Link href="/contact" className={buttonStyles({ variant: "primary" })}>
          Start a demo quote request
        </Link>
      </PageHero>

      <section className="bg-white py-20 lg:py-28">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
            <div>
              <p className="text-sm font-bold tracking-[0.12em] text-pine/78 uppercase">
                Build the review from the ground up
              </p>
              <h2 className="mt-4 text-4xl sm:text-5xl">
                The property is only the beginning.
              </h2>
              <p className="mt-6 text-lg leading-8 text-ink/68">
                A useful conversation connects the physical place with the way
                people live there. These topics are discussion prompts, not a
                promise that a specific product is available.
              </p>
            </div>

            <div className="divide-y divide-pine/15 border-y border-pine/15">
              {homeCategory?.topics.map((topic, index) => {
                const Icon = topicIcons[index] ?? Home;
                return (
                  <article
                    key={topic.title}
                    className="grid gap-4 py-7 sm:grid-cols-[auto_1fr]"
                  >
                    <span className="grid size-11 place-items-center rounded-md bg-prairie/35 text-pine">
                      <Icon aria-hidden="true" size={21} />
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
          </div>
        </Container>
      </section>

      <section className="bg-paper py-20">
        <Container>
          <TrustStatement
            eyebrow="Coverage boundary"
            title="A web form cannot put coverage in force."
          >
            <p>
              Any real coverage must be reviewed and confirmed by an authorized
              representative. The demo form sends nothing, stores nothing, and
              does not bind or change insurance.
            </p>
          </TrustStatement>
        </Container>
      </section>

      <ContactStrip
        title="Bring the property question into focus."
        description="Start with a general description and keep addresses, policy numbers, financial data, and other sensitive information out of this demo."
      />
    </>
  );
}
