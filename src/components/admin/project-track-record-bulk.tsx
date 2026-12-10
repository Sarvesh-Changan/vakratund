"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { bulkUpdateTrackRecord } from "@/app/(admin)/admin/(protected)/projects/actions";
import { Button, Checkbox } from "@/components/ui";

type ProjectOption = { id: string; title: string; showOnTrackRecord: boolean; showClientName: boolean };

export function ProjectTrackRecordBulk({ projects }: { projects: ProjectOption[] }) {
  const router = useRouter();
  const [selected, setSelected] = useState<string[]>([]);
  const [permissionConfirmed, setPermissionConfirmed] = useState(false);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  function toggle(id: string, checked: boolean) {
    setSelected((current) => checked ? [...new Set([...current, id])] : current.filter((value) => value !== id));
  }

  async function run(action: "SHOW" | "HIDE" | "SHOW_CLIENT_NAMES") {
    setBusy(true);
    setMessage("");
    const result = await bulkUpdateTrackRecord({ ids: selected, action, permissionConfirmed });
    setBusy(false);
    if (!result.ok) {
      setMessage(result.error.fieldErrors?.permissionConfirmed?.[0] ?? result.error.message);
      return;
    }
    setMessage(`${result.data.updated} project${result.data.updated === 1 ? "" : "s"} updated.`);
    setSelected([]);
    setPermissionConfirmed(false);
    router.refresh();
  }

  return <section aria-labelledby="track-record-bulk-heading" className="space-y-4 rounded-card border bg-surface p-4 sm:p-5">
    <div><h2 id="track-record-bulk-heading" className="font-heading text-lg font-semibold">Track Record selection</h2><p className="mt-1 text-sm text-ink-muted">Select projects to show or hide them together. Client names require explicit permission for every selected client.</p></div>
    <div className="flex flex-wrap items-center gap-2">
      <Button type="button" size="sm" variant="ghost" disabled={busy} onClick={() => setSelected(projects.map((project) => project.id))}>Select all {projects.length}</Button>
      <Button type="button" size="sm" variant="ghost" disabled={busy || selected.length === 0} onClick={() => setSelected([])}>Clear selection</Button>
      <span className="text-sm text-ink-muted" aria-live="polite">{selected.length} selected</span>
    </div>
    <ul className="grid max-h-64 gap-2 overflow-y-auto rounded-control border border-line p-3 sm:grid-cols-2">
      {projects.map((project) => <li key={project.id}>
        <label className="flex min-h-11 items-start gap-3 rounded-control px-2 py-2 text-sm hover:bg-surface-alt">
          <Checkbox checked={selected.includes(project.id)} onChange={(event) => toggle(project.id, event.target.checked)} />
          <span><span className="font-semibold">{project.title}</span><span className="block text-xs text-ink-muted">{project.showOnTrackRecord ? "On Track Record" : "Hidden"} · {project.showClientName ? "Client name public" : "Client name private"}</span></span>
        </label>
      </li>)}
    </ul>
    <div className="flex flex-wrap gap-2">
      <Button type="button" size="sm" variant="secondary" disabled={busy || selected.length === 0} onClick={() => void run("SHOW")}>Show selected</Button>
      <Button type="button" size="sm" variant="outline-on-light" disabled={busy || selected.length === 0} onClick={() => void run("HIDE")}>Hide selected</Button>
      <Button type="button" size="sm" variant="outline-on-light" disabled={busy || selected.length === 0 || !permissionConfirmed} onClick={() => void run("SHOW_CLIENT_NAMES")}>Show selected client names</Button>
    </div>
    <label className="flex items-start gap-3 text-sm"><Checkbox checked={permissionConfirmed} onChange={(event) => setPermissionConfirmed(event.target.checked)} /><span>I confirm that clients represented by the selected projects have given permission to publish their names.</span></label>
    <p className="min-h-5 text-sm text-ink-muted" role="status">{message}</p>
  </section>;
}
