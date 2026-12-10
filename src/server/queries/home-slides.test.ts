import { beforeEach, describe, expect, it, vi } from "vitest";

const homeSlideFindMany = vi.hoisted(() => vi.fn());

vi.mock("server-only", () => ({}));
vi.mock("next/cache", () => ({
  unstable_cache: <T extends (...args: never[]) => unknown>(fn: T) => fn,
}));
vi.mock("@/lib/db/client", () => ({
  prisma: {
    homeSlide: {
      findMany: homeSlideFindMany,
    },
  },
}));

import { getActiveHomeSlides } from "@/server/queries/home-slides";

describe("getActiveHomeSlides public query", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("queries only active slides ordered by sortOrder ascending", async () => {
    const mockSlides = [
      { id: "s-1", alt: "First slide", title: null, caption: null, linkUrl: null, sortOrder: 0, media: { url: "https://example.com/1.jpg", alt: "First slide", width: 1200, height: 800, format: "jpg" } },
      { id: "s-2", alt: "Second slide", title: null, caption: null, linkUrl: null, sortOrder: 1, media: { url: "https://example.com/2.jpg", alt: "Second slide", width: 1200, height: 800, format: "jpg" } },
    ];
    homeSlideFindMany.mockResolvedValue(mockSlides);

    const slides = await getActiveHomeSlides();
    expect(slides).toEqual(mockSlides);
    expect(homeSlideFindMany).toHaveBeenCalledWith({
      where: { isActive: true },
      orderBy: { sortOrder: "asc" },
      select: {
        id: true,
        alt: true,
        title: true,
        caption: true,
        linkUrl: true,
        sortOrder: true,
        media: {
          select: {
            url: true,
            alt: true,
            width: true,
            height: true,
            format: true,
          },
        },
      },
    });
  });
});
