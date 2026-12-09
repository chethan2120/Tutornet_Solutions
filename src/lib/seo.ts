import type { Metadata } from "next";
import { site } from "@/config/site";

/** Absolute page URL with the trailing slash the static export serves, so no listed URL redirects. */
export const pageUrl = (path: string) => `${site.url}${path}/`;

/** Stable schema.org ids, so every page's structured data points at the same organisation and website entities. */
export const orgId = `${site.url}/#organization`;
export const websiteId = `${site.url}/#website`;

/**
 * Per-page metadata. `title` gets " | Tutornet Solutions" from the root template; pass `absoluteTitle`
 * to use it as written (the home page leads with the brand name).
 */
export function pageMeta({ title, description, path, absoluteTitle }: { title: string; description: string; path: string; absoluteTitle?: boolean }): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path || "/" },
    openGraph: {
      title: fullTitle,
      description,
      url: pageUrl(path),
      siteName: site.name,
      type: "website",
      locale: "en_IN",
      images: [{ url: site.logoStacked, width: 2368, height: 1712, alt: site.name }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [site.logoStacked] },
  };
}
