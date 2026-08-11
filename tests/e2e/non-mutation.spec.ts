import { expect, test, type Locator, type Page } from "@playwright/test";

type BoundaryEvidence = Readonly<{
  requests: string[];
  violations: string[];
}>;

async function guardBrowserBoundary(page: Page): Promise<BoundaryEvidence> {
  const requests: string[] = [];
  const violations: string[] = [];

  await page.route("**/*", async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    const record = `${request.method()} ${request.resourceType()} ${request.url()}`;
    requests.push(record);

    const isLocal = ["127.0.0.1", "localhost", "::1"].includes(url.hostname);
    const isMutation = ["POST", "PUT", "PATCH", "DELETE"].includes(
      request.method(),
    );

    if (!isLocal || isMutation) {
      violations.push(record);
      await route.abort("blockedbyclient");
      return;
    }

    await route.continue();
  });

  return { requests, violations };
}

async function selectAndSubmit(
  form: Locator,
  fields: readonly (
    readonly ["select", string, string] | readonly ["fill", string, string]
  )[],
) {
  for (const [kind, label, value] of fields) {
    const control = form.getByLabel(new RegExp(`^${label}`));
    if (kind === "select") await control.selectOption(value);
    else await control.fill(value);
  }
  await form.getByRole("button", { name: /create|preview/i }).click();
  await expect(form.page().locator(":focus")).toHaveText(
    "Demo confirmation created",
  );
}

test("all interactive demos remain local GET-only browser experiences", async ({
  page,
}) => {
  const evidence = await guardBrowserBoundary(page);

  await page.goto("/contact");
  await selectAndSubmit(
    page.getByRole("form", { name: "Demo quote request" }),
    [
      ["fill", "Full name", "Sample Visitor"],
      ["fill", "Email", "sample@example.test"],
      ["select", "Coverage interest", "personal"],
    ],
  );

  await page.goto("/demo/documents");
  await page
    .getByRole("button", { name: "Preview Sample Home Declarations" })
    .click();
  await expect(
    page.getByText("No document was requested, created, or downloaded."),
  ).toBeFocused();

  await page.goto("/demo/claims");
  await selectAndSubmit(page.getByRole("form", { name: "Demo claim report" }), [
    ["select", "Sample policy", "DEMO-HOME-1042"],
    ["select", "Incident category", "weather"],
    ["fill", "Incident date", "2026-08-01"],
  ]);

  await page.goto("/demo/payments");
  await selectAndSubmit(
    page.getByRole("form", { name: "Demo payment routing" }),
    [["select", "Sample payment destination", "DEMO-ROUTE-PAYMENTS"]],
  );

  await page.goto("/demo/service-requests");
  await selectAndSubmit(
    page.getByRole("form", { name: "Demo policy change" }),
    [
      ["select", "Change category", "vehicle"],
      ["fill", "General summary", "Preview adding a sample vehicle only"],
    ],
  );
  await selectAndSubmit(
    page.getByRole("form", { name: "Demo certificate request" }),
    [
      ["select", "Sample policy", "DEMO-BIZ-3114"],
      ["select", "Certificate purpose", "vendor"],
    ],
  );

  await page.goto("/demo/messages");
  await selectAndSubmit(
    page.getByRole("form", { name: "Demo secure message" }),
    [
      ["select", "Message topic", "renewal"],
      ["fill", "General message", "Explain the fictional renewal timeline"],
    ],
  );

  await page.goto("/demo/appointments");
  await selectAndSubmit(page.getByRole("form", { name: "Demo appointment" }), [
    ["select", "Sample appointment time", "Tuesday, September 15 at 10:00 AM"],
  ]);

  expect(evidence.requests.length).toBeGreaterThan(0);
  expect(evidence.violations, "external or mutating requests").toEqual([]);
});
