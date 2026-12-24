import type { Metadata } from "next";

export const SITE_NAME = "SiliconBrains";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.siliconbrains.in").replace(/\/$/, "");
export const SITE_DESCRIPTION =
  "SiliconBrains is a Nagpur, India software development studio building custom web applications, Android apps, and backend systems for startups and businesses worldwide.";
export const DEFAULT_OG_IMAGE = "/opengraph-image";

/** Shared metadata for indexable public pages. */
export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: path,
      type: "website",
      siteName: SITE_NAME,
      locale: "en_IN",
      images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: SITE_NAME }],
    },
    twitter: { card: "summary_large_image", title: `${title} | ${SITE_NAME}`, description, images: [DEFAULT_OG_IMAGE] },
  };
}
