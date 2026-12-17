import type { MetadataRoute } from "next";
import { SITE, INDEXABLE } from "@/lib/site";
export default function robots(): MetadataRoute.Robots {
  // Hidden mode: crawling stays allowed so search engines can SEE the noindex and drop any pages already indexed.
  return INDEXABLE
    ? { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${SITE.url}/sitemap.xml` }
    : { rules: { userAgent: "*", allow: "/", disallow: "/api/" } };
}
