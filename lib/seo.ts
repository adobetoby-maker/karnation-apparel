import { Metadata } from "next";
import { siteInfo } from "./siteInfo";

export function buildMetadata(
  title: string,
  description: string,
  path: string
): Metadata {
  if (process.env.NODE_ENV === "development") {
    if (description.length < 120 || description.length > 160) {
      throw new Error(
        `SEO description for "${title}" must be 120–160 chars. Got ${description.length}: "${description}"`
      );
    }
  }

  const url = `${siteInfo.url}${path}`;

  return {
    title: `${title} | Karnation Intimate Apparel`,
    description,
    metadataBase: new URL(siteInfo.url),
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | Karnation Intimate Apparel`,
      description,
      url,
      siteName: siteInfo.name,
      locale: "en_US",
      type: "website",
      images: [
        {
          url: `${siteInfo.url}/og-image.jpg`,
          width: 1200,
          height: 630,
          alt: "Karnation Intimate Apparel — Twin Falls, ID",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Karnation Intimate Apparel`,
      description,
      images: [`${siteInfo.url}/og-image.jpg`],
    },
  };
}
