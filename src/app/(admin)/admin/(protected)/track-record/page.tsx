import Link from "next/link";
import { PageHeader } from "@/components/admin";
import { TrackRecordEntryActions } from "@/components/admin/track-record-entry-actions";
import { Badge, Button, EmptyState } from "@/components/ui";
import { requirePermission } from "@/lib/auth/session";
import { listTrackRecordEntries } from "@/server/services/track-record";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function TrackRecordAdminPage({ searchParams }: { searchParams: SearchParams }) {
  await requirePermission("content:write");
  const [entries, params] = await Promise.all([listTrackRecordEntries(), searchParams]);
  const issue = Array.isArray(params.error) ? params.error[0] : params.error;
  return <div className="space-y-6">
    <PageHeader title="Track Record" eyebrow="Content workspace" description="Manage the public text-only record of work. These entries are separate from Projects and have no image uploads." action={<Link href="/admin/track-record/new"><Button>Add work record</Button></Link>} />
    {issue ? <p role="alert" className="rounded-control bg-danger/10 p-3 text-sm text-danger">{issue === "invalid" ? "The requested action was invalid." : "The record could not be updated. Please try again."}</p> : null}
    {entries.length === 0 ? <EmptyState title="No Track Record entries yet" description="Add the work descriptions and scope shown on the public Track Record page." action={<Link href="/admin/track-record/new"><Button>Add work record</Button></Link>} /> : <div className="overflow-x-auto rounded-card border bg-surface"><table className="w-full min-w-[62rem] text-left text-sm"><thead className="border-b bg-surface-alt text-ink-muted"><tr><th scope="col" className="px-4 py-3">Work description</th><th scope="col" className="px-4 py-3">Work group</th><th scope="col" className="px-4 py-3">Client visibility</th><th scope="col" className="px-4 py-3">Publication</th><th scope="col" className="px-4 py-3">Order</th><th scope="col" className="px-4 py-3">Actions</th></tr></thead><tbody className="divide-y">{entries.map((entry) => <tr key={entry.id} className="align-top hover:bg-surface-alt/60"><td className="max-w-lg px-4 py-4"><p className="font-semibold">{entry.workDescription}</p><p className="mt-1 text-xs text-ink-muted">{entry.scopeOfWork}{entry.statusDetails ? ` · ${entry.statusDetails}` : ""}</p></td><td className="px-4 py-4">{entry.workGroup === "TURNKEY_PMC" ? "PMC & Turnkey" : entry.workGroup === "REPAIR_RESTORATION" ? "Repair & Restoration" : "Other"}</td><td className="px-4 py-4">{entry.showClientName ? <Badge variant="success">Client name public</Badge> : <Badge>Hidden</Badge>}</td><td className="px-4 py-4"><Badge variant={entry.isPublished ? "success" : "warning"}>{entry.isPublished ? "Published" : "Draft"}</Badge></td><td className="px-4 py-4">{entry.sortOrder}</td><td className="px-4 py-4"><TrackRecordEntryActions entry={entry} /></td></tr>)}</tbody></table></div>}
  </div>;
}
