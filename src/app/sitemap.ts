import type { MetadataRoute } from "next";
import { pageUrl } from "@/lib/seo";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { caseStudies } from "@/content/case-studies";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/services",
    ...services.map((s) => `/services/${s.slug}`),
    "/industries",
    ...industries.map((i) => `/industries/${i.slug}`),
    "/case-studies",
    ...caseStudies.map((c) => `/case-studies/${c.slug}`),
    "/careers",
    "/contact",
    "/privacy-policy",
  ];
  // Build date: the static export is rebuilt whenever content changes, so this marks freshness.
  const lastModified = new Date();
  return paths.map((p) => ({
    url: pageUrl(p),
    lastModified,
    changeFrequency: "monthly",
    priority: p === "" ? 1 : p.split("/").length === 2 ? 0.8 : 0.6,
  }));
}
