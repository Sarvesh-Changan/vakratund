import "server-only";

import { unstable_cache } from "next/cache";
import { z } from "zod";
import type { Prisma } from "@/generated/prisma/client";
import { resolveSiteSettings, type ResolvedSiteSettings } from "@/config/site";
import { prisma } from "@/lib/db/client";
import { pageSectionSchemas } from "@/lib/validation/pages";
import { getPublishedFaqs } from "@/server/queries/faqs";
import { getFeaturedGallery } from "@/server/queries/gallery";
import { getPublishedProjectCount } from "@/server/queries/projects";
import { getPublicSettings } from "@/server/queries/settings";
import { getPublishedServices, type PublishedService } from "@/server/queries/services";
import { getVisibleTeamMembers } from "@/server/queries/team";
import { getPublishedTestimonials } from "@/server/queries/testimonials";
import { logPublicCacheFailure, logPublicQueryFailure } from "@/server/queries/data-source-errors";
import { retryRead } from "@/lib/db/errors";

type HomeCapability = {
  title: string;
  description: string;
  logoMediaId?: string | null;
  logoAlt?: string;
  logo?: { url: string; alt: string; width: number | null; height: number | null } | null;
};

export type HomeHero = z.infer<typeof pageSectionSchemas.home.hero>;
export type HomeShowcase = z.infer<typeof pageSectionSchemas.home.showcase>;
export type HomeWhySection = z.infer<typeof pageSectionSchemas.home.why>;
export type HomeProcess = z.infer<typeof pageSectionSchemas.home.process>;
export type HomeSpecialtySection = z.infer<typeof pageSectionSchemas.home.specialty>;
export type HomeFaqSection = z.infer<typeof pageSectionSchemas.home.faq>;
export type HomeEstimatorSection = z.infer<typeof pageSectionSchemas.home.estimator>;
export type HomeCta = z.infer<typeof pageSectionSchemas.home.cta>;

export type HomeHeroImage = { url: string; alt: string; width: number | null; height: number | null };

export type HomePageData = {
  databaseErrorCategory?: string;
  settings: ResolvedSiteSettings;
  hero: HomeHero;
  heroVisible: boolean;
  heroImage: HomeHeroImage | null;
  showcase: HomeShowcase | null;
  showcaseVisible: boolean;
  whySection: HomeWhySection | null;
  whyVisible: boolean;
  process: HomeProcess | null;
  specialtySection: HomeSpecialtySection | null;
  specialtyVisible: boolean;
  faqSection: HomeFaqSection | null;
  faqVisible: boolean;
  estimatorSection: HomeEstimatorSection | null;
  estimatorVisible: boolean;
  cta: HomeCta | null;
  capabilities: HomeCapability[];
  capabilitiesVisible: boolean;
  services: Awaited<ReturnType<typeof getPublishedServices>>;
  publishedProjectCount: number;
  featuredGallery: Awaited<ReturnType<typeof getFeaturedGallery>>;
  structuralService: PublishedService | null;
  testimonials: Awaited<ReturnType<typeof getPublishedTestimonials>>;
  faqs: Awaited<ReturnType<typeof getPublishedFaqs>>;
  team: Awaited<ReturnType<typeof getVisibleTeamMembers>>;
};

type JsonObject = { [key: string]: Prisma.JsonValue };

function asObject(value: Prisma.JsonValue): JsonObject | null {
  return typeof value === "object" && value !== null && !Array.isArray(value) ? value as JsonObject : null;
}

export function normalizeHomeHero(value: Prisma.JsonValue, phone = ""): HomeHero | null {
  const object = asObject(value);
  if (!object) return null;
  const candidate = {
    ...object,
    primaryHref: typeof object.primaryHref === "string" && object.primaryHref.trim() ? object.primaryHref : "/estimate",
    secondaryHref: typeof object.secondaryHref === "string" && object.secondaryHref.trim() ? object.secondaryHref : phone ? `tel:${phone}` : "/contact",
    backgroundImageId: typeof object.backgroundImageId === "string" ? object.backgroundImageId : null,
  };
  const result = pageSectionSchemas.home.hero.safeParse(candidate);
  return result.success ? result.data : null;
}

export function normalizeHomeShowcase(value: Prisma.JsonValue): HomeShowcase | null {
  const result = pageSectionSchemas.home.showcase.safeParse(value);
  return result.success ? result.data : null;
}

function normalizeHomeWhy(value: Prisma.JsonValue): HomeWhySection | null {
  const result = pageSectionSchemas.home.why.safeParse(value);
  return result.success ? result.data : null;
}

function normalizeHomeSpecialty(value: Prisma.JsonValue): HomeSpecialtySection | null {
  const result = pageSectionSchemas.home.specialty.safeParse(value);
  return result.success ? result.data : null;
}

function normalizeHomeFaq(value: Prisma.JsonValue): HomeFaqSection | null {
  const result = pageSectionSchemas.home.faq.safeParse(value);
  return result.success ? result.data : null;
}

function normalizeHomeEstimator(value: Prisma.JsonValue): HomeEstimatorSection | null {
  const result = pageSectionSchemas.home.estimator.safeParse(value);
  return result.success ? result.data : null;
}

export function normalizeHomeProcess(value: Prisma.JsonValue): HomeProcess | null {
  const object = asObject(value);
  if (!object || typeof object.title !== "string" || !Array.isArray(object.steps)) return null;
  const steps = object.steps.flatMap((step) => {
    if (typeof step === "string") return [{ title: step, description: "" }];
    if (typeof step === "object" && step !== null && !Array.isArray(step) && typeof step.title === "string") return [{ title: step.title, description: typeof step.description === "string" ? step.description : "" }];
    return [];
  });
  const result = pageSectionSchemas.home.process.safeParse({ eyebrow: typeof object.eyebrow === "string" ? object.eyebrow : "", title: object.title, steps });
  return result.success ? result.data : null;
}

export function normalizeHomeCta(value: Prisma.JsonValue): HomeCta | null {
  const object = asObject(value);
  if (!object) return null;
  const result = pageSectionSchemas.home.cta.safeParse({ ...object, description: typeof object.description === "string" ? object.description : "", primaryHref: typeof object.primaryHref === "string" ? object.primaryHref : "/estimate", secondaryHref: typeof object.secondaryHref === "string" ? object.secondaryHref : "/contact?type=inspection" });
  return result.success ? result.data : null;
}

function fallbackHero(settings: ResolvedSiteSettings): HomeHero {
  const phone = settings.phones[0] ?? "";
  return { eyebrow: "Project Management Consultant & Turnkey Project Developers", title: "Building trust since 2003", description: "Civil engineering services for project management, repairs and rehabilitation of RCC structures, and construction of new buildings.", trustChips: ["MSME registered", "Insured workforce", "Since 2003"], primaryCta: "Get Free Quote", primaryHref: "/estimate", secondaryCta: "Call Now", secondaryHref: phone ? `tel:${phone}` : "/contact", backgroundImageId: null };
}

function fallbackCapabilities(): HomeCapability[] {
  return [
    { title: "Project Management Consultant", description: "Expert planning, oversight & execution for construction projects" },
    { title: "Repair & Restoration Engineers", description: "Structural repairs, restoration & rehabilitation solutions" },
    { title: "Turnkey Project Developers", description: "End-to-end project development from concept to completion" },
  ];
}

function fallbackHomePageData(): HomePageData {
  const settings = resolveSiteSettings(null);
  return { settings, hero: fallbackHero(settings), heroVisible: true, heroImage: null, showcase: null, showcaseVisible: true, whySection: null, whyVisible: false, process: null, specialtySection: null, specialtyVisible: false, faqSection: null, faqVisible: false, estimatorSection: null, estimatorVisible: false, cta: null, capabilities: fallbackCapabilities(), capabilitiesVisible: true, services: [], featuredGallery: [], publishedProjectCount: 0, structuralService: null, testimonials: [], faqs: [], team: [] };
}

async function readHomePageData(): Promise<HomePageData> {
  try {
    const [settingsRow, sections, services, publishedProjectCount, featuredGallery, testimonials, faqs, team] = await Promise.all([
      getPublicSettings(),
      prisma.pageSection.findMany({ where: { pageKey: "home" }, orderBy: { sortOrder: "asc" }, select: { sectionKey: true, content: true, isVisible: true } }),
      getPublishedServices(),
      getPublishedProjectCount(),
      getFeaturedGallery(),
      getPublishedTestimonials(),
      getPublishedFaqs(),
      getVisibleTeamMembers(),
    ]);
    const settings = resolveSiteSettings(settingsRow);
    const heroSection = sections.find((section) => section.sectionKey === "hero");
    const parsedHero = heroSection ? normalizeHomeHero(heroSection.content, settings.phones[0] ?? "") : null;
    const hero = parsedHero?.title?.trim() ? parsedHero : fallbackHero(settings);
    const showcaseSection = sections.find((section) => section.sectionKey === "showcase");
    const whySection = sections.find((section) => section.sectionKey === "why");
    const processSection = sections.find((section) => section.sectionKey === "process");
    const specialtySection = sections.find((section) => section.sectionKey === "specialty");
    const faqSection = sections.find((section) => section.sectionKey === "faq");
    const estimatorSection = sections.find((section) => section.sectionKey === "estimator");
    const ctaSection = sections.find((section) => section.sectionKey === "cta");
    const capabilitiesSection = sections.find((section) => section.sectionKey === "capabilities");
    const parsedCapabilities = capabilitiesSection
      ? pageSectionSchemas.home.capabilities.safeParse(capabilitiesSection.content)
      : null;
    const capabilities = parsedCapabilities?.success ? parsedCapabilities.data.items : fallbackCapabilities();
    const capabilityMediaIds = capabilities.map((item) => item.logoMediaId).filter((id): id is string => Boolean(id));
    const capabilityAssets = capabilityMediaIds.length > 0
      ? await prisma.mediaAsset.findMany({
          where: { id: { in: capabilityMediaIds }, kind: "IMAGE" },
          select: { id: true, url: true, alt: true, width: true, height: true },
        })
      : [];
    const capabilityAssetMap = new Map(capabilityAssets.map((asset) => [asset.id, asset]));
    const resolvedCapabilities = capabilities.map((item) => {
      const asset = item.logoMediaId ? capabilityAssetMap.get(item.logoMediaId) : null;
      return { ...item, logo: asset ? { ...asset, alt: item.logoAlt || asset.alt } : null };
    });
    const heroImage = hero.backgroundImageId ? await prisma.mediaAsset.findFirst({ where: { id: hero.backgroundImageId, kind: "IMAGE" }, select: { url: true, alt: true, width: true, height: true } }) : null;

    return {
      settings,
      hero,
      heroVisible: heroSection?.isVisible ?? true,
      heroImage,
      showcase: showcaseSection?.isVisible ? normalizeHomeShowcase(showcaseSection.content) : null,
      showcaseVisible: showcaseSection?.isVisible ?? true,
      whySection: whySection?.isVisible ? normalizeHomeWhy(whySection.content) : null,
      whyVisible: whySection?.isVisible ?? false,
      process: processSection?.isVisible ? normalizeHomeProcess(processSection.content) : null,
      specialtySection: specialtySection?.isVisible ? normalizeHomeSpecialty(specialtySection.content) : null,
      specialtyVisible: specialtySection?.isVisible ?? false,
      faqSection: faqSection?.isVisible ? normalizeHomeFaq(faqSection.content) : null,
      faqVisible: faqSection?.isVisible ?? false,
      estimatorSection: estimatorSection?.isVisible ? normalizeHomeEstimator(estimatorSection.content) : null,
      estimatorVisible: estimatorSection?.isVisible ?? false,
      cta: ctaSection?.isVisible ? normalizeHomeCta(ctaSection.content) : null,
      capabilities: resolvedCapabilities,
      capabilitiesVisible: capabilitiesSection?.isVisible ?? true,
      services,
      publishedProjectCount,
      featuredGallery,
      structuralService: services.find((service) => service.slug === "structural-repairs-rehabilitation") ?? null,
      testimonials,
      faqs,
      team,
    };
  } catch (error) {
    logPublicQueryFailure("readHomePageData", { pageKey: "home" }, error);
    if (process.env.NEXT_PHASE === "phase-production-build") return fallbackHomePageData();
    throw error;
  }
}

const getCachedHomePageData = unstable_cache(() => retryRead(readHomePageData), ["home-page-v2"], { tags: ["settings", "pages", "services", "projects", "gallery", "testimonials", "faqs", "team", "homeSlider"], revalidate: 3600 });

export async function getHomePageData(): Promise<HomePageData> {
  if (process.env.NEXT_PHASE === "phase-production-build") return readHomePageData();
  try {
    return await getCachedHomePageData();
  } catch (error) {
    logPublicCacheFailure("getHomePageData", { cacheKey: "home-page" }, error);
    const fallback = fallbackHomePageData();
    if (process.env.NODE_ENV === "development") fallback.databaseErrorCategory = "database_transport";
    return fallback;
  }
}
