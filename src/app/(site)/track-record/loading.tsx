import { Container } from "@/components/ui/container";

export default function TrackRecordLoading() {
  return <main aria-label="Loading track record" aria-busy="true" className="section-light">
    <div className="section-tint"><Container className="pt-28 pb-12 md:pt-32"><div className="h-3 w-32 animate-pulse rounded bg-line" /><div className="mt-5 h-12 max-w-2xl animate-pulse rounded bg-line" /><div className="mt-4 h-5 max-w-xl animate-pulse rounded bg-line" /><div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">{[1, 2, 3, 4].map((item) => <div key={item} className="h-24 animate-pulse rounded-card bg-line" />)}</div></Container></div>
    <Container className="space-y-5 py-10">{[1, 2, 3].map((item) => <div key={item} className="h-56 animate-pulse rounded-panel bg-line" />)}</Container>
  </main>;
}
