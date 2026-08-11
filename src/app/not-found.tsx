import Link from "next/link";

import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center bg-paper py-20 lg:py-28">
      <Container className="max-w-3xl">
        <p className="text-sm font-bold tracking-[0.12em] text-pine/78 uppercase">
          Page not found
        </p>
        <h1 className="mt-4 text-5xl sm:text-6xl">
          Let&apos;s find a clear next step.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-ink/70">
          The page you requested is not available. Return to the MSIA home page
          or use the contact path for a general question.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-h-12 items-center justify-center rounded-md bg-pine px-5 py-3 font-bold text-white shadow-[4px_4px_0_var(--wheat)] hover:bg-pine/92"
          >
            Return home
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-12 items-center justify-center rounded-md border border-pine/25 bg-white px-5 py-3 font-bold text-pine hover:border-pine"
          >
            Contact MSIA
          </Link>
        </div>
      </Container>
    </main>
  );
}
