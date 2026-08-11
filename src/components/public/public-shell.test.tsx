import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { SiteHeader } from "@/components/public/site-header";

describe("SiteHeader", () => {
  it("exposes primary navigation and client-service actions", () => {
    render(<SiteHeader />);

    expect(
      screen.getByRole("navigation", { name: /primary/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /request a quote/i }),
    ).toHaveAttribute("href", "/contact");
    expect(screen.getByRole("link", { name: /client login/i })).toHaveAttribute(
      "href",
      "/client-login",
    );
  });

  it("closes mobile navigation with Escape and returns focus", async () => {
    const user = userEvent.setup();
    render(<SiteHeader />);

    const menuButton = screen.getByRole("button", { name: /open navigation/i });
    await user.click(menuButton);

    expect(
      screen.getByRole("navigation", { name: /mobile navigation/i }),
    ).toBeInTheDocument();

    await user.keyboard("{Escape}");

    expect(
      screen.queryByRole("navigation", { name: /mobile navigation/i }),
    ).not.toBeInTheDocument();
    expect(menuButton).toHaveFocus();
  });
});
