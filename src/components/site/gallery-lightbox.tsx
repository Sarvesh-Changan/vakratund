"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, FolderOpen, Play, X } from "lucide-react";
import Link from "next/link";
import { CloudImage } from "@/components/cloud-image";
import { CloudVideoPoster } from "@/components/cloud-video-poster";
import { HoverCard, MaskImage, Reveal, RevealGroup } from "@/components/motion";
import { cloudinaryVideoPoster } from "@/lib/cloudinary/url";
import type { PublishedGalleryCategory, PublishedGalleryItem } from "@/server/queries/gallery";

export type GalleryCategoryCollection = { category: PublishedGalleryCategory; year?: number; items: PublishedGalleryItem[]; cover: PublishedGalleryCategory["cover"] };

const galleryBlur = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjYiPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iZyIgeDI9IjEiIHkyPSIxIj48c3RvcCBzdG9wLWNvbG9yPSIjY2RkNmU0Ii8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMWIxYTJiIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjgiIGhlaWdodD0iNiIgZmlsbD0idXJsKCNnKSIvPjwvc3ZnPg==";

export function GalleryLightbox({ items, categories, categoryBaseHref }: { items: PublishedGalleryItem[]; categories?: GalleryCategoryCollection[]; categoryBaseHref?: string }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);
  const touchStartRef = useRef<number | null>(null);
  const active = activeIndex === null ? null : (items[activeIndex] ?? null);

  function closeViewer(): void {
    setActiveIndex(null);
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (active && !dialog.open) {
      restoreFocusRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      dialog.showModal();
      closeRef.current?.focus();
    } else if (!active && dialog.open) {
      dialog.close();
      restoreFocusRef.current?.focus();
    }
  }, [active]);

  function step(direction: -1 | 1): void {
    if (items.length < 2 || activeIndex === null) return;
    setActiveIndex((activeIndex + direction + items.length) % items.length);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDialogElement>): void {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    }
  }

  function touchEnd(x: number): void {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (start === null || Math.abs(x - start) < 48) return;
    step(x < start ? 1 : -1);
  }

  return (
    <>
      <RevealGroup className="gallery-collection-grid grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 md:gap-4">
        {categories ? categories.map((collection, index) => (
          <Reveal key={collection.category.id}>
            <HoverCard className="h-full rounded-card">
              <Link
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl border border-line bg-dark text-left shadow-soft focus-visible:outline-2 focus-visible:outline-brand-deep focus-visible:outline-offset-2 sm:rounded-card"
                href={categoryBaseHref ? `${categoryBaseHref}${encodeURIComponent(collection.category.slug)}` : "#"}
                aria-label={`Browse ${collection.category.name} gallery, ${collection.items.length} ${collection.items.length === 1 ? "item" : "items"}`}
              >
                <div className="absolute inset-0 bg-dark">
                  {collection.cover.mediaType === "VIDEO" ? <CloudVideoPoster src={collection.cover.url} alt={collection.cover.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" /> : <CloudImage src={collection.cover.url} alt={collection.cover.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw" loading={index < 2 ? "eager" : "lazy"} placeholder="blur" blurDataURL={galleryBlur} className="object-cover transition-transform duration-700 group-hover:scale-105" />}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/35 to-transparent" aria-hidden="true" />
                <span className="absolute right-2 top-2 inline-flex min-h-8 items-center gap-1 rounded-pill border border-white/30 bg-dark/75 px-2.5 text-[11px] font-semibold text-white backdrop-blur-sm sm:right-3 sm:top-3 sm:min-h-9 sm:px-3 sm:text-xs"><FolderOpen size={13} aria-hidden="true" />{collection.items.length} items</span>
                <span className="absolute inset-x-3 bottom-3 text-white sm:inset-x-5 sm:bottom-5"><span className="line-clamp-2 block font-sans text-sm font-semibold leading-tight tracking-tight sm:text-lg md:text-xl">{collection.category.name}</span>{collection.year ? <span className="mt-1 block text-xs text-white/75">{collection.year}</span> : null}<span className="mt-1.5 inline-flex min-h-8 items-center gap-1 text-xs font-semibold text-white/90 sm:text-sm">Browse collection <ArrowRight size={14} aria-hidden="true" /></span></span>
              </Link>
            </HoverCard>
          </Reveal>
        )) : items.map((item, index) => (
          <Reveal key={item.id}>
            <HoverCard className="h-full rounded-card">
              <button
                type="button"
                className="group w-full overflow-hidden rounded-card border bg-surface text-left shadow-soft focus-visible:outline-2 focus-visible:outline-brand-deep focus-visible:outline-offset-2"
                onClick={() => setActiveIndex(index)}
                aria-label={`View gallery ${item.mediaType === "VIDEO" ? "video" : "image"} ${index + 1}`}
              >
                <MaskImage>
                  <div className="relative aspect-[4/3] bg-surface-alt">
                    {item.mediaType === "VIDEO" ? (
                      <>
                        <CloudVideoPoster
                          src={item.url}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                          data-hover-image
                          className="object-cover"
                        />
                        <span className="absolute inset-0 flex items-center justify-center bg-charcoal/20">
                          <span className="flex size-12 items-center justify-center rounded-full bg-charcoal/80 text-white">
                            <Play
                              size={22}
                              fill="currentColor"
                              aria-hidden="true"
                            />
                          </span>
                        </span>
                      </>
                    ) : (
                      <CloudImage
                        src={item.url}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                        loading={index < 2 ? "eager" : "lazy"}
                        placeholder="blur"
                        blurDataURL={galleryBlur}
                        data-hover-image
                        className="object-cover"
                      />
                    )}
                  </div>
                </MaskImage>
              </button>
            </HoverCard>
          </Reveal>
        ))}
      </RevealGroup>
      <dialog
        ref={dialogRef}
        aria-labelledby="gallery-viewer-title"
        onCancel={(event) => {
          event.preventDefault();
          closeViewer();
        }}
        onKeyDown={handleKeyDown}
        onClick={(event) => {
          if (event.target === dialogRef.current) closeViewer();
        }}
        className="m-auto max-h-[92dvh] w-[min(96vw,84rem)] max-w-none overflow-hidden rounded-[1.5rem] border border-white/15 bg-charcoal p-0 text-white shadow-raised backdrop:bg-charcoal/85 backdrop:backdrop-blur-sm"
      >
        {active ? (
          <div className="flex max-h-[92dvh] flex-col bg-charcoal">
            <div className="flex min-h-[76px] items-center justify-between gap-4 border-b border-white/10 bg-white/[0.03] px-4 py-3 sm:px-6">
              <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                <div className="min-w-0">
                  <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/45">Gallery</p>
                  <h2 id="gallery-viewer-title" className="truncate font-heading text-base font-semibold tracking-tight text-white sm:text-xl">
                    {active.category.name}
                  </h2>
                </div>
                {active.year ? <span className="shrink-0 rounded-full border border-white/20 bg-white/[0.07] px-3 py-1.5 text-xs font-semibold tabular-nums tracking-wide text-white/80">{active.year}</span> : null}
              </div>
              <button
                ref={closeRef}
                type="button"
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2"
                onClick={closeViewer}
                aria-label="Close gallery viewer"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>
            <div
              className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-black/15 p-3 sm:p-6"
              onTouchStart={(event) => {
                touchStartRef.current = event.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={(event) => {
                const x = event.changedTouches[0]?.clientX;
                if (x !== undefined) touchEnd(x);
              }}
            >
              {active.mediaType === "VIDEO" ? (
                <video
                  key={active.id}
                  src={active.url}
                  poster={cloudinaryVideoPoster(active.url)}
                  controls
                  playsInline
                  preload="none"
                  className="max-h-[66dvh] max-w-full rounded-xl shadow-raised"
                  aria-label={active.title}
                />
              ) : (
                <div className="relative h-[min(66dvh,54rem)] w-full overflow-hidden rounded-xl bg-black/20 shadow-raised ring-1 ring-white/10">
                  <CloudImage
                    src={active.url}
                    alt={active.title}
                    fill
                    sizes="(min-width: 1400px) 80vw, 94vw"
                    className="object-contain"
                  />
                </div>
              )}
              {items.length > 1 ? (
                <>
                  <button
                    type="button"
                    className="absolute left-3 top-1/2 inline-flex size-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/80 text-white shadow-raised backdrop-blur-sm transition hover:scale-105 hover:bg-black focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-4 active:scale-95 sm:left-5 sm:size-14"
                    onClick={() => step(-1)}
                    aria-label="Previous gallery item"
                  >
                    <ChevronLeft size={27} strokeWidth={2.5} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 inline-flex size-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/80 text-white shadow-raised backdrop-blur-sm transition hover:scale-105 hover:bg-black focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-4 active:scale-95 sm:right-5 sm:size-14"
                    onClick={() => step(1)}
                    aria-label="Next gallery item"
                  >
                    <ChevronRight size={27} strokeWidth={2.5} aria-hidden="true" />
                  </button>
                </>
              ) : null}
            </div>
            <p
              className="relative border-t border-white/10 px-5 py-3 text-center text-xs font-medium tabular-nums text-white/65"
              aria-live="polite"
            >
              <span className="inline-flex items-center gap-2"><span className="font-semibold text-white">{(activeIndex ?? 0) + 1}</span><span className="text-white/40">/</span><span>{items.length}</span><span className="ml-1 text-white/40">items</span></span>
              <span className="absolute inset-x-0 bottom-0 h-0.5 bg-white/10" aria-hidden="true"><span className="block h-full bg-brand transition-[width] duration-300" style={{ width: `${(((activeIndex ?? 0) + 1) / items.length) * 100}%` }} /></span>
            </p>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
