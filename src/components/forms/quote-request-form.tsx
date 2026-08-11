"use client";

import { useEffect, useRef, useState } from "react";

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
import { createDemoReference, quoteSchema } from "@/lib/validation/forms";

const initialValues = {
  fullName: "",
  email: "",
  phone: "",
  coverageInterest: "",
  message: "",
};

export function QuoteRequestForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">(
    "idle",
  );
  const [reference, setReference] = useState("");
  const errorSummaryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (Object.keys(errors).length > 0) {
      errorSummaryRef.current?.focus();
    }
  }, [errors]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = quoteSchema.safeParse(values);

    if (!parsed.success) {
      setErrors(fieldErrorsFrom(parsed.error));
      return;
    }

    setErrors({});
    setStatus("submitting");
    await new Promise((resolve) => setTimeout(resolve, 40));
    setValues(initialValues);
    setReference(createDemoReference("QUOTE"));
    setStatus("success");
  }

  if (status === "success") {
    return (
      <DemoConfirmation
        reference={reference}
        actionStatement="No quote was requested and no coverage was bound, changed, canceled, or renewed."
        onReset={() => setStatus("idle")}
      />
    );
  }

  return (
    <form
      aria-label="Demo quote request"
      className="grid gap-6"
      noValidate
      onSubmit={handleSubmit}
    >
      <DemoFormNotice />
      {Object.keys(errors).length > 0 ? (
        <ErrorSummary ref={errorSummaryRef} errors={errors} />
      ) : null}

      <div className="grid gap-6 sm:grid-cols-2">
        <FormField
          id="quote-name"
          label="Full name"
          error={errors.fullName}
          required
        >
          <input
            id="quote-name"
            name="fullName"
            required
            autoComplete="name"
            value={values.fullName}
            disabled={status === "submitting"}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={describedBy(
              "quote-name",
              false,
              Boolean(errors.fullName),
            )}
            className={fieldControlClassName}
            onChange={(event) =>
              setValues((current) => ({
                ...current,
                fullName: event.target.value,
              }))
            }
          />
        </FormField>
        <FormField id="quote-email" label="Email" error={errors.email} required>
          <input
            id="quote-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={values.email}
            disabled={status === "submitting"}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy(
              "quote-email",
              false,
              Boolean(errors.email),
            )}
            className={fieldControlClassName}
            onChange={(event) =>
              setValues((current) => ({
                ...current,
                email: event.target.value,
              }))
            }
          />
        </FormField>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <FormField
          id="quote-phone"
          label="Phone (optional)"
          description="General callback number only."
          error={errors.phone}
        >
          <input
            id="quote-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            disabled={status === "submitting"}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={describedBy(
              "quote-phone",
              true,
              Boolean(errors.phone),
            )}
            className={fieldControlClassName}
            onChange={(event) =>
              setValues((current) => ({
                ...current,
                phone: event.target.value,
              }))
            }
          />
        </FormField>
        <FormField
          id="quote-interest"
          label="Coverage interest"
          error={errors.coverageInterest}
          required
        >
          <select
            id="quote-interest"
            name="coverageInterest"
            required
            value={values.coverageInterest}
            disabled={status === "submitting"}
            aria-invalid={Boolean(errors.coverageInterest)}
            aria-describedby={describedBy(
              "quote-interest",
              false,
              Boolean(errors.coverageInterest),
            )}
            className={fieldControlClassName}
            onChange={(event) =>
              setValues((current) => ({
                ...current,
                coverageInterest: event.target.value,
              }))
            }
          >
            <option value="">Choose one</option>
            <option value="personal">Personal insurance</option>
            <option value="business">Business insurance</option>
            <option value="unsure">Not sure yet</option>
          </select>
        </FormField>
      </div>

      <FormField
        id="quote-message"
        label="General notes (optional)"
        description="Describe what you want to protect without policy, payment, claim, health, or identifying details."
        error={errors.message}
      >
        <textarea
          id="quote-message"
          name="message"
          rows={5}
          value={values.message}
          disabled={status === "submitting"}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describedBy(
            "quote-message",
            true,
            Boolean(errors.message),
          )}
          className={fieldControlClassName}
          onChange={(event) =>
            setValues((current) => ({
              ...current,
              message: event.target.value,
            }))
          }
        />
      </FormField>

      <Button type="submit" size="large" disabled={status === "submitting"}>
        {status === "submitting"
          ? "Creating local confirmation…"
          : "Create demo quote confirmation"}
      </Button>
    </form>
  );
}
