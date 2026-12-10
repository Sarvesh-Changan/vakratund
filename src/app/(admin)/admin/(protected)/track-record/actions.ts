"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requirePermission } from "@/lib/auth/session";
import { trackRecordEntryIdSchema, trackRecordEntrySchema } from "@/lib/validation/track-record";
import { createTrackRecordEntry as createEntry, deleteTrackRecordEntry as deleteEntry, setTrackRecordEntryPublished, updateTrackRecordEntry as updateEntry } from "@/server/services/track-record";

function parseEntry(formData: FormData) {
  return trackRecordEntrySchema.safeParse({
    workDescription: formData.get("workDescription"),
    scopeOfWork: formData.get("scopeOfWork"),
    clientName: formData.get("clientName") ?? "",
    showClientName: formData.get("showClientName") === "on",
    permissionConfirmed: formData.get("permissionConfirmed") === "on",
    status: formData.get("status"),
    statusDetails: formData.get("statusDetails") ?? "",
    workGroup: formData.get("workGroup"),
    sortOrder: Number(formData.get("sortOrder")),
  });
}

function refreshTrackRecord() {
  updateTag("trackRecord");
  revalidatePath("/track-record");
  revalidatePath("/admin/track-record");
}

export async function createTrackRecordEntry(formData: FormData): Promise<void> {
  const session = await requirePermission("content:write");
  const parsed = parseEntry(formData);
  if (!parsed.success) redirect("/admin/track-record/new?error=invalid");
  try {
    await createEntry(parsed.data, session.user.id);
    refreshTrackRecord();
  } catch {
    redirect("/admin/track-record/new?error=save");
  }
  redirect("/admin/track-record");
}

export async function updateTrackRecordEntry(formData: FormData): Promise<void> {
  const session = await requirePermission("content:write");
  const id = trackRecordEntryIdSchema.safeParse({ id: formData.get("id") });
  if (!id.success) redirect("/admin/track-record?error=not-found");
  const parsed = parseEntry(formData);
  if (!parsed.success) redirect(`/admin/track-record/${id.data.id}/edit?error=invalid`);
  try {
    await updateEntry(id.data.id, parsed.data, session.user.id);
    refreshTrackRecord();
  } catch {
    redirect(`/admin/track-record/${id.data.id}/edit?error=save`);
  }
  redirect("/admin/track-record");
}

export async function toggleTrackRecordEntry(formData: FormData): Promise<void> {
  const session = await requirePermission("content:write");
  const parsed = trackRecordEntryIdSchema.extend({ published: z.boolean() }).safeParse({
    id: formData.get("id"),
    published: formData.get("published") === "true",
  });
  if (!parsed.success) redirect("/admin/track-record?error=invalid");
  try {
    await setTrackRecordEntryPublished(parsed.data.id, parsed.data.published, session.user.id);
    refreshTrackRecord();
  } catch {
    redirect("/admin/track-record?error=save");
  }
  redirect("/admin/track-record");
}

export async function deleteTrackRecordEntry(formData: FormData): Promise<void> {
  const session = await requirePermission("content:write");
  const parsed = trackRecordEntryIdSchema.safeParse({ id: formData.get("id") });
  if (!parsed.success) redirect("/admin/track-record?error=invalid");
  try {
    await deleteEntry(parsed.data.id, session.user.id);
    refreshTrackRecord();
  } catch {
    redirect("/admin/track-record?error=save");
  }
  redirect("/admin/track-record");
}
