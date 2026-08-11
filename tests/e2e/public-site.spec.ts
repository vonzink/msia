import { expect, test, type Page } from "@playwright/test";

const publicRoutes = [
  ["/", "Coverage starts with a clear conversation."],
  ["/about", "About MSIA"],
  ["/accessibility", "Accessibility"],
  ["/business-insurance", "Business Insurance"],
  ["/client-login", "Client Login"],
  ["/contact", "Contact MSIA"],
  ["/insurance-companies", "Insurance Companies"],
  ["/personal-insurance", "Personal Insurance"],
  ["/personal-insurance/auto-recreation", "Auto and Recreation"],
  ["/personal-insurance/home", "Home and Property"],
  ["/privacy", "Privacy"],
  ["/referrals", "Referral Partners"],
  ["/resources", "Resources and FAQs"],
  ["/service", "Client Service Center"],
  ["/service/claims", "Claims guidance"],
  ["/service/payments", "Payment guidance"],
  ["/service/policy-changes", "Policy changes"],
  ["/terms", "Terms"],
] as const;

const legacyRoutes = [
  ["/what-we-insure/", "/personal-insurance"],
  ["/contact/", "/contact"],
  ["/about/", "/about"],
  ["/get-started-with-mountain-state-insurance-agency/", "/referrals"],
] as const;

async function expectNoExternalOrMutationRequests(page: Page) {
  const forbidden: string[] = [];

  await page.route("**/*", async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    const isLocal = ["127.0.0.1", "localhost", "::1"].includes(url.hostname);
    const isMutation = ["POST", "PUT", "PATCH", "DELETE"].includes(
      request.method(),
    );

    if (!isLocal || isMutation) {
      forbidden.push(`${request.method()} ${request.url()}`);
      await route.abort("blockedbyclient");
      return;
    }

    await route.continue();
  });

  return () => expect(forbidden, "forbidden browser requests").toEqual([]);
}

test("primary navigation reaches personal insurance", async ({
  page,
  viewport,
}) => {
  await page.goto("/");

  if ((viewport?.width ?? 0) < 1024) {
    await page.getByRole("button", { name: "Open navigation" }).click();
    await page
      .getByRole("navigation", { name: "Mobile navigation" })
      .getByRole("link", { name: "Personal Insurance" })
      .click();
  } else {
    await page
      .getByRole("navigation", { name: "Primary navigation" })
      .getByRole("link", { name: "Personal Insurance" })
      .click();
  }

  await expect(page).toHaveURL(/\/personal-insurance$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Personal Insurance" }),
  ).toBeVisible();
});

test("home presents all three approved coverage files", async ({ page }) => {
  await page.goto("/");

  const coverageFiles = page.getByLabel(
    "Home, auto, and business coverage files",
  );
  await expect(
    coverageFiles.getByRole("heading", { name: "Home coverage file" }),
  ).toBeVisible();
  await expect(
    coverageFiles.getByRole("heading", { name: "Auto coverage file" }),
  ).toBeVisible();
  await expect(
    coverageFiles.getByRole("heading", { name: "Business coverage file" }),
  ).toBeVisible();
});

test("quote demo validates, focuses errors, and confirms without requests", async ({
  page,
}) => {
  const assertBoundary = await expectNoExternalOrMutationRequests(page);
  await page.goto("/contact");

  const form = page.getByRole("form", { name: "Demo quote request" });
  await form
    .getByRole("button", { name: "Create demo quote confirmation" })
    .click();

  const alert = page.getByRole("alert").filter({
    hasText: "Check the highlighted fields.",
  });
  await expect(alert).toBeFocused();
  await expect(alert).toContainText("Check the highlighted fields.");

  await form.getByLabel("Full name").fill("Sample Visitor");
  await form.getByLabel("Email").fill("sample@example.test");
  await form.getByLabel("Coverage interest").selectOption("personal");
  await form
    .getByRole("button", { name: "Create demo quote confirmation" })
    .click();

  await expect(
    page.getByRole("heading", { name: "Demo confirmation created" }),
  ).toBeFocused();
  await expect(
    page.getByText("No information was sent or stored."),
  ).toBeVisible();
  await expect(
    page.getByText(
      "No quote was requested and no coverage was bound, changed, canceled, or renewed.",
    ),
  ).toBeVisible();
  assertBoundary();
});

for (const [path, heading] of publicRoutes) {
  test(`public route ${path} renders its page heading`, async ({ page }) => {
    const response = await page.goto(path);

    expect(response?.status()).toBe(200);
    await expect(
      page.getByRole("heading", { level: 1, name: heading }),
    ).toBeVisible();
  });
}

for (const [source, destination] of legacyRoutes) {
  test(`legacy URL ${source} permanently redirects to ${destination}`, async ({
    page,
  }) => {
    const response = await page.goto(source);
    const redirectStatuses: number[] = [];
    let redirectedFrom = response?.request().redirectedFrom();

    while (redirectedFrom) {
      const redirectResponse = await redirectedFrom.response();
      if (redirectResponse) redirectStatuses.push(redirectResponse.status());
      redirectedFrom = redirectedFrom.redirectedFrom();
    }

    await expect(page).toHaveURL(new RegExp(`${destination}$`));
    expect(redirectStatuses).toContain(308);
  });
}
