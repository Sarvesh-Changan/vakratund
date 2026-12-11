"use client";

import { useRef, type ReactNode } from "react";
import { SlidersHorizontal, X } from "lucide-react";

export function FilterPanel({ children, className = "", title = "Filters" }: { children?: ReactNode; className?: string; title?: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <div className={className}>
      <button type="button" aria-haspopup="dialog" onClick={() => dialogRef.current?.showModal()} className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-pill bg-dark px-4 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2">
        <SlidersHorizontal size={16} aria-hidden="true" />Filters
      </button>
      <dialog ref={dialogRef} aria-label={title} onClick={(event) => { if (event.target === dialogRef.current) dialogRef.current?.close(); }} className="fixed inset-x-0 bottom-0 top-auto m-0 max-h-[85dvh] w-full max-w-none overflow-y-auto rounded-t-panel border border-line bg-bg p-4 text-ink shadow-raised backdrop:bg-dark/55 sm:inset-x-4 sm:bottom-4 sm:top-4 sm:m-auto sm:max-h-[min(44rem,90dvh)] sm:w-[min(48rem,calc(100vw-2rem))] sm:rounded-panel">
        <div className="mb-4 flex items-center justify-between gap-4 border-b border-line pb-3"><h2 className="font-heading text-lg font-semibold">{title}</h2><button type="button" aria-label={`Close ${title.toLowerCase()}`} onClick={() => dialogRef.current?.close()} className="inline-flex size-11 items-center justify-center rounded-full border border-line hover:bg-tint"><X size={18} aria-hidden="true" /></button></div>
        {children}
      </dialog>
    </div>
  );
}
