import { ArrowRight, House } from "lucide-react";
import Link from "next/link";

import { ContactStrip } from "@/components/public/contact-strip";
import { PageHero } from "@/components/public/page-hero";
import { TrustStatement } from "@/components/public/trust-statement";
import { buttonStyles } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { personalInsuranceCategories } from "@/content/insurance";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Personal Insurance",
  description:
    "Organize home, property, auto, recreation, and personal-liability questions with MSIA.",
  path: "/personal-insurance",
});

export default function PersonalInsurancePage() {
  return (
    <>
      <PageHero
        eyebrow="Protection for everyday life"
        title="Personal Insurance"
        description="Bring the home, vehicles, belongings, recreation, and liability questions that make up your household into one clear conversation."
        icon={House}
      >
        <Link
          href="/personal-insurance/home"
          className={buttonStyles({ variant: "primary" })}
        >
          Explore Home and Property
          <ArrowRight aria-hidden="true" size={18} />
        </Link>
        <Link
          href="/personal-insurance/auto-recreation"
          className={buttonStyles({ variant: "quiet" })}
        >
          Explore Auto and Recreation
        </Link>
      </PageHero>

      <section className="bg-white py-20 lg:py-28">
        <Container>
          <div className="max-w-3xl">
            <p className="text-sm font-bold tracking-[0.12em] text-pine/78 uppercase">
              Two connected starting points
            </p>
            <h2 className="mt-4 text-4xl sm:text-5xl">
              Review the household, not isolated products.
            </h2>
          </div>

          <div className="mt-12 divide-y divide-pine/15 border-y border-pine/15">
            {personalInsuranceCategories.map((category, index) => (
              <article
                key={category.id}
                className="grid gap-7 py-10 lg:grid-cols-[0.2fr_0.8fr_1.2fr_auto] lg:items-start"
              >
                <span className="font-display text-3xl font-bold text-wheat-ink">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="text-xs font-bold tracking-[0.12em] text-pine/78 uppercase">
                    {category.eyebrow}
                  </p>
                  <h3 className="mt-2 text-2xl">{category.title}</h3>
                </div>
                <div>
                  <p className="leading-7 text-ink/68">{category.summary}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {category.topics.map((topic) => (
                      <li
                        key={topic.title}
                        className="rounded-full bg-paper px-3 py-1.5 text-sm font-semibold text-pine"
                      >
                        {topic.title}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href={category.href}
                  className="inline-flex min-h-11 items-center gap-2 font-bold text-pine underline decoration-wheat decoration-2 underline-offset-4"
                >
                  View guide
                  <ArrowRight aria-hidden="true" size={17} />
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-paper py-20">
        <Container>
          <TrustStatement
            eyebrow="Availability stays approval-aware"
            title="The right conversation comes before a product list."
          >
            <p>
              Coverage options and availability vary by product and location.
              Contact MSIA for current details. This site does not infer carrier
              appointments, licensed states, or eligibility.
            </p>
          </TrustStatement>
        </Container>
      </section>

      <ContactStrip
        title="Start with what you want to protect."
        description="Use the demo form for general information only. Nothing is sent or stored, and coverage is not bound."
      />
    </>
  );
}
