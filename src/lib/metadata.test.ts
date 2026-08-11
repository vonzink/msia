import { describe, expect, it } from "vitest";

import { legacyRedirects } from "../../next.config";
import sitemap from "@/app/sitemap";
import { createPageMetadata } from "@/lib/metadata";

describe("createPageMetadata", () => {
  it("gives distinct public pages distinct titles and canonical URLs", () => {
    const personal = createPageMetadata({
      title: "Personal Insurance",
      description:
        "Organize personal insurance questions before speaking with MSIA.",
      path: "/personal-insurance",
    });
    const business = createPageMetadata({
      title: "Business Insurance",
      description:
        "Organize business insurance questions before speaking with MSIA.",
      path: "/business-insurance",
    });

    expect(personal.title).not.toBe(business.title);
    expect(personal.alternates?.canonical).toBe(
      "https://msins.us/personal-insurance",
    );
    expect(business.alternates?.canonical).toBe(
      "https://msins.us/business-insurance",
    );
  });

  it("omits an unapproved description from search metadata", () => {
    const metadata = createPageMetadata({
      title: "Insurance Companies",
      description: {
        value: "Sample carrier details from an observed source.",
        status: "observed",
        source: "current-site",
      },
      path: "/insurance-companies",
    });

    expect(metadata.description).toBeUndefined();
    expect(metadata.openGraph?.description).toBeUndefined();
  });
});

describe("public discovery routes", () => {
  it("excludes every demo route from the sitemap", () => {
    const urls = sitemap().map((entry) => entry.url);

    expect(urls).toContain("https://msins.us/");
    expect(urls).toContain("https://msins.us/privacy");
    expect(urls.some((url) => new URL(url).pathname.startsWith("/demo"))).toBe(
      false,
    );
  });
});

describe("legacyRedirects", () => {
  it("keeps legacy public URLs on their permanent replacements", () => {
    expect(legacyRedirects).toContainEqual({
      source: "/what-we-insure/",
      destination: "/personal-insurance",
      permanent: true,
    });
    expect(legacyRedirects).toContainEqual({
      source: "/contact/",
      destination: "/contact",
      permanent: true,
    });
    expect(legacyRedirects).toContainEqual({
      source: "/about/",
      destination: "/about",
      permanent: true,
    });
    expect(legacyRedirects).toContainEqual({
      source: "/get-started-with-mountain-state-insurance-agency/",
      destination: "/referrals",
      permanent: true,
    });
  });
});
