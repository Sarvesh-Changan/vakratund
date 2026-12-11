import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BreadcrumbJsonLd, JsonLd } from "@/components/seo/json-ld";
import { ContactLink, TrackedWhatsAppLink } from "@/components/site/contact-link";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { Container } from "@/components/ui/container";
import { resolveSiteSettings } from "@/config/site";
import { buildWhatsAppHref } from "@/lib/contact/whatsapp";
import type { PublicTrackRecordEntry } from "@/lib/track-record";
import type { PublicSiteSettings } from "@/server/queries/settings";

type GroupFilter = "all" | "turnkey" | "repair";
type StatusFilter = "all" | "completed" | "ongoing";
type TrackRecordCopy = { ctaText: string };

function filterHref(group: GroupFilter, status: StatusFilter, next: Partial<{ group: GroupFilter; status: StatusFilter }>) {
  const values = { group, status, ...next };
  const params = new URLSearchParams();
  if (values.group !== "all") params.set("group", values.group);
  if (values.status !== "all") params.set("status", values.status);
  const query = params.toString();
  return `/track-record${query ? `?${query}` : ""}`;
}

function WorksTable({ entries }: { entries: readonly PublicTrackRecordEntry[] }) {
  return <div className="overflow-x-auto rounded-panel border border-line bg-bg"><table className="w-full min-w-[44rem] table-fixed text-left text-sm"><thead className="bg-[#3a97aa] text-white"><tr><th scope="col" className="w-14 px-3 py-3">Sr. no.</th><th scope="col" className="w-[34%] px-3 py-3">Work Description</th><th scope="col" className="w-[21%] px-3 py-3">Scope of work</th><th scope="col" className="w-[24%] px-3 py-3">Client’s Name</th><th scope="col" className="px-3 py-3">Status</th></tr></thead><tbody>{entries.map((entry, index) => <tr key={entry.id} className={index % 2 === 0 ? "bg-[#d3e0e4]" : "bg-[#e8eff1]"}><td className="border-t border-white px-3 py-3 align-top">{index + 1}</td><td className="border-t border-white px-3 py-3 align-top font-medium leading-snug">{entry.workDescription}</td><td className="border-t border-white px-3 py-3 align-top">{entry.scopeOfWork}</td><td className="border-t border-white px-3 py-3 align-top">{entry.clientName ?? "—"}</td><td className="border-t border-white px-3 py-3 align-top"><span className="font-semibold">{entry.status === "ONGOING" ? "Work in hand" : "Completed"}</span>{entry.statusDetails ? <span className="block">{entry.statusDetails}</span> : null}</td></tr>)}</tbody></table></div>;
}

function WorksCards({ entries }: { entries: readonly PublicTrackRecordEntry[] }) {
  return <div className="grid gap-3 md:hidden">{entries.map((entry, index) => <article key={entry.id} className="rounded-2xl border border-line bg-bg p-4 shadow-soft"><p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">Work {index + 1}</p><h3 className="mt-2 text-sm font-semibold leading-5">{entry.workDescription}</h3><dl className="mt-3 grid gap-2 border-t border-line pt-3 text-sm"><div><dt className="text-xs font-semibold text-ink-muted">Scope of work</dt><dd className="mt-0.5">{entry.scopeOfWork}</dd></div><div><dt className="text-xs font-semibold text-ink-muted">Client</dt><dd className="mt-0.5">{entry.clientName ?? "Not listed"}</dd></div><div><dt className="text-xs font-semibold text-ink-muted">Status</dt><dd className="mt-0.5 font-semibold">{entry.status === "ONGOING" ? "Work in hand" : "Completed"}{entry.statusDetails ? ` — ${entry.statusDetails}` : ""}</dd></div></dl></article>)}</div>;
}

export function TrackRecordPage({ entries, copy, rawSettings, group, status }: { entries: PublicTrackRecordEntry[]; copy: TrackRecordCopy; rawSettings: PublicSiteSettings | null; group: GroupFilter; status: StatusFilter }) {
  const settings = resolveSiteSettings(rawSettings);
  const filtered = entries.filter((entry) => (group === "all" || (group === "turnkey" ? entry.workGroup === "TURNKEY_PMC" : entry.workGroup === "REPAIR_RESTORATION")) && (status === "all" || (status === "completed" ? entry.status === "COMPLETED" : entry.status === "ONGOING")));
  const turnkey = filtered.filter((entry) => entry.workGroup === "TURNKEY_PMC");
  const repair = filtered.filter((entry) => entry.workGroup === "REPAIR_RESTORATION");
  const other = filtered.filter((entry) => entry.workGroup === "OTHER");
  const phone = settings.phones[0];
  const whatsappHref = buildWhatsAppHref(settings, { pageTitle: "Track Record" });
  const breadcrumbs = [{ name: "Home", item: "/" }, { name: "Track Record", item: "/track-record" }] as const;
  const itemList = { "@context": "https://schema.org", "@type": "ItemList", name: "Vakratund Construction selected works", itemListElement: entries.map((entry, index) => ({ "@type": "ListItem", position: index + 1, name: entry.workDescription })) };
  return <>
    <BreadcrumbJsonLd items={breadcrumbs} /><JsonLd data={itemList} />
    <section className="section-light"><Container className="space-y-6 pt-0 pb-12 md:space-y-8 md:pb-14"><nav aria-label="Filter Track Record" className="gallery-chip-rail sticky top-14 z-[var(--z-filter-rail)] -mx-4 flex gap-2 overflow-x-auto border-y border-line bg-bg/95 px-4 py-2 backdrop-blur [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:static lg:mx-0 lg:rounded-card lg:border lg:p-3">{([{ key: "all", label: "All" }, { key: "turnkey", label: "PMC & Turnkey" }, { key: "repair", label: "Repair & Restoration" }] as const).map((item) => <Link key={item.key} href={filterHref(group, status, { group: item.key })} aria-current={group === item.key ? "page" : undefined} className={`inline-flex min-h-10 shrink-0 items-center rounded-pill px-4 text-sm font-semibold ${group === item.key ? "bg-dark text-white" : "bg-tint text-ink hover:bg-accent/20"}`}>{item.label}</Link>)}<span aria-hidden="true" className="mx-1 hidden border-l border-line sm:block" />{([{ key: "all", label: "All statuses" }, { key: "completed", label: "Completed" }, { key: "ongoing", label: "In progress" }] as const).map((item) => <Link key={item.key} href={filterHref(group, status, { status: item.key })} aria-current={status === item.key ? "page" : undefined} className={`inline-flex min-h-10 shrink-0 items-center rounded-pill border px-3 text-xs font-semibold ${status === item.key ? "border-accent-ink text-accent-ink" : "border-line text-ink-muted hover:border-accent"}`}>{item.label}</Link>)}</nav>
      {filtered.length === 0 ? <div className="rounded-panel border border-line bg-bg p-8 text-center"><h2 className="font-heading text-xl font-semibold">No works match these filters</h2><p className="mt-2 text-sm text-ink-muted">Choose another work group or status.</p></div> : <div className="space-y-7 md:space-y-9">{turnkey.length > 0 ? <section aria-labelledby="turnkey-record-heading"><h2 id="turnkey-record-heading" className="mb-3 font-heading text-lg font-bold sm:text-2xl">PMC &amp; Turnkey Project Developers</h2><div className="hidden md:block"><WorksTable entries={turnkey} /></div><WorksCards entries={turnkey} /></section> : null}{repair.length > 0 ? <section aria-labelledby="repair-record-heading"><h2 id="repair-record-heading" className="mb-3 font-heading text-lg font-bold sm:text-2xl">PMC &amp; Repair Consultant and Restoration Engineers</h2><div className="hidden md:block"><WorksTable entries={repair} /></div><WorksCards entries={repair} /></section> : null}{other.length > 0 ? <section aria-labelledby="other-record-heading"><h2 id="other-record-heading" className="mb-3 font-heading text-lg font-bold sm:text-2xl">Other selected works</h2><div className="hidden md:block"><WorksTable entries={other} /></div><WorksCards entries={other} /></section> : null}</div>}
      <div className="grid gap-3 text-sm sm:grid-cols-3"><Link href="/services/structural-repairs-rehabilitation" className="rounded-card border border-line bg-bg p-4 font-semibold hover:border-accent">Structural Repairs &amp; Rehabilitation <ArrowRight size={15} className="ml-1 inline" aria-hidden="true" /></Link><Link href="/services/pmc-turnkey-project-development" className="rounded-card border border-line bg-bg p-4 font-semibold hover:border-accent">PMC &amp; Turnkey <ArrowRight size={15} className="ml-1 inline" aria-hidden="true" /></Link><Link href="/services/redevelopment-project-management" className="rounded-card border border-line bg-bg p-4 font-semibold hover:border-accent">Redevelopment PMC <ArrowRight size={15} className="ml-1 inline" aria-hidden="true" /></Link></div>
    </Container></section>
    <section className="section-dark"><Container className="py-12 sm:py-16"><div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between"><div className="max-w-2xl"><p className="eyebrow text-accent-2">Next step</p><h2 className="mt-3 font-heading text-2xl font-bold text-white sm:text-3xl">Planning a redevelopment or a repair audit for your society?</h2></div><div className="flex flex-wrap gap-3"><Link href="/contact?type=inspection" className="inline-flex min-h-12 items-center justify-center rounded-control bg-accent px-5 text-sm font-bold text-accent-ink">{copy.ctaText}</Link>{settings.companyProfileUrl ? <a href={settings.companyProfileUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-control border border-white/30 px-5 text-sm font-semibold text-white">Company Profile</a> : null}{phone ? <ContactLink href={`tel:${phone}`} eventType="CALL" context="track-record-cta" className="inline-flex min-h-12 items-center justify-center rounded-control border border-white/30 px-5 text-sm font-semibold text-white">Call</ContactLink> : null}{whatsappHref ? <TrackedWhatsAppLink settings={settings} whatsappContext={{ pageTitle: "Track Record" }} context="track-record-cta" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-control bg-[#25D366] px-5 text-sm font-bold text-white"><WhatsAppIcon size={18} />WhatsApp</TrackedWhatsAppLink> : null}</div></div></Container></section>
  </>;
}
