"use client";

import Link from "next/link";
import { deleteTrackRecordEntry, toggleTrackRecordEntry } from "@/app/(admin)/admin/(protected)/track-record/actions";
import { ConfirmDialog } from "@/components/admin/confirm-dialog";
import { Button } from "@/components/ui";

export function TrackRecordEntryActions({ entry }: { entry: { id: string; isPublished: boolean; workDescription: string } }) {
  async function remove() {
    const formData = new FormData();
    formData.set("id", entry.id);
    await deleteTrackRecordEntry(formData);
  }

  return <div className="flex flex-wrap gap-2">
    <Link href={`/admin/track-record/${entry.id}/edit`}><Button type="button" size="sm" variant="secondary">Edit</Button></Link>
    <form action={toggleTrackRecordEntry}><input type="hidden" name="id" value={entry.id} /><input type="hidden" name="published" value={String(!entry.isPublished)} /><Button type="submit" size="sm" variant="secondary">{entry.isPublished ? "Unpublish" : "Publish"}</Button></form>
    <ConfirmDialog title="Delete this Track Record entry?" description="This removes the text-only entry from the Track Record." confirmLabel="Delete entry" onConfirm={remove}><Button type="button" size="sm" variant="ghost" className="text-danger">Delete</Button></ConfirmDialog>
  </div>;
}
