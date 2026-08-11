import { Bike, CarFront, ShipWheel } from "lucide-react";
import Link from "next/link";

import { ContactStrip } from "@/components/public/contact-strip";
import { PageHero } from "@/components/public/page-hero";
import { TrustStatement } from "@/components/public/trust-statement";
import { buttonStyles } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { insuranceCategories } from "@/content/insurance";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Auto and Recreation Insurance",
  description:
    "Organize drivers, vehicles, usage, and recreational equipment for a clear MSIA coverage conversation.",
  path: "/personal-insurance/auto-recreation",
});

const autoCategory = insuranceCategories.find(
  (category) => category.id === "auto",
);
const topicIcons = [CarFront, Bike, ShipWheel] as const;

export default function AutoRecreationPage() {
  return (
    <>
      <PageHero
        eyebrow="Personal insurance"
        title="Auto and Recreation"
        description="Bring drivers, vehicles, daily use, and recreational equipment together before discussing available coverage options."
        icon={CarFront}
      >
        <Link href="/contact" className={buttonStyles({ variant: "primary" })}>
          Start a demo quote request
        </Link>
      </PageHero>

      <section className="bg-white py-20 lg:py-28">
        <Container>
          <div className="max-w-3xl">
            <p className="text-sm font-bold tracking-[0.12em] text-pine/78 uppercase">
              People, equipment, and use
            </p>
            <h2 className="mt-4 text-4xl sm:text-5xl">
              The same vehicle can tell a different story.
            </h2>
            <p className="mt-6 text-lg leading-8 text-ink/68">
              A coverage review starts with who uses what, how often, and for
              which purpose. The details matter more than a generic product
              label.
            </p>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {autoCategory?.topics.map((topic, index) => {
              const Icon = topicIcons[index] ?? CarFront;
              return (
                <article
                  key={topic.title}
                  className="border-t-4 border-wheat bg-paper p-7 lg:min-h-72"
                >
                  <Icon aria-hidden="true" className="text-pine" size={26} />
                  <h3 className="mt-12 text-2xl">{topic.title}</h3>
                  <p className="mt-4 leading-7 text-ink/68">
                    {topic.description}
                  </p>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-paper py-20">
        <Container>
          <TrustStatement
            eyebrow="Product availability"
            title="Recreation is a conversation, not a blanket promise."
          >
            <p>
              Motorcycles, watercraft, campers, and other equipment are
              discussion categories only. Coverage options and availability vary
              by product and location. Contact MSIA for current details.
            </p>
          </TrustStatement>
        </Container>
      </section>

      <ContactStrip
        title="Start with drivers, vehicles, and use."
        description="Keep full driver, vehicle, policy, payment, and identifying details out of this local demo."
      />
    </>
  );
}
