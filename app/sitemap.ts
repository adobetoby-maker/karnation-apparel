import { MetadataRoute } from "next";
import { siteInfo } from "@/lib/siteInfo";
import { articles } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteInfo.url;
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: base, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${base}/fitting`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/bridal`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/plus-size`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/shop`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${base}/mens`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.75 },
  ];

  const blogRoutes: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${base}/blog/${article.slug}`,
    lastModified: new Date(article.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...blogRoutes];
}
