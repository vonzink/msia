import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { legacyRedirects } from "../../next.config";
import sitemap from "@/app/sitemap";
import { createPageMetadata } from "@/lib/metadata";

describe("createPageMetadata", () => {
  it("publishes the approved local social-preview image", () => {
    const metadata = createPageMetadata({
      title: "Independent Insurance Guidance",
      description:
        "Start a clear conversation with Mountain State Insurance Agency.",
      path: "/",
    });

    expect(metadata.openGraph?.images).toEqual([
      {
        url: "https://msins.us/msia-social-preview.png",
        width: 1200,
        height: 630,
        alt: "Mountain State Insurance Agency coverage files",
      },
    ]);
    expect(metadata.twitter?.images).toEqual([
      {
        url: "https://msins.us/msia-social-preview.png",
        width: 1200,
        height: 630,
        alt: "Mountain State Insurance Agency coverage files",
      },
    ]);

    const png = readFileSync(
      join(process.cwd(), "public/msia-social-preview.png"),
    );
    expect(png.subarray(1, 4).toString()).toBe("PNG");
    expect(png.readUInt32BE(16)).toBe(1200);
    expect(png.readUInt32BE(20)).toBe(630);
  });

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
