import Link from "next/link";
import { PageHeader } from "@/components/admin";
import { TrackRecordEntryForm } from "@/components/admin/track-record-entry-form";
import { Button } from "@/components/ui";
import { requirePermission } from "@/lib/auth/session";
import { createTrackRecordEntry } from "../actions";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function NewTrackRecordEntryPage({ searchParams }: { searchParams: SearchParams }) {
  await requirePermission("content:write");
  const params = await searchParams;
  const error = Array.isArray(params.error) ? params.error[0] : params.error;
  return <div className="space-y-6"><PageHeader title="Add work record" eyebrow="Track Record" description="Enter the text shown in the public works list. Track Record entries do not use project images." action={<Link href="/admin/track-record"><Button variant="secondary">Back to Track Record</Button></Link>} /><TrackRecordEntryForm action={createTrackRecordEntry} error={error} /></div>;
}
