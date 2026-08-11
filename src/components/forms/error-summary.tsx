import { forwardRef } from "react";

import type { FieldErrors } from "@/components/forms/form-errors";

export const ErrorSummary = forwardRef<HTMLDivElement, { errors: FieldErrors }>(
  function ErrorSummary({ errors }, ref) {
    return (
      <div
        ref={ref}
        role="alert"
        tabIndex={-1}
        className="rounded-md border-l-4 border-[#9f2f24] bg-[#fff3f1] p-5 text-ink"
      >
        <p className="font-bold text-[#7f2119]">
          Check the highlighted fields.
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
          {Object.entries(errors).map(([field, error]) => (
            <li key={field}>{error}</li>
          ))}
        </ul>
      </div>
    );
  },
);
