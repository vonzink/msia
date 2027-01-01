import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { metadata as demoMetadata } from "@/app/demo/layout";
import DemoLoading from "@/app/demo/loading";
import PoliciesPage from "@/app/demo/policies/page";
import { DemoPortalShell } from "@/components/demo/demo-portal-shell";
import { DocumentRow } from "@/components/demo/document-row";
import { PolicySummaryCard } from "@/components/demo/policy-summary-card";
import { EmptyState } from "@/components/states/empty-state";
import { ErrorState } from "@/components/states/error-state";
import { UnavailableState } from "@/components/states/unavailable-state";
import { demoFixtures } from "@/lib/demo/fixtures";
import { scenarioFromSearchParams } from "@/lib/demo/scenarios";

describe("read-only demo portal", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
    vi.spyOn(Storage.prototype, "setItem");
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("keeps the demo identity and complete navigation visible", async () => {
    const user = userEvent.setup();
    render(
      <DemoPortalShell>
        <h1>Overview</h1>
      </DemoPortalShell>,
    );

    expect(screen.getByText(/demo experience/i)).toBeVisible();
    expect(screen.getByText(/sample client/i)).toBeVisible();

    const expectedLinks = [
      ["Overview", "/demo"],
      ["Policies", "/demo/policies"],
      ["Documents", "/demo/documents"],
      ["Claims", "/demo/claims"],
      ["Payments", "/demo/payments"],
      ["Service requests", "/demo/service-requests"],
      ["Messages", "/demo/messages"],
      ["Appointments", "/demo/appointments"],
      ["Renewals", "/demo/renewals"],
      ["Profile", "/demo/profile"],
    ] as const;

    for (const [name, href] of expectedLinks) {
      expect(screen.getByRole("link", { name, hidden: true })).toHaveAttribute(
        "href",
        href,
      );
    }
    expect(screen.queryByText(/log out|sign out/i)).not.toBeInTheDocument();

    const menuButton = screen.getByRole("button", {
      name: /open demo navigation/i,
    });
    await user.click(menuButton);
    expect(menuButton).toHaveAttribute("aria-expanded", "true");
    fireEvent.keyDown(window, { key: "Escape" });
    expect(menuButton).toHaveFocus();
    expect(menuButton).toHaveAttribute("aria-expanded", "false");
  });

  it("renders the loading, empty, unavailable, and safe error states", () => {
    const { rerender } = render(<DemoLoading />);
    expect(screen.getByRole("status")).toHaveTextContent(/loading sample/i);

    rerender(<EmptyState title="No sample policies" />);
    expect(screen.getByText("No sample policies")).toBeInTheDocument();

    rerender(<UnavailableState reason="The demo connection is unavailable." />);
    expect(
      screen.getByText(/demo connection is unavailable/i),
    ).toBeInTheDocument();

    rerender(<ErrorState message="This demo view could not be loaded." />);
    expect(screen.getByRole("alert")).toHaveTextContent(/could not be loaded/i);
  });

  it.each([
    ["success", /sample home policy/i],
    ["empty", /no sample policies/i],
    ["unavailable", /demo connection unavailable/i],
    ["error", /unable to load this demo view/i],
  ] as const)(
    "renders the %s policy-route result",
    async (scenario, expectedText) => {
      const page = await PoliciesPage({
        searchParams: Promise.resolve({ scenario }),
      });
      render(page);

      expect(screen.getByText(expectedText)).toBeInTheDocument();
    },
  );

  it("presents fictional policies and document actions without a download", async () => {
    const user = userEvent.setup();
    const { rerender } = render(
      <PolicySummaryCard policy={demoFixtures.policies[0]} />,
    );

    expect(screen.getByText("Sample Home Policy")).toBeInTheDocument();
    expect(screen.getByText("DEMO-HOME-1042")).toBeInTheDocument();

    rerender(<DocumentRow document={demoFixtures.documents[0]} />);
    await user.click(
      screen.getByRole("button", { name: /preview sample home declarations/i }),
    );

    expect(
      screen.getByText("No document was requested, created, or downloaded."),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: /download/i }),
    ).not.toBeInTheDocument();
    expect(globalThis.fetch).not.toHaveBeenCalled();
    expect(localStorage.setItem).not.toHaveBeenCalled();
    expect(sessionStorage.setItem).not.toHaveBeenCalled();
  });

  it("accepts valid scenarios only outside production", async () => {
    await expect(
      scenarioFromSearchParams(
        Promise.resolve({ scenario: "empty" }),
        "development",
      ),
    ).resolves.toBe("empty");
    await expect(
      scenarioFromSearchParams(
        Promise.resolve({ scenario: "invented" }),
        "development",
      ),
    ).resolves.toBe("success");
    await expect(
      scenarioFromSearchParams(
        Promise.resolve({ scenario: "error" }),
        "production",
      ),
    ).resolves.toBe("success");
  });

  it("marks the entire demo segment noindex", () => {
    expect(demoMetadata.robots).toMatchObject({ index: false, follow: false });
  });
});
