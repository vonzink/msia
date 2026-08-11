import type { NextConfig } from "next";

export const legacyRedirects = [
  {
    source: "/what-we-insure/",
    destination: "/personal-insurance",
    permanent: true,
  },
  { source: "/contact/", destination: "/contact", permanent: true },
  { source: "/about/", destination: "/about", permanent: true },
  {
    source: "/get-started-with-mountain-state-insurance-agency/",
    destination: "/referrals",
    permanent: true,
  },
] as const;

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1"],
  devIndicators: false,
  skipTrailingSlashRedirect: true,
  turbopack: {
    root: import.meta.dirname,
  },
  async redirects() {
    return [...legacyRedirects];
  },
};

export default nextConfig;
