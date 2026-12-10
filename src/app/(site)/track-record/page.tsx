import type { Metadata } from "next";
import { TrackRecordPage } from "@/components/site/track-record-page";
import { buildMetadata } from "@/lib/seo/metadata";
import { getPublicPageSections } from "@/server/queries/pages";
import { getPublicSeo } from "@/server/queries/seo";
import { getPublicSettings } from "@/server/queries/settings";
import { getTrackRecordEntries } from "@/server/queries/track-record";

export const revalidate = 3600;

const fallbackCopy = {
  ctaText: "Request Site Inspection",
};

export async function generateMetadata(): Promise<Metadata> {
  const pageSeo = await getPublicSeo("/track-record").catch(() => null);
  return buildMetadata({ path: "/track-record", fallbackTitle: "Track Record | Vakratund Construction", fallbackDescription: "Selected PMC, turnkey construction, repair survey and restoration works across Thane and Mumbai.", pageSeo });
}

type SearchParams = Promise<Record<string, string | string[] | undefined>>;
function first(value: string | string[] | undefined): string | undefined { return Array.isArray(value) ? value[0] : value; }

export default async function TrackRecordRoute({ searchParams }: { searchParams: SearchParams }) {
  const [params, entries, sections, settings] = await Promise.all([
    searchParams,
    getTrackRecordEntries().catch(() => []),
    getPublicPageSections("trackRecord").catch(() => []),
    getPublicSettings().catch(() => null),
  ]);
  const section = sections.find((item) => item.sectionKey === "trackRecord" && item.content && typeof item.content === "object" && !Array.isArray(item.content));
  const content = section?.content as Partial<typeof fallbackCopy> | undefined;
  const groupValue = first(params.group);
  const statusValue = first(params.status);
  return <TrackRecordPage
    entries={entries}
    copy={{
      ctaText: typeof content?.ctaText === "string" ? content.ctaText : fallbackCopy.ctaText,
    }}
    rawSettings={settings}
    group={groupValue === "turnkey" || groupValue === "repair" ? groupValue : "all"}
    status={statusValue === "completed" || statusValue === "ongoing" ? statusValue : "all"}
  />;
}
