import type { MetadataRoute } from "next";

import { absoluteUrl, publicSitemapPaths } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicSitemapPaths.map((path) => ({ url: absoluteUrl(path) }));
}
