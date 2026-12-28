import type { MetadataRoute } from "next";

import { prisma } from "@/lib/db/prisma";
import { SITE_URL } from "@/lib/site-url";

// Rebuilt at most once an hour, so newly approved resorts appear without a deploy.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const resorts = await prisma.resort.findMany({
    where: { status: "APPROVED" },
    select: { slug: true },
    orderBy: { slug: "asc" },
  });

  // No lastModified: every page view updates the resort's updatedAt.
  return [
    { url: SITE_URL, priority: 1 },
    { url: `${SITE_URL}/search`, priority: 0.9 },
    { url: `${SITE_URL}/map`, priority: 0.7 },
    { url: `${SITE_URL}/ai-planner`, priority: 0.7 },
    ...resorts.map((resort) => ({
      url: `${SITE_URL}/resorts/${encodeURIComponent(resort.slug)}`,
      priority: 0.8,
    })),
  ];
}
