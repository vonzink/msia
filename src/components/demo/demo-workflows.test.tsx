import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactElement } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { AppointmentDemoForm } from "@/components/forms/appointment-demo-form";
import { CertificateRequestDemoForm } from "@/components/forms/certificate-request-demo-form";
import { ClaimReportDemoForm } from "@/components/forms/claim-report-demo-form";
import { PaymentRoutingDemoForm } from "@/components/forms/payment-routing-demo-form";
import { PolicyChangeDemoForm } from "@/components/forms/policy-change-demo-form";
import { SecureMessageDemoForm } from "@/components/forms/secure-message-demo-form";
import type { ClaimsProvider } from "@/lib/integrations/contracts";

const consoleMethods = ["log", "info", "warn", "error"] as const;

describe("interactive client-service demos", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
    vi.spyOn(Storage.prototype, "setItem");
    for (const method of consoleMethods)
      vi.spyOn(console, method).mockImplementation(() => undefined);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  const workflows: readonly {
    name: string;
    renderForm: () => ReactElement;
    complete: (user: ReturnType<typeof userEvent.setup>) => Promise<void>;
    confirmation: string;
  }[] = [
    {
      name: "claim",
      renderForm: () => <ClaimReportDemoForm />,
      complete: async (user) => {
        await user.selectOptions(
          screen.getByLabelText(/^Sample policy/),
          "DEMO-HOME-1042",
        );
        await user.selectOptions(
          screen.getByLabelText(/^Incident category/),
          "weather",
        );
        await user.type(screen.getByLabelText(/^Incident date/), "2026-08-01");
      },
      confirmation: "No claim was filed.",
    },
    {
      name: "payment",
      renderForm: () => <PaymentRoutingDemoForm />,
      complete: async (user) => {
        await user.selectOptions(
          screen.getByLabelText(/^Sample payment destination/),
          "DEMO-ROUTE-PAYMENTS",
        );
      },
      confirmation:
        "No payment was made and no payment details were collected.",
    },
    {
      name: "policy change",
      renderForm: () => <PolicyChangeDemoForm />,
      complete: async (user) => {
        await user.selectOptions(
          screen.getByLabelText(/^Change category/),
          "vehicle",
        );
        await user.type(
          screen.getByLabelText(/^General summary/),
          "Preview adding a sample vehicle only",
        );
      },
      confirmation: "No coverage was changed, bound, canceled, or renewed.",
    },
    {
      name: "certificate",
      renderForm: () => <CertificateRequestDemoForm />,
      complete: async (user) => {
        await user.selectOptions(
          screen.getByLabelText(/^Sample policy/),
          "DEMO-BIZ-3114",
        );
        await user.selectOptions(
          screen.getByLabelText(/^Certificate purpose/),
          "vendor",
        );
      },
      confirmation: "No document was requested, created, or downloaded.",
    },
    {
      name: "message",
      renderForm: () => <SecureMessageDemoForm />,
      complete: async (user) => {
        await user.selectOptions(
          screen.getByLabelText(/^Message topic/),
          "renewal",
        );
        await user.type(
          screen.getByLabelText(/^General message/),
          "Explain the fictional renewal timeline",
        );
      },
      confirmation: "No message was sent or stored.",
    },
    {
      name: "appointment",
      renderForm: () => <AppointmentDemoForm />,
      complete: async (user) => {
        await user.selectOptions(
          screen.getByLabelText(/^Sample appointment time/),
          "Tuesday, September 15 at 10:00 AM",
        );
      },
      confirmation: "No appointment was scheduled.",
    },
  ];

  it.each(workflows)(
    "completes the $name preview with an exact non-action statement",
    async ({ renderForm, complete, confirmation }) => {
      const user = userEvent.setup();
      render(renderForm());

      const disclosure = screen.getByText(confirmation);
      const firstControl = screen.getAllByRole("combobox")[0];
      expect(disclosure.compareDocumentPosition(firstControl)).toBe(
        Node.DOCUMENT_POSITION_FOLLOWING,
      );

      await complete(user);
      await user.click(screen.getByRole("button", { name: /create|preview/i }));

      expect(await screen.findByText(confirmation)).toBeInTheDocument();
      expect(
        screen.getByRole("heading", { name: "Demo confirmation created" }),
      ).toHaveFocus();
      expect(globalThis.fetch).not.toHaveBeenCalled();
      expect(localStorage.setItem).not.toHaveBeenCalled();
      expect(sessionStorage.setItem).not.toHaveBeenCalled();
      expect(
        screen.queryByLabelText(
          /card number|bank account|routing number|social security|government id|medical/i,
        ),
      ).not.toBeInTheDocument();

      const consoleOutput = consoleMethods
        .flatMap((method) => vi.mocked(console[method]).mock.calls.flat())
        .join(" ");
      expect(consoleOutput).not.toContain("fictional renewal timeline");
      expect(consoleOutput).not.toContain("sample vehicle only");
    },
  );

  it("disables duplicate submission and focuses the completed result", async () => {
    let resolveReport!: (
      value: Awaited<ReturnType<ClaimsProvider["report"]>>,
    ) => void;
    const report = vi.fn(
      () =>
        new Promise<Awaited<ReturnType<ClaimsProvider["report"]>>>(
          (resolve) => {
            resolveReport = resolve;
          },
        ),
    );
    const user = userEvent.setup();
    render(<ClaimReportDemoForm report={report} />);

    await user.selectOptions(
      screen.getByLabelText(/^Sample policy/),
      "DEMO-HOME-1042",
    );
    await user.selectOptions(
      screen.getByLabelText(/^Incident category/),
      "weather",
    );
    await user.type(screen.getByLabelText(/^Incident date/), "2026-08-01");
    await user.click(
      screen.getByRole("button", { name: /create demo claim/i }),
    );

    expect(screen.getByRole("button", { name: /creating/i })).toBeDisabled();
    expect(report).toHaveBeenCalledTimes(1);

    await act(async () => {
      resolveReport({
        status: "success",
        data: { label: "Sample claim report preview" },
        demoReference: "DEMO-CLAIM-TEST",
      });
    });

    await waitFor(() =>
      expect(
        screen.getByRole("heading", { name: "Demo confirmation created" }),
      ).toHaveFocus(),
    );
  });

  it("shows a safe error and lets the user retry without retaining submitted text", async () => {
    const user = userEvent.setup();
    render(<SecureMessageDemoForm simulateError />);

    await user.selectOptions(
      screen.getByLabelText(/^Message topic/),
      "renewal",
    );
    await user.type(
      screen.getByLabelText(/^General message/),
      "Private retry phrase 4821",
    );
    await user.click(
      screen.getByRole("button", { name: /create demo message/i }),
    );

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "This demo action could not be completed. Please try again.",
    );
    expect(
      screen.queryByText(/Private retry phrase 4821/i),
    ).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /retry/i }));
    expect(screen.getByLabelText(/^General message/)).toHaveValue("");
  });
});
