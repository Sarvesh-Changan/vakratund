"use client";

export default function PublicError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <main className="mx-auto max-w-3xl px-6 py-20"><section className="rounded-control border bg-surface p-8 text-center"><h1 className="text-2xl font-semibold">Some content is temporarily unavailable</h1><p className="mt-3 text-ink-muted">Please try again in a moment. You can still contact Vakratund Construction by phone or WhatsApp.</p><button type="button" onClick={reset} className="mt-6 rounded-control bg-brand px-5 py-3 font-semibold text-brand-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">Retry</button></section>{process.env.NODE_ENV === "development" ? <p className="fixed bottom-4 left-4 rounded-control border bg-surface px-4 py-3 text-sm" role="status">Database unreachable: showing limited content (database_transport)</p> : null}</main>;
}
