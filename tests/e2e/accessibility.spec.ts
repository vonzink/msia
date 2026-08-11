import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const axeRoutes = [
  ["/", "Home"],
  ["/personal-insurance", "Personal Insurance"],
  ["/business-insurance", "Business Insurance"],
  ["/service", "Service Center"],
  ["/contact", "Contact"],
  ["/client-login", "Client Login"],
  ["/demo", "Demo Dashboard"],
  ["/demo/policies", "Demo Policies"],
  ["/demo/claims", "Interactive Demo Form"],
] as const;

for (const [path, label] of axeRoutes) {
  test(`${label} has no serious or critical axe violations`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    const results = await new AxeBuilder({ page }).analyze();
    const blocking = results.violations.filter(({ impact }) =>
      ["serious", "critical"].includes(impact ?? ""),
    );

    expect(blocking).toEqual([]);
  });
}

test("skip navigation reaches and focuses the main content", async ({
  page,
}) => {
  await page.goto("/");

  await page.keyboard.press("Tab");
  const skipLink = page.getByRole("link", { name: "Skip to main content" });
  await expect(skipLink).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main-content")).toBeFocused();
});

test("public mobile navigation opens, focuses its first link, and restores focus", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Open navigation" });

  await trigger.focus();
  await page.keyboard.press("Enter");
  await expect(
    page
      .getByRole("navigation", { name: "Mobile navigation" })
      .getByRole("link", { name: "Personal Insurance" }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
});

test("FAQ accordions toggle from the keyboard", async ({ page }) => {
  await page.goto("/resources");
  const summary = page.getByText(
    "Can coverage be started through this website?",
  );
  const details = summary.locator("xpath=ancestor::details");

  await summary.focus();
  await page.keyboard.press("Enter");
  await expect(details).toHaveAttribute("open", "");
  await page.keyboard.press("Space");
  await expect(details).not.toHaveAttribute("open", "");
});

test("demo navigation dialog closes with Escape and restores trigger focus", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/demo");
  const trigger = page.getByRole("button", { name: "Open demo navigation" });

  await trigger.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Demo portal navigation" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("link", { name: "Overview" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("invalid quote submission moves focus to the form error summary", async ({
  page,
}) => {
  await page.goto("/contact");
  await page
    .getByRole("form", { name: "Demo quote request" })
    .getByRole("button", { name: "Create demo quote confirmation" })
    .click();

  await expect(
    page.getByRole("alert").filter({
      hasText: "Check the highlighted fields.",
    }),
  ).toBeFocused();
});
