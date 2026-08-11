import type { Metadata } from "next";
import {
  ArrowRight,
  BriefcaseBusiness,
  FileCheck2,
  Handshake,
  House,
  MessagesSquare,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

import { CoverageCategoryCard } from "@/components/public/coverage-category-card";
import { CoverageFileHero } from "@/components/public/coverage-file-hero";
import { ServiceActionCard } from "@/components/public/service-action-card";
import { buttonStyles } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { insuranceCategories } from "@/content/insurance";
import { publicFaqs, servicePreviewItems } from "@/content/resources";

export const metadata: Metadata = {
  title: "Independent Insurance Guidance",
  description:
    "Start a clear conversation about personal insurance, business insurance, or current-client service with Mountain State Insurance Agency.",
};

const personalCategories = insuranceCategories.filter(
  (category) => category.id !== "business",
);
const businessCategory = insuranceCategories.find(
  (category) => category.id === "business",
);

const processSteps = [
  {
    number: "01",
    title: "Start with what matters",
    description:
      "Tell MSIA what you want to protect and what questions are already on your mind.",
    icon: MessagesSquare,
  },
  {
    number: "02",
    title: "Review the whole picture",
    description:
      "Organize the people, property, vehicles, operations, and liability questions in one place.",
    icon: FileCheck2,
  },
  {
    number: "03",
    title: "Protect with clarity",
    description:
      "An authorized representative confirms real options and next steps outside this demonstration.",
    icon: ShieldCheck,
  },
] as const;

export default function HomePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-pine text-white">
        <div
          aria-hidden="true"
          className="absolute inset-y-0 right-0 -z-10 w-[42%] border-l border-white/6 bg-prairie/[0.04]"
        />
        <Container className="grid min-h-[42rem] items-center gap-12 py-16 lg:grid-cols-[0.86fr_1.14fr] lg:gap-16 lg:py-24">
          <div className="max-w-2xl">
            <p className="mb-5 flex items-center gap-2 text-sm font-bold tracking-[0.12em] text-prairie uppercase">
              <Sparkles aria-hidden="true" size={17} />
              Your local protection desk
            </p>
            <h1 className="max-w-[12ch] text-5xl leading-[0.98] text-white sm:text-6xl lg:text-7xl">
              Coverage starts with a clear conversation.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-white/76 sm:text-xl">
              Independent insurance guidance, real people who answer questions,
              and one clear place to understand what comes next.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className={buttonStyles({
                  variant: "secondary",
                  size: "large",
                })}
              >
                Request a Quote
                <ArrowRight aria-hidden="true" size={18} />
              </Link>
              <Link
                href="/service"
                prefetch={false}
                className={buttonStyles({ variant: "inverse", size: "large" })}
              >
                Explore Client Services
              </Link>
            </div>
            <p className="mt-6 max-w-xl text-sm leading-6 text-white/58">
              This local demonstration does not send information or bind,
              change, cancel, or renew coverage.
            </p>
          </div>

          <CoverageFileHero />
        </Container>
      </section>

      <section className="border-b border-pine/12 bg-paper py-20 lg:py-28">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-end">
            <div>
              <p className="text-sm font-bold tracking-[0.12em] text-pine/78 uppercase">
                One desk, connected protection
              </p>
              <h2 className="mt-4 max-w-[12ch] text-4xl sm:text-5xl">
                Start where your question lives.
              </h2>
            </div>
            <p className="max-w-2xl text-lg leading-8 text-ink/72 lg:justify-self-end">
              Personal and business needs often overlap. MSIA helps organize the
              conversation without pretending every product, carrier, or
              location is the same.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <CoverageCategoryCard
              eyebrow="For individuals and households"
              title="Personal Insurance"
              href="/personal-insurance"
              description="Bring home, property, vehicles, recreation, and personal liability questions into one coordinated review."
              topics={personalCategories.map((category) => category.title)}
              icon={House}
            />
            <CoverageCategoryCard
              eyebrow="For owners and organizations"
              title="Business Insurance"
              href="/business-insurance"
              description={
                businessCategory?.summary ??
                "Organize business protection around the way the work actually gets done."
              }
              topics={
                businessCategory?.topics.map((topic) => topic.title) ?? []
              }
              icon={BriefcaseBusiness}
            />
          </div>
        </Container>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold tracking-[0.12em] text-pine/78 uppercase">
              A real sequence, not a shortcut
            </p>
            <h2 className="mt-4 text-4xl sm:text-5xl">
              Start. Review. Protect.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-ink/68">
              The website can help you begin. Real insurance decisions still
              require a conversation and confirmation from an authorized
              representative.
            </p>
          </div>

          <ol className="relative mt-14 grid gap-4 lg:grid-cols-3 lg:gap-0">
            {processSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <li
                  key={step.number}
                  className="relative border border-pine/14 bg-paper p-7 lg:min-h-72 lg:border-r-0 lg:p-9 lg:last:border-r"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-4xl font-bold text-wheat-ink">
                      {step.number}
                    </span>
                    <Icon aria-hidden="true" className="text-pine" size={25} />
                  </div>
                  <h3 className="mt-12 text-2xl">{step.title}</h3>
                  <p className="mt-4 leading-7 text-ink/68">
                    {step.description}
                  </p>
                  {index < processSteps.length - 1 ? (
                    <ArrowRight
                      aria-hidden="true"
                      className="absolute top-1/2 -right-3 z-10 hidden rounded-full bg-pine p-1 text-white lg:block"
                      size={24}
                    />
                  ) : null}
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      <section className="bg-prairie/28 py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <div>
            <p className="text-sm font-bold tracking-[0.12em] text-pine/78 uppercase">
              For current clients
            </p>
            <h2 className="mt-4 max-w-[11ch] text-4xl sm:text-5xl">
              Service should have a front door.
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-8 text-ink/70">
              See how claims, payments, policy questions, and future digital
              service can be organized—without mistaking a demonstration for a
              live insurance system.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-start xl:flex-row">
              <Link
                href="/service"
                prefetch={false}
                className={buttonStyles({ variant: "primary" })}
              >
                Client Service Center
              </Link>
              <Link
                href="/demo"
                prefetch={false}
                className={buttonStyles({ variant: "quiet" })}
              >
                Explore Demo Portal
              </Link>
            </div>
          </div>

          <div className="grid gap-4">
            {servicePreviewItems.map((item, index) => (
              <ServiceActionCard key={item.href} {...item} index={index + 1} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-paper py-20 lg:py-28">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative overflow-hidden rounded-lg bg-pine p-8 text-white sm:p-12">
            <Handshake aria-hidden="true" className="text-wheat" size={34} />
            <h2 className="mt-8 max-w-[13ch] text-4xl text-white sm:text-5xl">
              A local relationship, built around clear next steps.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/72">
              MSIA is led by owner Robert Hoff. Additional biographies,
              locations, hours, and direct contact details remain intentionally
              unpublished until the business confirms them.
            </p>
          </div>

          <div>
            <p className="text-sm font-bold tracking-[0.12em] text-pine/78 uppercase">
              Questions worth asking
            </p>
            <h2 className="mt-4 text-4xl sm:text-5xl">Begin informed.</h2>
            <div className="mt-8 divide-y divide-pine/15 border-y border-pine/15">
              {publicFaqs.slice(0, 3).map((faq) => (
                <article key={faq.question} className="py-6">
                  <h3 className="text-xl">{faq.question}</h3>
                  <p className="mt-3 leading-7 text-ink/68">{faq.answer}</p>
                </article>
              ))}
            </div>
            <Link
              href="/resources"
              className="mt-7 inline-flex min-h-11 items-center gap-2 font-bold text-pine underline decoration-wheat decoration-2 underline-offset-4"
            >
              Read resources and FAQs
              <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </div>
        </Container>
      </section>

      <section className="border-t border-pine/12 bg-white py-16 lg:py-20">
        <Container className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-bold tracking-[0.12em] text-pine/78 uppercase">
              Ready to begin?
            </p>
            <h2 className="mt-3 max-w-[18ch] text-3xl sm:text-4xl">
              Start with a general question. Keep sensitive details offline.
            </h2>
          </div>
          <Link
            href="/contact"
            className={buttonStyles({ variant: "primary", size: "large" })}
          >
            Start a quote request
            <ArrowRight aria-hidden="true" size={18} />
          </Link>
        </Container>
      </section>
    </>
  );
}
