import { CloudImage } from "@/components/cloud-image";
import type { PublishedTeamMember } from "@/server/queries/team";
import type { HomeWhySection } from "@/server/queries/home";
import type { ResolvedSiteSettings } from "@/config/site";
import { Card, Container, SectionHeading } from "@/components/ui";

export function HomeLeadership({ settings, team, quote }: { settings: ResolvedSiteSettings; team: PublishedTeamMember[]; quote?: HomeWhySection["quote"] }) {
  if (team.length === 0) return null;
  const approvedQuote = quote?.trim();
  return <section className="section-light"><Container className="section-space-generous"><SectionHeading eyebrow="Leadership" title={`${settings.businessName} team`} description={settings.tagline} />{approvedQuote ? <blockquote className="mx-auto mt-8 max-w-3xl text-center font-heading text-xl font-semibold leading-8 text-ink">“{approvedQuote}”</blockquote> : null}<div className="mt-6 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 lg:grid-cols-4">{team.slice(0, 4).map((member) => <Card key={member.id} className="border-line bg-tint p-3 sm:p-4"><div className="relative aspect-square overflow-hidden rounded-card bg-bg">{member.photo ? <CloudImage src={member.photo.url} alt={member.photo.alt} fill sizes="(min-width: 1024px) 20vw, 50vw" className="object-cover" /> : <div className="flex size-full items-center justify-center font-heading text-4xl font-bold text-accent" aria-hidden="true">{member.name.split(/\s+/).map((part) => part[0]).join("").slice(0, 2)}</div>}</div><h3 className="mt-3 font-heading text-sm font-semibold leading-5 text-ink sm:mt-4 sm:text-base">{member.name}</h3><p className="mt-1 text-xs text-accent-ink sm:text-sm">{member.designation}</p>{member.qualification ? <p className="mt-1 text-xs text-ink-muted">{member.qualification}</p> : null}{member.experienceYrs !== null ? <p className="mt-2 text-xs text-ink-muted">{member.experienceYrs} years experience</p> : null}</Card>)}</div></Container></section>;
}
