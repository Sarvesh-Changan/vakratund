"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { HoverCard, Reveal, RevealGroup } from "@/components/motion";
import { CloudImage } from "@/components/cloud-image";
import { Card, EmptyState } from "@/components/ui";
import { SERVICE_GROUPS } from "@/lib/validation/services";
import type { PublishedService } from "@/server/queries/services";
import { ServiceIcon } from "./service-icon";

export function ServicesFilterGrid({ services }: { services: PublishedService[] }) {
  const [activeGroup, setActiveGroup] = useState("All");
  const filtered = useMemo(() => activeGroup === "All" ? services : services.filter((service) => service.group === activeGroup), [activeGroup, services]);
  return <div>
    <div className="gallery-chip-rail mt-2 flex snap-x snap-mandatory gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="tablist" aria-label="Filter services by group">{["All", ...SERVICE_GROUPS].map((group) => <button key={group} type="button" role="tab" aria-selected={activeGroup === group} onClick={() => setActiveGroup(group)} className={`min-h-10 shrink-0 snap-start rounded-pill border px-4 text-sm font-semibold transition-colors ${activeGroup === group ? "border-dark bg-dark text-white" : "border-line bg-bg text-ink-muted hover:border-accent hover:text-ink"}`}>{group}</button>)}</div>
    {filtered.length === 0 ? <div className="mt-6"><EmptyState title="No services in this group" description="Choose another group or return to all services." /></div> : <RevealGroup className="mt-5 grid grid-cols-2 gap-3 md:mt-10 md:grid-cols-2 md:gap-5 lg:grid-cols-3">{filtered.map((service) => <Reveal key={service.id}><HoverCard className="group h-full rounded-card"><Card className="relative h-full overflow-hidden border-line bg-bg p-0 shadow-soft"><Link href={`/services/${service.slug}`} className="absolute inset-0 z-10" aria-label={`View ${service.title}`} /><div className="relative hidden aspect-[4/3] overflow-hidden bg-tint md:block">{service.cover ? <CloudImage src={service.cover.url} alt={service.cover.alt} fill sizes="(min-width: 1024px) 30vw, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-105" /> : <div className="home-blueprint-pattern flex size-full items-center justify-center bg-gradient-to-br from-tint via-bg to-accent/15"><span className="flex size-14 items-center justify-center rounded-full bg-accent/20 text-accent-ink"><ServiceIcon iconKey={service.iconKey} size={26} /></span></div>}</div><div className="flex min-h-24 items-center gap-2 p-3 md:block md:p-5"><span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent-ink md:hidden" aria-hidden="true"><ServiceIcon iconKey={service.iconKey} size={18} /></span><div className="min-w-0 flex-1"><span className="eyebrow hidden md:block">{service.group || "Service"}</span><h2 className="line-clamp-2 font-heading text-sm font-semibold leading-5 md:mt-4 md:text-xl">{service.title}</h2><p className="mt-3 hidden text-sm leading-7 text-ink-muted md:block">{service.shortDesc}</p></div><span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent text-accent-ink transition-transform duration-300 group-hover:translate-x-1 md:mt-4 md:size-10"><ArrowRight size={16} aria-hidden="true" /></span></div></Card></HoverCard></Reveal>)}</RevealGroup>}
  </div>;
}
