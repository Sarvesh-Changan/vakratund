import { prisma } from "@/lib/db/client";
import { logActivity } from "@/server/services/activity";
import type { z } from "zod";
import { trackRecordEntrySchema } from "@/lib/validation/track-record";

export type TrackRecordEntryInput = z.infer<typeof trackRecordEntrySchema>;

const entrySelect = {
  id: true,
  workDescription: true,
  scopeOfWork: true,
  clientName: true,
  showClientName: true,
  status: true,
  statusDetails: true,
  workGroup: true,
  sortOrder: true,
  isPublished: true,
} as const;

export function listTrackRecordEntries() {
  return prisma.trackRecordEntry.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }], select: entrySelect });
}

export function getTrackRecordEntry(id: string) {
  return prisma.trackRecordEntry.findUnique({ where: { id }, select: entrySelect });
}

export async function createTrackRecordEntry(input: TrackRecordEntryInput, userId: string) {
  const row = await prisma.trackRecordEntry.create({
    data: {
      workDescription: input.workDescription,
      scopeOfWork: input.scopeOfWork,
      clientName: input.clientName || null,
      showClientName: input.showClientName,
      status: input.status,
      statusDetails: input.statusDetails || null,
      workGroup: input.workGroup,
      sortOrder: input.sortOrder,
    },
    select: entrySelect,
  });
  await logActivity({ userId, action: "trackRecord.create", entityType: "TrackRecordEntry", entityId: row.id, summary: "Created a track record entry" });
  return row;
}

export async function updateTrackRecordEntry(id: string, input: TrackRecordEntryInput, userId: string) {
  const row = await prisma.trackRecordEntry.update({
    where: { id },
    data: {
      workDescription: input.workDescription,
      scopeOfWork: input.scopeOfWork,
      clientName: input.clientName || null,
      showClientName: input.showClientName,
      status: input.status,
      statusDetails: input.statusDetails || null,
      workGroup: input.workGroup,
      sortOrder: input.sortOrder,
    },
    select: entrySelect,
  });
  await logActivity({ userId, action: "trackRecord.update", entityType: "TrackRecordEntry", entityId: row.id, summary: "Updated a track record entry" });
  return row;
}

export async function setTrackRecordEntryPublished(id: string, published: boolean, userId: string) {
  const row = await prisma.trackRecordEntry.update({ where: { id }, data: { isPublished: published }, select: entrySelect });
  await logActivity({ userId, action: published ? "trackRecord.publish" : "trackRecord.unpublish", entityType: "TrackRecordEntry", entityId: row.id, summary: `${published ? "Published" : "Unpublished"} a track record entry` });
  return row;
}

export async function deleteTrackRecordEntry(id: string, userId: string) {
  const row = await prisma.trackRecordEntry.delete({ where: { id }, select: { id: true } });
  await logActivity({ userId, action: "trackRecord.delete", entityType: "TrackRecordEntry", entityId: row.id, summary: "Deleted a track record entry" });
  return row;
}
