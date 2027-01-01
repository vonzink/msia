import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import ClientLoginPage from "@/app/(public)/client-login/page";
import ClaimsGuidancePage from "@/app/(public)/service/claims/page";
import PaymentsGuidancePage from "@/app/(public)/service/payments/page";
import PolicyChangesPage from "@/app/(public)/service/policy-changes/page";
import ServicePage from "@/app/(public)/service/page";

describe("client service routes", () => {
  it("offers every approved service task from one clear front door", () => {
    render(<ServicePage />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Client Service Center" }),
    ).toBeInTheDocument();
    for (const task of [
      "Claims",
      "Payments",
      "Policy changes",
      "Documents",
      "Certificates",
      "Questions",
      "Appointments",
    ]) {
      expect(screen.getByRole("heading", { name: task })).toBeInTheDocument();
    }
  });

  it("keeps production login separate from the demo portal", () => {
    render(<ClientLoginPage />);

    expect(
      screen.getByRole("heading", { level: 1, name: /client login/i }),
    ).toBeInTheDocument();
    expect(screen.queryByLabelText(/password/i)).not.toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /explore demo portal/i }),
    ).toHaveAttribute("href", "/demo");
    expect(
      screen.getByText(/integration is not connected/i),
    ).toBeInTheDocument();
  });

  it("gives claims guidance without presenting a live filing path", () => {
    render(<ClaimsGuidancePage />);

    expect(screen.getByText("No claim was filed.")).toBeInTheDocument();
    expect(screen.getAllByText(/policy documents/i)).not.toHaveLength(0);
    expect(
      screen.queryByRole("button", { name: /file|submit/i }),
    ).not.toBeInTheDocument();
  });

  it("gives payment guidance without collecting or making a payment", () => {
    render(<PaymentsGuidancePage />);

    expect(
      screen.getByText(
        "No payment was made and no payment details were collected.",
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /no live carrier links/i }),
    ).toBeInTheDocument();
    expect(
      screen.queryByLabelText(/card|account|routing/i),
    ).not.toBeInTheDocument();
  });

  it("keeps all real policy changes offline", () => {
    render(<PolicyChangesPage />);

    expect(
      screen.getByText("No coverage was changed, bound, canceled, or renewed."),
    ).toBeInTheDocument();
  });
});
