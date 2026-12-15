import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://studio.mvsingh.in",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
