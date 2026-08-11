import { Accessibility } from "lucide-react";
import Link from "next/link";

import { PageHero } from "@/components/public/page-hero";
import { Container } from "@/components/ui/container";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Accessibility",
  description:
    "Learn about accessibility features included in the MSIA website demonstration.",
  path: "/accessibility",
});

const supportedFeatures = [
  "Semantic landmarks and heading structure",
  "A skip link for reaching page content",
  "Keyboard-operable navigation and interactive controls",
  "Visible keyboard focus indicators",
  "Reduced-motion preferences for interface animation",
] as const;

export default function AccessibilityPage() {
  return (
    <>
      <PageHero
        eyebrow="Accessibility"
        title="Accessibility"
        description="MSIA is committed to making this demonstration understandable and usable for as many people as possible."
        icon={Accessibility}
      />

      <section className="bg-white py-20 lg:py-28">
        <Container className="max-w-4xl">
          <div className="grid gap-10 text-ink/75">
            <section>
              <h2 className="text-3xl">Current supported features</h2>
              <ul className="mt-5 grid gap-3 border-y border-pine/15 py-5">
                {supportedFeatures.map((feature) => (
                  <li key={feature} className="flex gap-3">
                    <span aria-hidden="true" className="font-bold text-wheat">
                      —
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h2 className="text-3xl">Help improve this experience</h2>
              <p className="mt-4">
                If you encounter an accessibility barrier while using this
                demonstration, please describe the page and the issue through
                the contact path. This page does not make a statement of legal
                or regulatory compliance.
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
