import type { Metadata } from "next";

import { publicValue, type ApprovedContent } from "@/content/types";

export const siteOrigin = "https://msins.us";

export const publicSitemapPaths = [
  "/",
  "/about",
  "/accessibility",
  "/business-insurance",
  "/client-login",
  "/contact",
  "/insurance-companies",
  "/personal-insurance",
  "/personal-insurance/auto-recreation",
  "/personal-insurance/home",
  "/privacy",
  "/referrals",
  "/resources",
  "/service",
  "/service/claims",
  "/service/payments",
  "/service/policy-changes",
  "/terms",
] as const;

type PageMetadataInput = Readonly<{
  title: string;
  description: string | ApprovedContent<string>;
  path: string;
}>;

function approvedDescription(
  description: PageMetadataInput["description"],
): string | null {
  return typeof description === "string"
    ? description
    : publicValue(description);
}

export function absoluteUrl(path: string): string {
  return new URL(path, siteOrigin).toString();
}

export function createPageMetadata({
  title,
  description,
  path,
}: PageMetadataInput): Metadata {
  const safeDescription = approvedDescription(description);
  const canonical = absoluteUrl(path);

  return {
    title,
    ...(safeDescription ? { description: safeDescription } : {}),
    alternates: { canonical },
    openGraph: {
      type: "website",
      title,
      ...(safeDescription ? { description: safeDescription } : {}),
      url: canonical,
      siteName: "Mountain State Insurance Agency",
    },
    twitter: {
      card: "summary",
      title,
      ...(safeDescription ? { description: safeDescription } : {}),
    },
  };
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  "@id": `${siteOrigin}/#organization`,
  name: "Mountain State Insurance Agency",
  url: siteOrigin,
  description:
    "Independent insurance guidance, real people who answer questions, and a clear place to start.",
} as const;
