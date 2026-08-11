import { expect, test, type Locator, type Page } from "@playwright/test";

const demoRoutes = [
  ["/demo", "Overview"],
  ["/demo/policies", "Policies"],
  ["/demo/documents", "Documents"],
  ["/demo/claims", "Claims"],
  ["/demo/payments", "Payments"],
  ["/demo/service-requests", "Service requests"],
  ["/demo/messages", "Messages"],
  ["/demo/appointments", "Appointments"],
  ["/demo/renewals", "Renewals"],
  ["/demo/profile", "Profile"],
] as const;

async function installBoundaryGuard(page: Page): Promise<string[]> {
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

  return forbidden;
}

async function submitForm(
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
}

const boundaryViolations = new WeakMap<Page, string[]>();

test.beforeEach(async ({ page }) => {
  boundaryViolations.set(page, await installBoundaryGuard(page));
});

test.afterEach(async ({ page }) => {
  expect(
    boundaryViolations.get(page),
    "external or mutating browser requests",
  ).toEqual([]);
});

for (const [path, heading] of demoRoutes) {
  test(`demo route ${path} preserves its demo identity`, async ({ page }) => {
    const response = await page.goto(path);

    expect(response?.status()).toBe(200);
    await expect(
      page.getByText(
        "Demo Experience · Fictional records · No real insurance actions",
      ),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { level: 1, name: heading }),
    ).toBeVisible();
  });
}

test("document preview confirms that no document action occurred", async ({
  page,
}) => {
  await page.goto("/demo/documents");
  await page
    .getByRole("button", { name: "Preview Sample Home Declarations" })
    .click();

  await expect(
    page.getByText("No document was requested, created, or downloaded."),
  ).toBeFocused();
});

const workflows = [
  {
    name: "claim",
    path: "/demo/claims",
    form: "Demo claim report",
    fields: [
      ["select", "Sample policy", "DEMO-HOME-1042"],
      ["select", "Incident category", "weather"],
      ["fill", "Incident date", "2026-08-01"],
    ],
    confirmation: "No claim was filed.",
  },
  {
    name: "payment",
    path: "/demo/payments",
    form: "Demo payment routing",
    fields: [["select", "Sample payment destination", "DEMO-ROUTE-PAYMENTS"]],
    confirmation: "No payment was made and no payment details were collected.",
  },
  {
    name: "policy change",
    path: "/demo/service-requests",
    form: "Demo policy change",
    fields: [
      ["select", "Change category", "vehicle"],
      ["fill", "General summary", "Preview adding a sample vehicle only"],
    ],
    confirmation: "No coverage was changed, bound, canceled, or renewed.",
  },
  {
    name: "certificate",
    path: "/demo/service-requests",
    form: "Demo certificate request",
    fields: [
      ["select", "Sample policy", "DEMO-BIZ-3114"],
      ["select", "Certificate purpose", "vendor"],
    ],
    confirmation: "No document was requested, created, or downloaded.",
  },
  {
    name: "message",
    path: "/demo/messages",
    form: "Demo secure message",
    fields: [
      ["select", "Message topic", "renewal"],
      ["fill", "General message", "Explain the fictional renewal timeline"],
    ],
    confirmation: "No message was sent or stored.",
  },
  {
    name: "appointment",
    path: "/demo/appointments",
    form: "Demo appointment",
    fields: [
      [
        "select",
        "Sample appointment time",
        "Tuesday, September 15 at 10:00 AM",
      ],
    ],
    confirmation: "No appointment was scheduled.",
  },
] as const;

for (const workflow of workflows) {
  test(`${workflow.name} workflow ends in the exact non-action confirmation`, async ({
    page,
  }) => {
    await page.goto(workflow.path);
    const form = page.getByRole("form", { name: workflow.form });

    await submitForm(form, workflow.fields);

    await expect(
      page.getByRole("heading", { name: "Demo confirmation created" }),
    ).toBeFocused();
    await expect(page.getByText(workflow.confirmation)).toBeVisible();
  });
}
