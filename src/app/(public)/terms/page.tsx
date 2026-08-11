import { FileText } from "lucide-react";
import Link from "next/link";

import { PageHero } from "@/components/public/page-hero";
import { Container } from "@/components/ui/container";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Terms",
  description:
    "Read the draft terms for the local-only MSIA website demonstration.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Terms draft"
        title="Terms"
        description="These draft terms describe the current demonstration and await legal approval for any production use."
        icon={FileText}
      />

      <section className="bg-white py-20 lg:py-28">
        <Container className="max-w-4xl">
          <p className="border-l-4 border-wheat bg-paper px-5 py-4 font-bold text-pine">
            Draft for legal approval before production use.
          </p>
          <div className="mt-10 grid gap-10 text-ink/75">
            <section>
              <h2 className="text-3xl">Demonstration only</h2>
              <p className="mt-4">
                This site is a local demonstration of future website and
                client-service ideas. It does not provide a live client portal,
                insurance application, policy service system, claims filing
                system, payment system, or agency communication system.
              </p>
            </section>
            <section>
              <h2 className="text-3xl">No transaction or coverage action</h2>
              <p className="mt-4">
                Nothing submitted or selected in the demo is sent to an agency
                system or used to bind, change, cancel, renew, pay, or claim
                coverage. Confirm any real insurance question, request, or
                action through an approved agency channel.
              </p>
            </section>
            <section>
              <h2 className="text-3xl">Production terms require approval</h2>
              <p className="mt-4">
                These draft terms are not a complete production agreement and do
                not state regulatory requirements or business practices beyond
                this local demo. Legal and business review is required before
                production use.
              </p>
              <Link
                href="/contact"
                className="mt-5 inline-flex font-bold text-pine underline decoration-wheat decoration-2 underline-offset-4"
              >
                Contact MSIA
              </Link>
            </section>
          </div>
        </Container>
      </section>
    </>
  );
}
