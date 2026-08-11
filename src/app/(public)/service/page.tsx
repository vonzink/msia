import type { Metadata } from "next";
import { ClipboardList, Compass, ShieldQuestion } from "lucide-react";
import Link from "next/link";

import { PageHero } from "@/components/public/page-hero";
import { ServiceActionCard } from "@/components/public/service-action-card";
import { buttonStyles } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Client Service Center",
  description:
    "Find clear next-step guidance for claims, payments, policy questions, documents, certificates, questions, and appointments.",
};

const serviceActions = [
  {
    title: "Claims",
    description:
      "Find safety-first guidance and the right place to confirm a real claim-reporting path.",
    href: "/service/claims",
  },
  {
    title: "Payments",
    description:
      "Understand how to find a carrier payment route without entering financial details here.",
    href: "/service/payments",
  },
  {
    title: "Policy changes",
    description:
      "Prepare a coverage question while keeping every real change with an authorized representative.",
    href: "/service/policy-changes",
  },
  {
    title: "Documents",
    description:
      "Review the production-login boundary and preview fictional documents in the demo portal.",
    href: "/client-login",
  },
  {
    title: "Certificates",
    description:
      "See where certificate requests may live after agency systems and approval steps are connected.",
    href: "/client-login",
  },
  {
    title: "Questions",
    description:
      "Start with a general, non-sensitive question in the local-only contact demonstration.",
    href: "/contact#general-question",
  },
  {
    title: "Appointments",
    description:
      "See the planned service path without scheduling a real meeting or promising availability.",
    href: "/client-login",
  },
] as const;

export default function ServicePage() {
  return (
    <>
      <PageHero
        eyebrow="A front door for current-client questions"
        title="Client Service Center"
        description="Choose the question you are trying to answer. These pages organize guidance and demonstrations; they are not connected to agency, carrier, billing, or claims systems."
        icon={ClipboardList}
      >
        <Link
          href="/client-login"
          className={buttonStyles({ variant: "primary" })}
        >
          Client Login
        </Link>
        <Link
          href="/demo"
          prefetch={false}
          className={buttonStyles({ variant: "quiet" })}
        >
          Explore Demo Portal
        </Link>
      </PageHero>

      <section className="bg-white py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.6fr_1.4fr] lg:gap-18">
          <div>
            <p className="text-sm font-bold tracking-[0.12em] text-pine/78 uppercase">
              Start with the task
            </p>
            <h2 className="mt-4 text-4xl sm:text-5xl">
              What can we help you find?
            </h2>
            <p className="mt-6 text-lg leading-8 text-ink/68">
              For a real service need, use the confirmed contact information on
              your policy documents, billing notice, carrier materials, or
              current MSIA correspondence.
            </p>
          </div>

          <div className="grid gap-4">
            {serviceActions.map((action, index) => (
              <ServiceActionCard
                key={action.title}
                {...action}
                index={index + 1}
              />
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-pine/12 bg-paper py-16 lg:py-20">
        <Container className="grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-pine/14 bg-pine p-7 text-white sm:p-9">
            <Compass aria-hidden="true" className="text-wheat" size={28} />
            <h2 className="mt-6 text-3xl text-white">Need real assistance?</h2>
            <p className="mt-4 leading-7 text-white/74">
              Use a contact method you already know is current. Public phone,
              email, address, and hours remain unpublished until MSIA confirms
              them.
            </p>
          </div>
          <div className="rounded-lg border border-pine/14 bg-prairie/22 p-7 sm:p-9">
            <ShieldQuestion
              aria-hidden="true"
              className="text-pine"
              size={28}
            />
            <h2 className="mt-6 text-3xl">
              Want to see the future experience?
            </h2>
            <p className="mt-4 leading-7 text-ink/68">
              The separate portal is an explicit fictional demonstration. It
              cannot access a client account or complete an insurance action.
            </p>
            <Link
              href="/demo"
              prefetch={false}
              className={buttonStyles({
                variant: "primary",
                className: "mt-6",
              })}
            >
              Explore Demo Portal
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
