CREATE TYPE "ProjectWorkGroup" AS ENUM ('TURNKEY_PMC', 'REPAIR_RESTORATION', 'OTHER');

ALTER TABLE "Project"
  ADD COLUMN "workGroup" "ProjectWorkGroup" NOT NULL DEFAULT 'OTHER',
  ADD COLUMN "periodLabel" TEXT,
  ADD COLUMN "showOnTrackRecord" BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN "trackRecordOrder" INTEGER NOT NULL DEFAULT 0;

ALTER TABLE "SiteSetting"
  ADD COLUMN "companyProfileUrl" TEXT;

CREATE INDEX "Project_showOnTrackRecord_workGroup_trackRecordOrder_idx"
  ON "Project"("showOnTrackRecord", "workGroup", "trackRecordOrder");
