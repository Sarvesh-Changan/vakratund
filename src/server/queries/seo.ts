import "server-only";

import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/db/client";
import { logPublicCacheFailure, logPublicQueryFailure } from "@/server/queries/data-source-errors";
import { retryRead } from "@/lib/db/errors";

export type PublicPageSeo = {
  path: string;
  title: string | null;
  description: string | null;
  ogImageId: string | null;
  ogImage: { url: string; alt: string } | null;
  canonical: string | null;
  noIndex: boolean;
};

async function readPublicSeo(path: string): Promise<PublicPageSeo | null> {
  try {
    const row = await prisma.pageSeo.findUnique({ where: { path }, select: { path: true, title: true, description: true, ogImageId: true, canonical: true, noIndex: true } });
    if (!row) return null;
    const ogImage = row.ogImageId ? await prisma.mediaAsset.findUnique({ where: { id: row.ogImageId }, select: { url: true, alt: true } }) : null;
    return { ...row, ogImage };
  } catch (error) {
    logPublicQueryFailure("readPublicSeo", { path }, error);
    throw error;
  }
}

const getCachedPublicSeo = (path: string) => unstable_cache(() => retryRead(() => readPublicSeo(path)), ["page-seo", path], { tags: ["seo"], revalidate: 3600 })();

export function getPublicSeo(path: string): Promise<PublicPageSeo | null> {
  return getCachedPublicSeo(path).catch((error: unknown) => {
    logPublicCacheFailure("getPublicSeo", { cacheKey: "page-seo", path }, error);
    throw error;
  });
}
