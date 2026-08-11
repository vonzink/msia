import { describe, expect, it } from "vitest";

import { publicValue } from "@/content/types";

describe("publicValue", () => {
  it("returns approved content", () => {
    expect(
      publicValue({ value: "Bismarck", status: "approved", source: "user" }),
    ).toBe("Bismarck");
  });

  it("withholds observed and draft content from production", () => {
    expect(
      publicValue({
        value: "Sample carrier",
        status: "observed",
        source: "current-site",
      }),
    ).toBeNull();
    expect(
      publicValue({
        value: "Award claim",
        status: "draft",
        source: "design-contract",
      }),
    ).toBeNull();
  });
});
