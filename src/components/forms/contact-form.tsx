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
import { contactSchema, createDemoReference } from "@/lib/validation/forms";

const initialValues = {
  fullName: "",
  email: "",
  topic: "",
  message: "",
};

export function ContactForm() {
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
    const parsed = contactSchema.safeParse(values);

    if (!parsed.success) {
      setErrors(fieldErrorsFrom(parsed.error));
      return;
    }

    setErrors({});
    setStatus("submitting");
    await new Promise((resolve) => setTimeout(resolve, 40));
    setValues(initialValues);
    setReference(createDemoReference("CONTACT"));
    setStatus("success");
  }

  if (status === "success") {
    return (
      <DemoConfirmation
        reference={reference}
        actionStatement="No message was sent, and no agency or third-party system received this request."
        onReset={() => setStatus("idle")}
      />
    );
  }

  return (
    <form
      aria-label="Demo contact form"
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
          id="contact-name"
          label="Full name"
          error={errors.fullName}
          required
        >
          <input
            id="contact-name"
            name="fullName"
            required
            autoComplete="name"
            value={values.fullName}
            disabled={status === "submitting"}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={describedBy(
              "contact-name",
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
        <FormField
          id="contact-email"
          label="Email"
          error={errors.email}
          required
        >
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={values.email}
            disabled={status === "submitting"}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy(
              "contact-email",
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

      <FormField id="contact-topic" label="Topic" error={errors.topic} required>
        <select
          id="contact-topic"
          name="topic"
          required
          value={values.topic}
          disabled={status === "submitting"}
          aria-invalid={Boolean(errors.topic)}
          aria-describedby={describedBy(
            "contact-topic",
            false,
            Boolean(errors.topic),
          )}
          className={fieldControlClassName}
          onChange={(event) =>
            setValues((current) => ({ ...current, topic: event.target.value }))
          }
        >
          <option value="">Choose one</option>
          <option value="quote">Quote question</option>
          <option value="service">Current-client service question</option>
          <option value="general">General question</option>
        </select>
      </FormField>

      <FormField
        id="contact-message"
        label="General question"
        description="Keep the question general and non-sensitive."
        error={errors.message}
        required
      >
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          value={values.message}
          disabled={status === "submitting"}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describedBy(
            "contact-message",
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
          : "Create demo contact confirmation"}
      </Button>
    </form>
  );
}
