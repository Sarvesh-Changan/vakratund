import { describe, expect, it } from "vitest";
import { buildMetadata } from "./metadata";
import { isLocalLandingSlug } from "@/config/seo-landings";

describe("buildMetadata", () => {
  it("merges PageSeo before entity fields and builds canonical/social metadata", () => {
    const metadata = buildMetadata({
      path: "/services/repairs",
      fallbackTitle: "Fallback title",
      fallbackDescription: "Fallback description",
      entitySeo: { seoTitle: "Entity title", seoDesc: "Entity description" },
      pageSeo: { seoTitle: "Page title", seoDesc: "Page description", canonical: "/repairs", noIndex: false, ogImage: { url: "/custom-og.png", alt: "Repair project" } },
      siteName: "M/s. Vakratund Construction",
      siteUrl: "https://example.com",
    });

    expect(metadata.title).toEqual({ absolute: "Page title | Vakratund Construction" });
    expect(metadata.description).toBe("Page description");
    expect(metadata.alternates?.canonical).toBe("https://example.com/repairs");
    expect(metadata.robots).toEqual({ index: true, follow: true });
    expect(metadata.openGraph).toMatchObject({ url: "https://example.com/repairs", siteName: "M/s. Vakratund Construction", title: "Page title | Vakratund Construction" });
    expect(metadata.openGraph && "images" in metadata.openGraph ? metadata.openGraph.images : undefined).toEqual([{ url: "https://example.com/custom-og.png", alt: "Repair project" }]);
    expect(metadata.twitter).toMatchObject({ card: "summary_large_image", title: "Page title | Vakratund Construction" });
  });

  it("uses entity and fallback values and supports noindex", () => {
    const entityMetadata = buildMetadata({ path: "/about", fallbackTitle: "Fallback title", fallbackDescription: "Fallback description", entitySeo: { seoTitle: "Entity title", seoDesc: "Entity description" }, siteUrl: "https://example.com" });
    expect(entityMetadata.title).toEqual({ absolute: "Entity title | Vakratund Construction" });
    expect(entityMetadata.description).toBe("Entity description");

    const fallbackMetadata = buildMetadata({ path: "/", fallbackTitle: "Fallback title", fallbackDescription: "Fallback description", noIndex: true, siteUrl: "https://example.com" });
    expect(fallbackMetadata.title).toEqual({ absolute: "Fallback title | Vakratund Construction" });
    expect(fallbackMetadata.description).toBe("Fallback description");
    expect(fallbackMetadata.robots).toEqual({ index: false, follow: false });
    expect(fallbackMetadata.openGraph && "images" in fallbackMetadata.openGraph ? fallbackMetadata.openGraph.images : undefined).toEqual([{ url: "https://example.com/og-default.svg", alt: "Vakratund Construction" }]);
  });

  it("does not duplicate the brand suffix supplied by an editable SEO title", () => {
    const metadata = buildMetadata({ path: "/services/repairs", fallbackTitle: "Repairs", fallbackDescription: "Description", entitySeo: { seoTitle: "Structural Audit in Thane | Vakratund Construction" }, siteUrl: "https://example.com" });
    expect(metadata.title).toEqual({ absolute: "Structural Audit in Thane | Vakratund Construction" });
  });

  it("identifies reserved local landing service records", () => {
    expect(isLocalLandingSlug("structural-audit-thane")).toBe(true);
    expect(isLocalLandingSlug("terrace-waterproofing-thane")).toBe(true);
    expect(isLocalLandingSlug("society-redevelopment-pmc-thane")).toBe(true);
    expect(isLocalLandingSlug("structural-repairs-rehabilitation")).toBe(false);
  });
});
