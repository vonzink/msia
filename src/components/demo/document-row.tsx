"use client";

import { Eye, FileText } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { demoDisclosures } from "@/lib/demo/disclosures";
import type { DemoDocument } from "@/lib/integrations/types";

export function DocumentRow({ document }: { document: DemoDocument }) {
  const [confirmed, setConfirmed] = useState(false);
  const confirmationRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (confirmed) confirmationRef.current?.focus();
  }, [confirmed]);

  return (
    <article className="border-b border-pine/12 bg-white p-5 last:border-b-0 sm:flex sm:flex-wrap sm:items-center sm:justify-between sm:gap-6">
      <div className="flex min-w-0 gap-3">
        <FileText
          aria-hidden="true"
          className="mt-0.5 shrink-0 text-pine"
          size={21}
        />
        <div className="min-w-0">
          <h2 className="truncate text-lg">{document.label}</h2>
          <p className="mt-1 text-xs text-ink/55">
            {document.policyId} · Updated{" "}
            <time dateTime={document.updatedAt}>{document.updatedAt}</time>
          </p>
        </div>
      </div>
      <Button
        variant="quiet"
        className="mt-4 w-full sm:mt-0 sm:w-auto"
        aria-label={`Preview ${document.label}`}
        onClick={() => setConfirmed(true)}
      >
        <Eye aria-hidden="true" size={16} />
        Preview
      </Button>
      {confirmed ? (
        <p
          ref={confirmationRef}
          role="status"
          tabIndex={-1}
          className="mt-4 border-l-2 border-wheat pl-3 text-sm font-bold text-pine sm:basis-full"
        >
          {demoDisclosures.document}
        </p>
      ) : null}
    </article>
  );
}
