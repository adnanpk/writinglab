import type { MetadataRoute } from "next";
import { SITE, INDEXABLE } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  if (!INDEXABLE) return []; // no URLs offered to search engines while the site is being built
  const now = new Date();
  return ["", "/terms", "/privacy", "/refund"].map((p) => ({ url: `${SITE.url}${p}`, lastModified: now, changeFrequency: p ? "yearly" : "weekly", priority: p ? 0.3 : 1 }));
}
