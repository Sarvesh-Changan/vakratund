"use client";

export default function AdminError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <main className="mx-auto max-w-2xl px-6 py-16"><section className="rounded-control border border-danger/30 bg-surface p-6" role="alert"><h1 className="text-xl font-semibold">Cannot reach the database</h1><p className="mt-2 text-ink-muted">The admin data could not be loaded. Check the database connection and driver setting; on a mobile hotspot, run <code>npm run db:check</code>.</p><button type="button" onClick={reset} className="mt-5 rounded-control bg-brand px-4 py-2 font-semibold text-brand-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">Retry</button></section></main>;
}
