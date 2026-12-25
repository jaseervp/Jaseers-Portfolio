import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "");
  // Uses a documented placeholder until NEXT_PUBLIC_SITE_URL is set for production.
  const baseUrl =
    configuredUrl && /^https?:\/\//i.test(configuredUrl)
      ? configuredUrl
      : "https://your-portfolio-domain.example";

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
