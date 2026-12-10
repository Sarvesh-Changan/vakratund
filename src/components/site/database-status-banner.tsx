"use client";

import { useState } from "react";

export function DatabaseStatusBanner({ category }: { category: string }) {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;
  return <aside className="fixed bottom-20 left-3 z-50 max-w-sm rounded-control border border-warning bg-surface px-4 py-3 text-sm shadow-raised md:bottom-4" role="status"><div className="flex items-start gap-3"><p><strong>Database unreachable:</strong> showing limited content <span className="text-ink-muted">({category})</span></p><button type="button" onClick={() => setDismissed(true)} className="rounded-control px-2 font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2" aria-label="Dismiss database notice">Dismiss</button></div></aside>;
}
