import { MessageSquareText } from "lucide-react";

import { ContactForm } from "@/components/forms/contact-form";
import { QuoteRequestForm } from "@/components/forms/quote-request-form";
import { PageHero } from "@/components/public/page-hero";
import { Container } from "@/components/ui/container";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Contact MSIA",
  description:
    "Explore local-only demonstration forms for a general MSIA question or quote conversation.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="A clear, low-pressure first step"
        title="Contact MSIA"
        description="Use these local-only demonstrations to preview the information a future contact or quote request might collect. They do not send a message, request a quote, or reach an agency system."
        icon={MessageSquareText}
      >
        <a
          href="#quote-request"
          className="inline-flex min-h-12 items-center justify-center rounded-md bg-pine px-5 py-3 font-bold text-white shadow-[4px_4px_0_var(--wheat)] hover:bg-pine/92"
        >
          Preview a quote request
        </a>
        <a
          href="#general-question"
          className="inline-flex min-h-12 items-center justify-center rounded-md border border-pine/20 bg-white px-5 py-3 font-bold text-pine hover:bg-prairie/22"
        >
          Preview a general question
        </a>
      </PageHero>

      <section
        id="quote-request"
        className="scroll-mt-32 bg-white py-20 lg:py-28"
      >
        <Container className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <div>
            <p className="text-sm font-bold tracking-[0.12em] text-pine/78 uppercase">
              Quote conversation preview
            </p>
            <h2 className="mt-4 text-4xl sm:text-5xl">
              Start with the type of protection—not private details.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-ink/68">
              This demonstration keeps the first step intentionally broad. A
              production request path and agency follow-up process require
              business approval before launch.
            </p>
          </div>
          <div className="rounded-lg border border-pine/14 bg-paper p-5 shadow-[10px_10px_0_var(--prairie)] sm:p-8">
            <QuoteRequestForm />
          </div>
        </Container>
      </section>

      <section
        id="general-question"
        className="scroll-mt-32 border-t border-pine/12 bg-paper py-20 lg:py-28"
      >
        <Container className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <div>
            <p className="text-sm font-bold tracking-[0.12em] text-pine/78 uppercase">
              General contact preview
            </p>
            <h2 className="mt-4 text-4xl sm:text-5xl">
              See how a simple question could begin.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-ink/68">
              No public phone, email, office address, or business hours are
              shown until MSIA confirms the production contact details.
            </p>
          </div>
          <div className="rounded-lg border border-pine/14 bg-white p-5 shadow-[10px_10px_0_var(--wheat)] sm:p-8">
            <ContactForm />
          </div>
        </Container>
      </section>
    </>
  );
}
