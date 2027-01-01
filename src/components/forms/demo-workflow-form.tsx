"use client";

import { RotateCcw, TriangleAlert } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { ZodType } from "zod";

import { DemoConfirmation } from "@/components/forms/demo-confirmation";
import { DemoFormNotice } from "@/components/forms/demo-form-notice";
import { ErrorSummary } from "@/components/forms/error-summary";
import {
  fieldErrorsFrom,
  type FieldErrors,
} from "@/components/forms/form-errors";
import {
  describedBy,
  fieldControlClassName,
  FormField,
} from "@/components/forms/form-field";
import { Button } from "@/components/ui/button";
import type { DemoResult } from "@/lib/integrations/types";

export type DemoWorkflowField = Readonly<{
  name: string;
  label: string;
  description?: string;
  kind: "select" | "textarea" | "date";
  options?: readonly Readonly<{ value: string; label: string }>[];
}>;

type ActionResult = DemoResult<{ label: string }>;

export function DemoWorkflowForm({
  ariaLabel,
  fields,
  schema,
  disclosure,
  submitLabel,
  submittingLabel,
  action,
}: {
  ariaLabel: string;
  fields: readonly DemoWorkflowField[];
  schema: ZodType;
  disclosure: string;
  submitLabel: string;
  submittingLabel: string;
  action: (values: Readonly<Record<string, string>>) => Promise<ActionResult>;
}) {
  const initialValues = useMemo(
    () => Object.fromEntries(fields.map((field) => [field.name, ""])),
    [fields],
  );
  const [values, setValues] = useState<Record<string, string>>(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [reference, setReference] = useState("");
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const actionErrorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (Object.keys(errors).length > 0) errorSummaryRef.current?.focus();
  }, [errors]);

  useEffect(() => {
    if (status === "error") actionErrorRef.current?.focus();
  }, [status]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      setErrors(fieldErrorsFrom(parsed.error));
      return;
    }

    setErrors({});
    setStatus("submitting");

    try {
      const result = await action(parsed.data as Record<string, string>);
      setValues(initialValues);

      if (result.status === "success") {
        setReference(result.demoReference);
        setStatus("success");
        return;
      }

      setStatus("error");
    } catch {
      setValues(initialValues);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <DemoConfirmation
        reference={reference}
        actionStatement={disclosure}
        onReset={() => {
          setReference("");
          setStatus("idle");
        }}
      />
    );
  }

  if (status === "error") {
    return (
      <div
        ref={actionErrorRef}
        role="alert"
        tabIndex={-1}
        className="border border-[#b85a4f]/35 bg-[#fff7f5] p-6"
      >
        <TriangleAlert
          aria-hidden="true"
          className="text-[#9d3f35]"
          size={28}
        />
        <h3 className="mt-5 text-2xl">Demo action unavailable</h3>
        <p className="mt-3 text-ink/68">
          This demo action could not be completed. Please try again.
        </p>
        <p className="mt-2 text-sm text-ink/58">
          No submitted value was retained.
        </p>
        <Button
          variant="quiet"
          className="mt-6"
          onClick={() => {
            setErrors({});
            setStatus("idle");
          }}
        >
          <RotateCcw aria-hidden="true" size={16} />
          Retry demo
        </Button>
      </div>
    );
  }

  return (
    <form
      aria-label={ariaLabel}
      className="grid gap-6"
      noValidate
      onSubmit={handleSubmit}
    >
      <DemoFormNotice actionStatement={disclosure} />
      {Object.keys(errors).length > 0 ? (
        <ErrorSummary ref={errorSummaryRef} errors={errors} />
      ) : null}

      {fields.map((field) => {
        const id = `${ariaLabel.toLowerCase().replaceAll(" ", "-")}-${field.name}`;
        const error = errors[field.name];
        const commonProps = {
          id,
          name: field.name,
          required: true,
          disabled: status === "submitting",
          value: values[field.name] ?? "",
          "aria-invalid": Boolean(error),
          "aria-describedby": describedBy(
            id,
            Boolean(field.description),
            Boolean(error),
          ),
          className: fieldControlClassName,
          onChange: (
            event: React.ChangeEvent<
              HTMLSelectElement | HTMLTextAreaElement | HTMLInputElement
            >,
          ) =>
            setValues((current) => ({
              ...current,
              [field.name]: event.target.value,
            })),
        };

        return (
          <FormField
            key={field.name}
            id={id}
            label={field.label}
            description={field.description}
            error={error}
            required
          >
            {field.kind === "select" ? (
              <select {...commonProps}>
                <option value="">Choose one</option>
                {field.options?.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            ) : field.kind === "textarea" ? (
              <textarea {...commonProps} rows={4} />
            ) : (
              <input {...commonProps} type="date" />
            )}
          </FormField>
        );
      })}

      <Button type="submit" size="large" disabled={status === "submitting"}>
        {status === "submitting" ? submittingLabel : submitLabel}
      </Button>
    </form>
  );
}
