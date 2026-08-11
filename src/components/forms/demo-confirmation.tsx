"use client";

import { CheckCircle2 } from "lucide-react";
import { useEffect, useRef } from "react";

import { Button } from "@/components/ui/button";

export function DemoConfirmation({
  reference,
  actionStatement,
  onReset,
}: {
  reference: string;
  actionStatement: string;
  onReset: () => void;
}) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      className="rounded-lg border border-pine/14 bg-prairie/25 p-7 sm:p-9"
    >
      <CheckCircle2 aria-hidden="true" className="text-pine" size={34} />
      <h3 ref={headingRef} tabIndex={-1} className="mt-5 text-3xl">
        Demo confirmation created
      </h3>
      <p className="mt-4 text-lg font-bold text-pine">
        No information was sent or stored.
      </p>
      <p className="mt-2 leading-7 text-ink/68">{actionStatement}</p>
      <p className="mt-5 text-sm font-semibold text-pine/78">
        Demo reference: {reference}
      </p>
      <Button className="mt-7" variant="quiet" onClick={onReset}>
        Start another demo request
      </Button>
    </div>
  );
}
