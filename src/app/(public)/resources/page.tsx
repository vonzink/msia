import { BookOpenCheck, CheckCircle2, CircleAlert } from "lucide-react";

import { ContactStrip } from "@/components/public/contact-strip";
import { FAQAccordion } from "@/components/public/faq-accordion";
import { PageHero } from "@/components/public/page-hero";
import { Container } from "@/components/ui/container";
import { publicFaqs } from "@/content/resources";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Resources and FAQs",
  description:
    "Prepare for insurance conversations and understand the limits of the MSIA website demonstration.",
  path: "/resources",
});

const preparationItems = [
  "Describe what you want to protect in general terms.",
  "List the questions you want an authorized representative to answer.",
  "Keep policy numbers, payment data, health details, and identifying information out of the demo.",
  "Wait for confirmation before treating any coverage action as complete.",
] as const;

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Plain-language preparation"
        title="Resources and FAQs"
        description="Use these notes to prepare for a productive conversation and to understand what this local demonstration can—and cannot—do."
        icon={BookOpenCheck}
      />

      <section className="bg-white py-20 lg:py-28">
        <Container className="grid gap-14 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <div>
            <p className="text-sm font-bold tracking-[0.12em] text-pine/78 uppercase">
              Before you begin
            </p>
            <h2 className="mt-4 text-4xl sm:text-5xl">
              Prepare the question, not the sensitive data.
            </h2>
            <ul className="mt-8 grid gap-4">
              {preparationItems.map((item) => (
                <li key={item} className="flex gap-3 leading-7 text-ink/70">
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-pine"
                    size={19}
                  />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-10 rounded-lg bg-prairie/25 p-6">
              <CircleAlert aria-hidden="true" className="text-pine" size={24} />
              <p className="mt-4 font-bold text-pine">Demonstration only</p>
              <p className="mt-2 text-sm leading-6 text-ink/68">
                No information is sent or stored. No claim, payment, policy
                change, document request, or coverage action occurs here.
              </p>
            </div>
          </div>

          <div>
            <p className="text-sm font-bold tracking-[0.12em] text-pine/78 uppercase">
              Frequently asked
            </p>
            <h2 className="mt-4 text-4xl sm:text-5xl">Clear answers first.</h2>
            <div className="mt-8">
              <FAQAccordion items={publicFaqs} />
            </div>
          </div>
        </Container>
      </section>

      <ContactStrip
        title="Have a question this page does not answer?"
        description="Use the demo contact path for general information only, or contact an authorized MSIA representative through approved production channels once provided."
        action="Ask a general question"
      />
    </>
  );
}
