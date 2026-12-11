import "server-only";

import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/db/client";
import { retryRead } from "@/lib/db/errors";
import { SEO_PATHS } from "@/lib/validation/seo";
import { isLocalLandingSlug } from "@/config/seo-landings";

export type PublicSitemapEntry = { path: string; lastModified?: Date };

async function readPublicSitemapEntries(): Promise<PublicSitemapEntry[]> {
  const [pageSeo, services, projects] = await Promise.all([
    prisma.pageSeo.findMany({ where: { path: { in: [...SEO_PATHS] } }, select: { path: true, noIndex: true, updatedAt: true } }),
    prisma.service.findMany({ where: { status: "PUBLISHED" }, select: { slug: true, updatedAt: true } }),
    prisma.project.findMany({ where: { publishStatus: "PUBLISHED" }, select: { slug: true, updatedAt: true } }),
  ]);

  const seoByPath = new Map(pageSeo.map((item) => [item.path, item]));
  const staticEntries = SEO_PATHS.flatMap((path) => {
    const seo = seoByPath.get(path);
    return seo?.noIndex ? [] : [{ path, ...(seo ? { lastModified: seo.updatedAt } : {}) }];
  });

  return [
    ...staticEntries,
    ...services.filter((service) => !isLocalLandingSlug(service.slug)).map((service) => ({ path: `/services/${service.slug}`, lastModified: service.updatedAt })),
    ...projects.map((project) => ({ path: `/projects/${project.slug}`, lastModified: project.updatedAt })),
  ];
}

export const getPublicSitemapEntries = unstable_cache(() => retryRead(readPublicSitemapEntries), ["public-sitemap"], { tags: ["seo", "services", "projects"], revalidate: 3600 });
