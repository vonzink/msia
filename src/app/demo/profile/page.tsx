import type { Metadata } from "next";
import { CircleUserRound, LockKeyhole } from "lucide-react";

import { DemoPageHeader } from "@/components/demo/demo-page-header";

export const metadata: Metadata = { title: "Profile" };

export default function ProfilePage() {
  return (
    <>
      <DemoPageHeader
        eyebrow="Fictional household record"
        title="Profile"
        description="A deliberately limited sample identity for evaluating layout and content hierarchy—not a client account or authenticated profile."
      />

      <section className="mt-9 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <article className="border border-pine/14 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-4 border-b border-pine/12 pb-6">
            <span className="grid size-12 place-items-center rounded-full bg-prairie/32 text-pine">
              <CircleUserRound aria-hidden="true" size={26} />
            </span>
            <div>
              <h2 className="text-2xl">Sample Client</h2>
              <p className="mt-1 font-mono text-xs font-bold text-ink/52">
                DEMO-CLIENT-001
              </p>
            </div>
          </div>
          <dl className="mt-6 grid gap-5 sm:grid-cols-2">
            {[
              ["Household label", "Sample household"],
              ["Preferred contact", "Fictional email preview"],
              ["Service region", "Sample region"],
              ["Record status", "Demo only"],
            ].map(([term, value]) => (
              <div key={term}>
                <dt className="text-xs font-bold tracking-[0.08em] text-ink/48 uppercase">
                  {term}
                </dt>
                <dd className="mt-1 font-bold text-pine">{value}</dd>
              </div>
            ))}
          </dl>
        </article>

        <aside className="border border-wheat/40 bg-[#fffaf0] p-6 sm:p-8">
          <LockKeyhole
            aria-hidden="true"
            className="text-wheat-ink"
            size={28}
          />
          <h2 className="mt-6 text-2xl">No account controls</h2>
          <p className="mt-4 leading-7 text-ink/66">
            Authentication, password management, identity verification, profile
            editing, and production data access are intentionally absent.
          </p>
        </aside>
      </section>
    </>
  );
}
