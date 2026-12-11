import type { Metadata } from "next";
import Link from "next/link";

import { BreadcrumbJsonLd, ImageGalleryJsonLd } from "@/components/seo/json-ld";
import { GalleryLightbox, type GalleryCategoryCollection } from "@/components/site/gallery-lightbox";
import { Container } from "@/components/ui";
import { GalleryFilterRail, type GalleryFilterGroup, type GalleryFilterOption } from "@/components/site/gallery-filter-rail";
import { buildMetadata } from "@/lib/seo/metadata";
import { getGalleryLandingData } from "@/server/queries/gallery";
import { getPublicSeo } from "@/server/queries/seo";

export const revalidate = 3600;

type GalleryParams = { category?: string; year?: string; mediaType?: string };
type GalleryPageProps = { searchParams: Promise<GalleryParams> };

async function readParams(searchParams: Promise<GalleryParams>): Promise<{ categorySlug?: string; year?: number; mediaType?: "IMAGE" | "VIDEO" }> {
  const params = await searchParams;
  const numericYear = params.year ? Number(params.year) : undefined;
  const mediaType = params.mediaType === "IMAGE" || params.mediaType === "VIDEO" ? params.mediaType : undefined;
  return {
    ...(params.category?.trim() ? { categorySlug: params.category.trim() } : {}),
    ...(numericYear && Number.isInteger(numericYear) ? { year: numericYear } : {}),
    ...(mediaType ? { mediaType } : {}),
  };
}

export async function generateMetadata({ searchParams }: GalleryPageProps): Promise<Metadata> {
  const filter = await readParams(searchParams);
  const pageSeo = await getPublicSeo("/gallery").catch(() => null);
  const filtered = Boolean(filter.categorySlug || filter.year || filter.mediaType);
  return buildMetadata({ path: "/gallery", fallbackTitle: filtered ? "Filtered project gallery" : "Project gallery", fallbackDescription: "Explore selected construction, repair, rehabilitation and turnkey project work by Vakratund Construction.", pageSeo, noIndex: filtered, noIndexFollow: filtered });
}

export default async function GalleryRoute({ searchParams }: GalleryPageProps) {
  const filter = await readParams(searchParams);
  const landing = await getGalleryLandingData(filter).catch(() => ({ categories: [], years: [], items: [], counts: { categories: {}, years: {} } }));
  const selectedCategory = landing.categories.find((category) => category.slug === filter.categorySlug);
  const breadcrumbs = [{ name: "Home", item: "/" }, { name: "Gallery", item: "/gallery" }] as const;
  const query = (category?: string, year?: number, mediaType?: "IMAGE" | "VIDEO") => {
    const params = new URLSearchParams();
    if (category) params.set("category", category);
    if (year) params.set("year", String(year));
    if (mediaType) params.set("mediaType", mediaType);
    const value = params.toString();
    return value ? `/gallery?${value}` : "/gallery";
  };
  const hasFilter = Boolean(filter.categorySlug || filter.year || filter.mediaType);
  const quickFilters: GalleryFilterOption[] = [
    { label: "All", href: query(undefined, filter.year, filter.mediaType), selected: !filter.categorySlug },
    ...landing.categories.map((category) => ({ label: category.name, href: query(category.slug, filter.year, filter.mediaType), selected: filter.categorySlug === category.slug, count: category.count })),
  ];
  const filterGroups: GalleryFilterGroup[] = [
    { label: "Category", options: [{ label: "All categories", href: query(undefined, filter.year, filter.mediaType), selected: !filter.categorySlug }, ...landing.categories.map((category) => ({ label: category.name, href: query(category.slug, filter.year, filter.mediaType), selected: filter.categorySlug === category.slug, count: category.count }))] },
    { label: "Year", options: [{ label: "All years", href: query(filter.categorySlug, undefined, filter.mediaType), selected: !filter.year }, ...landing.years.map((year) => ({ label: String(year.year), href: query(filter.categorySlug, year.year, filter.mediaType), selected: filter.year === year.year, count: year.count }))] },
    { label: "Media type", options: [{ label: "All media", href: query(filter.categorySlug, filter.year), selected: !filter.mediaType }, { label: "Images", href: query(filter.categorySlug, filter.year, "IMAGE"), selected: filter.mediaType === "IMAGE" }, { label: "Videos", href: query(filter.categorySlug, filter.year, "VIDEO"), selected: filter.mediaType === "VIDEO" }] },
  ];
  const categoryQuery = new URLSearchParams();
  if (filter.year) categoryQuery.set("year", String(filter.year));
  if (filter.mediaType) categoryQuery.set("mediaType", filter.mediaType);
  categoryQuery.set("category", "");
  const categoryBaseHref = `/gallery?${categoryQuery.toString()}`;
  const categoryCollections: GalleryCategoryCollection[] = landing.categories.flatMap((category) => {
    const items = landing.items.filter((item) => item.categoryId === category.id);
    const cover = items.some((item) => item.id === category.cover.id) ? category.cover : items[0];
    return cover ? [{ category, items, cover }] : [];
  });

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} />
      {!hasFilter ? <ImageGalleryJsonLd gallery={{ name: "Vakratund Construction project gallery", description: "Selected construction, repair and rehabilitation work by Vakratund Construction.", url: "/gallery", images: landing.items.slice(0, 20).map((item) => item.url) }} /> : null}
      <section className="section-tint">
        <Container className="pb-12 pt-5 sm:py-8 md:pb-24">
          {filter.categorySlug ? <div className="mb-4"><Link href={query(undefined, filter.year, filter.mediaType)} className="inline-flex min-h-11 items-center rounded-pill border border-line bg-surface px-4 text-sm font-semibold text-ink-muted hover:bg-tint">Back to all categories</Link><p className="eyebrow mt-4">Gallery collection</p><h1 id="gallery-items-heading" className="mt-1 font-heading text-[clamp(1.75rem,5vw,2.5rem)] font-semibold leading-tight">{selectedCategory?.name ?? "Gallery collection"}</h1><p className="mt-2 text-sm leading-6 text-ink-muted">{landing.items.length} published {landing.items.length === 1 ? "image" : "images"}</p></div> : <div className="mb-4"><p className="eyebrow">Portfolio</p><h1 id="gallery-items-heading" className="mt-1 font-heading text-[clamp(1.75rem,5vw,2.5rem)] font-semibold leading-tight">Gallery collections</h1></div>}
          <GalleryFilterRail quickFilters={quickFilters} groups={filterGroups} />
          {categoryCollections.length > 0 ? (
            <section className="mt-4" aria-labelledby="gallery-items-heading">
              {filter.categorySlug ? <>
                <div className="mt-5 sm:mt-8"><GalleryLightbox items={landing.items} /></div>
              </> : <>
                <GalleryLightbox items={landing.items} categories={categoryCollections} categoryBaseHref={categoryBaseHref} />
              </>}
            </section>
          ) : (
            <div className="mt-8 rounded-card border border-dashed p-10 text-center"><p className="font-semibold">{hasFilter ? "No results for these filters" : "No gallery images yet"}</p><p className="mt-2 text-sm text-ink-muted">{hasFilter ? "Try another category or year." : "We are preparing selected project work. Contact us to discuss your requirement."}</p><div className="mt-5 flex justify-center gap-3"><Link href="/contact" className="inline-flex min-h-11 items-center rounded-control bg-brand px-4 font-semibold text-brand-ink">Contact us</Link>{hasFilter ? <Link href="/gallery" className="inline-flex min-h-11 items-center rounded-control border px-4 font-semibold">Clear filters</Link> : null}</div></div>
          )}
        </Container>
      </section>
    </>
  );
}
