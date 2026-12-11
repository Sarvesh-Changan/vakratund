"use client";

import { SlidersHorizontal, X } from "lucide-react";
import { useEffect, useRef } from "react";

export type GalleryFilterOption = {
  label: string;
  href: string;
  selected: boolean;
  count?: number;
};

export type GalleryFilterGroup = {
  label: string;
  options: GalleryFilterOption[];
};

export function GalleryFilterRail({
  quickFilters,
  groups,
}: {
  quickFilters: GalleryFilterOption[];
  groups: GalleryFilterGroup[];
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const activeChipRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    activeChipRef.current?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [quickFilters]);

  function closeSheet() {
    if (dialogRef.current?.open) dialogRef.current.close();
  }

  return (
    <div className="gallery-filter-rail sticky top-14 z-[var(--z-filter-rail)] -mx-4 mb-6 flex min-w-0 items-center gap-2 bg-tint/95 px-4 py-2 backdrop-blur sm:static sm:mx-0 sm:mb-8 sm:rounded-panel sm:border sm:border-line sm:bg-bg sm:p-3">
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-pill bg-dark px-4 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
      >
        <SlidersHorizontal size={15} aria-hidden="true" /> Filters
      </button>
      <nav aria-label="Quick gallery filters" className="gallery-chip-rail flex min-w-0 snap-x snap-mandatory gap-2 overflow-x-auto mask-[linear-gradient(to_right,black_calc(100%-1.5rem),transparent)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {quickFilters.map((filter) => (
          <a
            key={filter.label}
            ref={filter.selected ? activeChipRef : undefined}
            href={filter.href}
            aria-current={filter.selected ? "page" : undefined}
            className={`inline-flex min-h-10 shrink-0 snap-start items-center gap-1.5 rounded-pill border px-3 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 ${filter.selected ? "border-dark bg-dark text-white" : "border-line bg-bg text-ink hover:bg-tint"}`}
          >
            {filter.label}
            {filter.count !== undefined ? <span className="opacity-70">{filter.count}</span> : null}
          </a>
        ))}
      </nav>
      <dialog
        ref={dialogRef}
        aria-labelledby="gallery-filter-title"
        onClick={(event) => { if (event.target === dialogRef.current) closeSheet(); }}
        className="gallery-filter-sheet fixed inset-x-0 bottom-0 top-auto m-0 max-h-[85dvh] w-full max-w-none overflow-y-auto rounded-t-panel border border-line bg-bg p-0 text-ink shadow-raised backdrop:bg-dark/55 sm:inset-x-4 sm:bottom-4 sm:top-4 sm:m-auto sm:max-h-[min(44rem,90dvh)] sm:w-[min(40rem,calc(100vw-2rem))] sm:rounded-panel"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-bg px-5 py-4">
          <h2 id="gallery-filter-title" className="font-heading text-lg font-semibold">Filter gallery</h2>
          <button type="button" onClick={closeSheet} aria-label="Close gallery filters" className="inline-flex size-11 items-center justify-center rounded-full border border-line hover:bg-tint focus-visible:outline-2 focus-visible:outline-accent"><X size={19} aria-hidden="true" /></button>
        </div>
        <div className="space-y-6 p-5">
          {groups.map((group) => (
            <fieldset key={group.label}>
              <legend className="mb-3 text-sm font-semibold">{group.label}</legend>
              <div className="flex flex-wrap gap-2">
                {group.options.map((option) => (
                  <a
                    key={`${group.label}-${option.label}`}
                    href={option.href}
                    aria-current={option.selected ? "page" : undefined}
                    className={`inline-flex min-h-10 items-center gap-1.5 rounded-pill border px-3 text-sm font-medium ${option.selected ? "border-dark bg-dark text-white" : "border-line bg-bg hover:bg-tint"}`}
                  >
                    {option.label}
                    {option.count !== undefined ? <span className="text-xs opacity-70">{option.count}</span> : null}
                  </a>
                ))}
              </div>
            </fieldset>
          ))}
        </div>
      </dialog>
      <noscript>
        <details className="absolute left-4 right-4 top-12 z-20 rounded-2xl border border-line bg-bg p-4 shadow-raised">
          <summary className="min-h-10 cursor-pointer font-semibold">Gallery filters</summary>
          <div className="mt-3 space-y-4">
            {groups.map((group) => <section key={`noscript-${group.label}`}><h2 className="text-sm font-semibold">{group.label}</h2><div className="mt-2 flex flex-wrap gap-2">{group.options.map((option) => <a key={`noscript-${group.label}-${option.label}`} href={option.href} className="inline-flex min-h-10 items-center rounded-pill border border-line px-3 text-sm">{option.label}{option.count !== undefined ? ` (${option.count})` : ""}</a>)}</div></section>)}
          </div>
        </details>
      </noscript>
    </div>
  );
}
