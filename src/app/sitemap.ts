import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: `${site.url}/calculator`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: site.url, lastModified, changeFrequency: "monthly", priority: 1 },
    {
      url: `${site.url}/demo`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
  url: `${site.url}/ai-receptionist-hvac`,
  lastModified,
  changeFrequency: "monthly",
  priority: 0.8,
},
    {
      url: `${site.url}/privacy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${site.url}/terms`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
