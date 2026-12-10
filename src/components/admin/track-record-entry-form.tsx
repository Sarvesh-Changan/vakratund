import Link from "next/link";
import { Button, Checkbox, Input, Select, Textarea } from "@/components/ui";

type TrackRecordFormAction = (formData: FormData) => Promise<void>;
type TrackRecordFormEntry = {
  id: string;
  workDescription: string;
  scopeOfWork: string;
  clientName: string | null;
  showClientName: boolean;
  status: "COMPLETED" | "ONGOING";
  statusDetails: string | null;
  workGroup: "TURNKEY_PMC" | "REPAIR_RESTORATION" | "OTHER";
  sortOrder: number;
};

export function TrackRecordEntryForm({ entry, action, error }: { entry?: TrackRecordFormEntry; action: TrackRecordFormAction; error?: string }) {
  return <form action={action} className="max-w-3xl space-y-5 rounded-card border border-line bg-surface p-5 sm:p-7">
    {entry ? <input type="hidden" name="id" value={entry.id} /> : null}
    {error ? <p role="alert" className="rounded-control bg-danger/10 p-3 text-sm text-danger">{error === "invalid" ? "Please check the required fields and client permission confirmation." : "The entry could not be saved. Please try again."}</p> : null}
    <label className="block space-y-1.5 text-sm font-semibold">Work description<Textarea name="workDescription" required maxLength={600} rows={4} defaultValue={entry?.workDescription ?? ""} placeholder="Describe the work carried out" /></label>
    <label className="block space-y-1.5 text-sm font-semibold">Scope of work<Textarea name="scopeOfWork" required maxLength={300} rows={3} defaultValue={entry?.scopeOfWork ?? ""} placeholder="PMC & Turnkey Project Developers" /></label>
    <div className="grid gap-4 sm:grid-cols-2">
      <label className="block space-y-1.5 text-sm font-semibold">Work group<Select name="workGroup" defaultValue={entry?.workGroup ?? "TURNKEY_PMC"}><option value="TURNKEY_PMC">PMC &amp; Turnkey</option><option value="REPAIR_RESTORATION">Repair &amp; Restoration</option><option value="OTHER">Other</option></Select></label>
      <label className="block space-y-1.5 text-sm font-semibold">Status<Select name="status" defaultValue={entry?.status ?? "COMPLETED"}><option value="COMPLETED">Completed</option><option value="ONGOING">Work in hand / ongoing</option></Select></label>
    </div>
    <div className="grid gap-4 sm:grid-cols-2">
      <label className="block space-y-1.5 text-sm font-semibold">Status details (optional)<Input name="statusDetails" maxLength={100} defaultValue={entry?.statusDetails ?? ""} placeholder="Year 2024-25 or 90% completed" /></label>
      <label className="block space-y-1.5 text-sm font-semibold">Display order<Input name="sortOrder" type="number" min={0} max={100000} required defaultValue={entry?.sortOrder ?? 0} /></label>
    </div>
    <label className="block space-y-1.5 text-sm font-semibold">Client name (optional)<Input name="clientName" maxLength={200} defaultValue={entry?.clientName ?? ""} /></label>
    <div className="space-y-3 rounded-control border border-line p-4">
      <label className="flex items-start gap-3 text-sm"><Checkbox name="showClientName" defaultChecked={entry?.showClientName ?? false} /><span>Show this client name publicly</span></label>
      <label className="flex items-start gap-3 text-sm"><Checkbox name="permissionConfirmed" /><span>I confirm the client has given permission to publish their name.</span></label>
    </div>
    <div className="flex flex-wrap gap-3"><Button type="submit">Save entry</Button><Link href="/admin/track-record"><Button type="button" variant="secondary">Cancel</Button></Link></div>
  </form>;
}
