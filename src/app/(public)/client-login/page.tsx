import { LockKeyhole, MonitorCog, ShieldCheck } from "lucide-react";
import Link from "next/link";

import { PageHero } from "@/components/public/page-hero";
import { buttonStyles } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { demoDisclosures } from "@/lib/demo/disclosures";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Client Login",
  description:
    "See the MSIA production-login boundary and enter the separate fictional demo portal without supplying credentials.",
  path: "/client-login",
});

export default function ClientLoginPage() {
  return (
    <>
      <PageHero
        eyebrow="Production access boundary"
        title="Client Login"
        description="The production client-login integration is not connected. This page will not ask for a username, password, policy number, or other account credential."
        icon={LockKeyhole}
      >
        <Link href="/service" className={buttonStyles({ variant: "quiet" })}>
          Client Service Center
        </Link>
      </PageHero>

      <section className="bg-white py-20 lg:py-28">
        <Container className="grid gap-8 lg:grid-cols-2 lg:gap-10">
          <article className="rounded-lg border border-pine/14 bg-paper p-7 sm:p-10">
            <MonitorCog aria-hidden="true" className="text-pine" size={32} />
            <p className="mt-8 text-xs font-bold tracking-[0.12em] text-wheat-ink uppercase">
              Production system
            </p>
            <h2 className="mt-3 text-3xl">Integration pending</h2>
            <p className="mt-5 leading-7 text-ink/68">
              A real client portal requires an approved identity provider,
              account ownership rules, agency-management integration, security
              review, and production support process.
            </p>
            <p className="mt-6 rounded-md border border-pine/14 bg-white p-4 text-sm font-bold text-pine">
              {demoDisclosures.login}
            </p>
          </article>

          <article className="rounded-lg border border-pine/14 bg-pine p-7 text-white shadow-[10px_10px_0_var(--wheat)] sm:p-10">
            <ShieldCheck aria-hidden="true" className="text-wheat" size={32} />
            <p className="mt-8 text-xs font-bold tracking-[0.12em] text-prairie uppercase">
              Separate fictional experience
            </p>
            <h2 className="mt-3 text-3xl text-white">
              Explore without credentials
            </h2>
            <p className="mt-5 leading-7 text-white/74">
              Preview sample policies, documents, renewals, and service
              workflows. Every record is fictional and every action stays inside
              the local demonstration.
            </p>
            <Link
              href="/demo"
              className={buttonStyles({
                variant: "secondary",
                className: "mt-8",
              })}
            >
              Explore Demo Portal
            </Link>
          </article>
        </Container>
      </section>
    </>
  );
}
