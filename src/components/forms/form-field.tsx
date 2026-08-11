import type { ReactNode } from "react";

export const fieldControlClassName =
  "min-h-12 w-full rounded-md border border-pine/22 bg-white px-4 py-3 text-base text-ink shadow-[0_1px_0_rgba(18,63,55,0.04)] placeholder:text-ink/38 disabled:cursor-not-allowed disabled:opacity-60";

export function FormField({
  id,
  label,
  description,
  error,
  required = false,
  children,
}: {
  id: string;
  label: string;
  description?: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block font-bold text-pine">
        {label}
        {required ? (
          <span aria-hidden="true" className="ml-1 text-sm text-pine/58">
            (required)
          </span>
        ) : null}
      </label>
      {description ? (
        <p
          id={`${id}-description`}
          className="mt-1 text-sm leading-5 text-ink/58"
        >
          {description}
        </p>
      ) : null}
      <div className="mt-2">{children}</div>
      {error ? (
        <p
          id={`${id}-error`}
          className="mt-2 text-sm font-semibold text-[#9f2f24]"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function describedBy(id: string, description: boolean, error: boolean) {
  return (
    [description ? `${id}-description` : null, error ? `${id}-error` : null]
      .filter(Boolean)
      .join(" ") || undefined
  );
}
