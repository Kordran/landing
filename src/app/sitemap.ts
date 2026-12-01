import type { MetadataRoute } from "next";
import { getPublishedNotes } from "@/lib/content";
import { isIndexingEnabled, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const home = {
    url: SITE_URL,
    changeFrequency: "monthly" as const,
    priority: 1,
  };

  if (!isIndexingEnabled) return [home];

  return [
    home,
    {
      url: `${SITE_URL}/privacy`,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms`,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    },
    ...getPublishedNotes().map((note) => ({
      url: `${SITE_URL}/notes/${note.slug}`,
      lastModified: note.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
