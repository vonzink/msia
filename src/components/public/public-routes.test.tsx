import { render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { describe, expect, it } from "vitest";

import AboutPage from "@/app/(public)/about/page";
import BusinessInsurancePage from "@/app/(public)/business-insurance/page";
import ContactPage from "@/app/(public)/contact/page";
import InsuranceCompaniesPage from "@/app/(public)/insurance-companies/page";
import AutoRecreationPage from "@/app/(public)/personal-insurance/auto-recreation/page";
import HomeInsurancePage from "@/app/(public)/personal-insurance/home/page";
import PersonalInsurancePage from "@/app/(public)/personal-insurance/page";
import ReferralsPage from "@/app/(public)/referrals/page";
import ResourcesPage from "@/app/(public)/resources/page";

const expectedPages: readonly [string, ComponentType, string][] = [
  ["Personal Insurance", PersonalInsurancePage, "/personal-insurance/home"],
  ["Home and Property", HomeInsurancePage, "/contact"],
  ["Auto and Recreation", AutoRecreationPage, "/contact"],
  ["Business Insurance", BusinessInsurancePage, "/contact"],
  ["Resources and FAQs", ResourcesPage, "/contact"],
  ["About MSIA", AboutPage, "/contact"],
  ["Contact MSIA", ContactPage, "#quote-request"],
  ["Referral Partners", ReferralsPage, "#referral-demo"],
];

const historicalCarrierNames = [
  "Allstate",
  "Bristol West",
  "BTIS",
  "Chubb",
  "Farmers",
  "Foremost",
  "The Hanover",
  "The Hartford",
  "Hiscox",
  "Liberty Mutual",
  "Nationwide",
  "Progressive",
  "Safeco",
  "State Auto",
  "Tokio Marine",
  "Travelers",
  "USLI",
] as const;

describe("public informational routes", () => {
  it.each(expectedPages)(
    "renders %s with one H1 and a clear next path",
    (heading, Page, expectedHref) => {
      const { unmount } = render(<Page />);

      expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
      expect(
        screen.getByRole("heading", { level: 1, name: heading }),
      ).toBeInTheDocument();
      expect(
        screen
          .getAllByRole("link")
          .some((link) => link.getAttribute("href")?.includes(expectedHref)),
      ).toBe(true);

      unmount();
    },
  );

  it("withholds unapproved carrier names and uses neutral availability copy", () => {
    const { container } = render(<InsuranceCompaniesPage />);
    const pageText = container.textContent ?? "";

    expect(
      screen.getByRole("heading", { level: 1, name: "Insurance Companies" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Coverage options and availability vary by product and location. Contact MSIA for current details.",
      ),
    ).toBeInTheDocument();

    for (const carrierName of historicalCarrierNames) {
      expect(pageText).not.toContain(carrierName);
    }
  });
});
