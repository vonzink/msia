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
import { createDemoReference, referralSchema } from "@/lib/validation/forms";

type FileMetadataState = Readonly<{
  name: string;
  size: number;
  type: string;
}>;

const initialValues = {
  fullName: "",
  email: "",
  organization: "",
  opportunitySummary: "",
};

export function ReferralForm() {
  const [values, setValues] = useState(initialValues);
  const [fileMetadata, setFileMetadata] = useState<FileMetadataState>();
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
    const parsed = referralSchema.safeParse({ ...values, fileMetadata });

    if (!parsed.success) {
      setErrors(fieldErrorsFrom(parsed.error));
      return;
    }

    setErrors({});
    setStatus("submitting");
    await new Promise((resolve) => setTimeout(resolve, 40));
    setValues(initialValues);
    setFileMetadata(undefined);
    setReference(createDemoReference("REFERRAL"));
    setStatus("success");
  }

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const selected = event.currentTarget.files?.[0];

    if (!selected) {
      setFileMetadata(undefined);
      return;
    }

    setFileMetadata({
      name: selected.name,
      size: selected.size,
      type: selected.type,
    });
    event.currentTarget.value = "";
  }

  if (status === "success") {
    return (
      <DemoConfirmation
        reference={reference}
        actionStatement="No referral was submitted and no file was uploaded."
        onReset={() => setStatus("idle")}
      />
    );
  }

  return (
    <form
      aria-label="Demo referral form"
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
          id="referral-name"
          label="Your name"
          error={errors.fullName}
          required
        >
          <input
            id="referral-name"
            name="fullName"
            required
            autoComplete="name"
            value={values.fullName}
            disabled={status === "submitting"}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={describedBy(
              "referral-name",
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
          id="referral-email"
          label="Work email"
          error={errors.email}
          required
        >
          <input
            id="referral-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={values.email}
            disabled={status === "submitting"}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy(
              "referral-email",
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

      <FormField
        id="referral-organization"
        label="Organization (optional)"
        error={errors.organization}
      >
        <input
          id="referral-organization"
          name="organization"
          autoComplete="organization"
          value={values.organization}
          disabled={status === "submitting"}
          aria-invalid={Boolean(errors.organization)}
          aria-describedby={describedBy(
            "referral-organization",
            false,
            Boolean(errors.organization),
          )}
          className={fieldControlClassName}
          onChange={(event) =>
            setValues((current) => ({
              ...current,
              organization: event.target.value,
            }))
          }
        />
      </FormField>

      <FormField
        id="referral-context"
        label="General referral context"
        description="Do not name or identify a client. Describe the general introduction only."
        error={errors.opportunitySummary}
        required
      >
        <textarea
          id="referral-context"
          name="opportunitySummary"
          required
          rows={5}
          value={values.opportunitySummary}
          disabled={status === "submitting"}
          aria-invalid={Boolean(errors.opportunitySummary)}
          aria-describedby={describedBy(
            "referral-context",
            true,
            Boolean(errors.opportunitySummary),
          )}
          className={fieldControlClassName}
          onChange={(event) =>
            setValues((current) => ({
              ...current,
              opportunitySummary: event.target.value,
            }))
          }
        />
      </FormField>

      <FormField
        id="referral-file"
        label="Supporting file metadata (optional)"
        description="PDF, JPG, or PNG metadata only; maximum 10 MB. File bytes are never read or uploaded."
        error={errors.fileMetadata}
      >
        <input
          id="referral-file"
          name="fileMetadata"
          type="file"
          accept="application/pdf,image/jpeg,image/png"
          disabled={status === "submitting"}
          aria-invalid={Boolean(errors.fileMetadata)}
          aria-describedby={describedBy(
            "referral-file",
            true,
            Boolean(errors.fileMetadata),
          )}
          className={`${fieldControlClassName} file:mr-4 file:rounded file:border-0 file:bg-pine file:px-3 file:py-2 file:font-bold file:text-white`}
          onChange={handleFileChange}
        />
        {fileMetadata ? (
          <p className="mt-2 text-sm font-semibold text-pine">
            {fileMetadata.name} — metadata only
          </p>
        ) : null}
      </FormField>

      <Button type="submit" size="large" disabled={status === "submitting"}>
        {status === "submitting"
          ? "Creating local confirmation…"
          : "Create demo referral confirmation"}
      </Button>
    </form>
  );
}
