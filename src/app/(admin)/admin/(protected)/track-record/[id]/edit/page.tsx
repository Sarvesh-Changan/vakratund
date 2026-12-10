import { notFound } from "next/navigation";
import Link from "next/link";
import { PageHeader } from "@/components/admin";
import { TrackRecordEntryForm } from "@/components/admin/track-record-entry-form";
import { Button } from "@/components/ui";
import { requirePermission } from "@/lib/auth/session";
import { getTrackRecordEntry } from "@/server/services/track-record";
import { updateTrackRecordEntry } from "../../actions";

type Params = Promise<{ id: string }>;
type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function EditTrackRecordEntryPage({ params, searchParams }: { params: Params; searchParams: SearchParams }) {
  await requirePermission("content:write");
  const [{ id }, query] = await Promise.all([params, searchParams]);
  const entry = await getTrackRecordEntry(id);
  if (!entry) notFound();
  const error = Array.isArray(query.error) ? query.error[0] : query.error;
  return <div className="space-y-6"><PageHeader title="Edit work record" eyebrow="Track Record" description="Update this text-only public works entry." action={<Link href="/admin/track-record"><Button variant="secondary">Back to Track Record</Button></Link>} /><TrackRecordEntryForm entry={entry} action={updateTrackRecordEntry} error={error} /></div>;
}
