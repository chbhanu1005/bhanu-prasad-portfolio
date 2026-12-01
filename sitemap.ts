
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://bhanu-prasad-portfolio.pages.dev",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
