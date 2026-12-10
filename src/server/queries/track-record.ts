import "server-only";

import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/db/client";
import { retryRead } from "@/lib/db/errors";
import { toPublicTrackRecordEntry, type PublicTrackRecordEntry } from "@/lib/track-record";

async function readTrackRecordEntries(): Promise<PublicTrackRecordEntry[]> {
  const rows = await retryRead(() => prisma.trackRecordEntry.findMany({
    where: { isPublished: true },
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    select: {
      id: true,
      workDescription: true,
      scopeOfWork: true,
      clientName: true,
      showClientName: true,
      status: true,
      statusDetails: true,
      workGroup: true,
      sortOrder: true,
    },
  }));
  return rows.map(toPublicTrackRecordEntry);
}

export const getTrackRecordEntries = unstable_cache(readTrackRecordEntries, ["track-record-entries"], {
  tags: ["trackRecord"],
  revalidate: 3600,
});
