import type { Metadata } from "next";
import { site } from "@/config/site";

export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const url = `${site.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: path || "/" },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      type: "website",
      images: [{ url: site.logoStacked, width: 2368, height: 1712, alt: site.name }],
    },
    twitter: { card: "summary", title, description, images: [site.logoStacked] },
  };
}
