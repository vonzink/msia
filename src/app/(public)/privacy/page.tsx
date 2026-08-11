import { LockKeyhole } from "lucide-react";
import Link from "next/link";

import { PageHero } from "@/components/public/page-hero";
import { Container } from "@/components/ui/container";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Privacy",
  description:
    "Read the draft privacy notice for the local-only MSIA website demonstration.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Privacy draft"
        title="Privacy"
        description="This page explains the current local demonstration behavior while production privacy terms are reviewed."
        icon={LockKeyhole}
      />

      <section className="bg-white py-20 lg:py-28">
        <Container className="max-w-4xl">
          <p className="border-l-4 border-wheat bg-paper px-5 py-4 font-bold text-pine">
            Draft for legal approval before production use.
          </p>
          <div className="mt-10 grid gap-10 text-ink/75">
            <section>
              <h2 className="text-3xl">Local demonstration behavior</h2>
              <p className="mt-4">
                The forms and client-service experience in this local demo do
                not transmit or store submitted information. A completed demo
                shows a local confirmation only; it does not create a quote,
                request, policy change, payment, claim, appointment, message, or
                agency record.
              </p>
            </section>
            <section>
              <h2 className="text-3xl">Files and sensitive information</h2>
              <p className="mt-4">
                If a demonstration lets you choose a file, it uses only the
                filename and size in the current screen. It does not read or
                send file contents. Please do not enter sensitive personal,
                policy, payment, or health information in this demo.
              </p>
            </section>
            <section>
              <h2 className="text-3xl">Before production use</h2>
              <p className="mt-4">
                A production privacy notice, data-handling practices, and
                contact details require legal and business approval. For a
                general question about this demonstration, use the neutral
                contact path.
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
