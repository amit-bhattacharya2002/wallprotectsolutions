import type { Metadata } from "next";
import { SITE_URL, site } from "@/app/data/site";

export const absoluteUrl = (path: string) => new URL(path, SITE_URL).href;

const DEFAULT_OG_IMAGE = "/actualphotos/8.jpg";

/**
 * Adds a self-referencing canonical and a matching Open Graph URL, both built
 * from SITE_URL. Page-level openGraph fields are merged over the site defaults
 * (Next.js replaces, rather than merges, a parent's openGraph object).
 */
export function pageMetadata(path: string, meta: Metadata = {}): Metadata {
  const url = absoluteUrl(path);
  const title = typeof meta.title === "string" ? meta.title : undefined;
  const description = meta.description ?? undefined;
  return {
    ...meta,
    alternates: { ...meta.alternates, canonical: url },
    openGraph: {
      siteName: `${site.legalName} | ${site.brand}`,
      locale: "en_CA",
      type: "website",
      images: [DEFAULT_OG_IMAGE],
      ...(title ? { title } : {}),
      ...(description ? { description } : {}),
      ...meta.openGraph,
      url,
    },
  };
}

/** @deprecated use pageMetadata */
export const pageUrls = (path: string) => pageMetadata(path);
