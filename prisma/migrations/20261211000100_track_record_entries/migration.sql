CREATE TABLE "TrackRecordEntry" (
  "id" TEXT NOT NULL,
  "workDescription" TEXT NOT NULL,
  "scopeOfWork" TEXT NOT NULL,
  "clientName" TEXT,
  "showClientName" BOOLEAN NOT NULL DEFAULT false,
  "status" "ProjectStatus" NOT NULL DEFAULT 'COMPLETED',
  "statusDetails" TEXT,
  "workGroup" "ProjectWorkGroup" NOT NULL DEFAULT 'OTHER',
  "sortOrder" INTEGER NOT NULL DEFAULT 0,
  "isPublished" BOOLEAN NOT NULL DEFAULT false,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "TrackRecordEntry_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "TrackRecordEntry_isPublished_workGroup_sortOrder_idx"
  ON "TrackRecordEntry"("isPublished", "workGroup", "sortOrder");
CREATE INDEX "TrackRecordEntry_status_idx"
  ON "TrackRecordEntry"("status");
