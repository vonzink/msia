import { expect, test } from "@playwright/test";

const screenshotRoutes = [
  ["home", "/", "Coverage starts with a clear conversation."],
  ["service-center", "/service", "Client Service Center"],
  ["demo-dashboard", "/demo", "Overview"],
] as const;

for (const [label, path, heading] of screenshotRoutes) {
  test(`${label} has no horizontal overflow and captures a full-page review image`, async ({
    page,
  }, testInfo) => {
    await page.goto(path);
    await expect(
      page.getByRole("heading", { level: 1, name: heading }),
    ).toBeVisible();
    await page.evaluate(() => document.fonts.ready);

    const dimensions = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.innerWidth);

    await page.screenshot({
      path: `output/playwright/phase3/${testInfo.project.name}/${label}.png`,
      fullPage: true,
      animations: "disabled",
    });
  });
}

test("portal policy records stack vertically on mobile", async ({
  page,
  viewport,
}) => {
  await page.goto("/demo/policies");
  const cards = page.getByRole("article");
  await expect(cards).toHaveCount(3);

  if (viewport?.width === 360) {
    const first = await cards.nth(0).boundingBox();
    const second = await cards.nth(1).boundingBox();
    expect(first).not.toBeNull();
    expect(second).not.toBeNull();
    expect(Math.abs((first?.x ?? 0) - (second?.x ?? 0))).toBeLessThanOrEqual(1);
    expect(second?.y ?? 0).toBeGreaterThan(
      (first?.y ?? 0) + (first?.height ?? 0),
    );
  }

  const dimensions = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }));
  expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.innerWidth);
});
