import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import HomePage from "@/app/(public)/page";

describe("HomePage", () => {
  it("presents the approved public paths and signature coverage files", () => {
    render(<HomePage />);

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByText("Home coverage file")).toBeInTheDocument();
    expect(screen.getByText("Auto coverage file")).toBeInTheDocument();
    expect(screen.getByText("Business coverage file")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /personal insurance/i }),
    ).toHaveAttribute("href", "/personal-insurance");
    expect(
      screen.getByRole("link", { name: /business insurance/i }),
    ).toHaveAttribute("href", "/business-insurance");
    expect(
      screen.getByRole("link", { name: /request a quote/i }),
    ).toHaveAttribute("href", "/contact");
    expect(
      screen.getByRole("link", { name: /client service center/i }),
    ).toHaveAttribute("href", "/service");
    expect(
      screen.getByRole("link", { name: /explore demo portal/i }),
    ).toHaveAttribute("href", "/demo");
  });
});
