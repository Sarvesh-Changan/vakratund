import { describe, expect, it } from "vitest";
import { calculateTrackRecordKpis, toTrackRecordProject, type TrackRecordProjectInput } from "@/lib/track-record";

const fixture = (overrides: Partial<TrackRecordProjectInput> = {}): TrackRecordProjectInput => ({
  id: "project-1", slug: "residential-building", title: "Residential building", summary: "A residential building in Thane.",
  clientName: "Private Society Name", showClientName: false, locationText: "Thane (W)", areaSqft: 15000, floorsText: "Ground + 5 upper floors",
  scopeText: "PMC & Turnkey", year: null, periodLabel: null, status: "COMPLETED", progressPct: null, workGroup: "TURNKEY_PMC", trackRecordOrder: 0, cover: null,
  ...overrides,
});

describe("track record privacy and KPIs", () => {
  it("omits a private client name from the public record object", () => {
    const output = JSON.stringify(toTrackRecordProject(fixture()));
    expect(output).not.toContain("Private Society Name");
    expect(output).toContain("Residential building, Thane (W)");
  });

  it("includes a client name only after explicit project permission", () => {
    expect(toTrackRecordProject(fixture({ showClientName: true })).clientName).toBe("Private Society Name");
  });

  it("computes area and status counts from track record projects", () => {
    expect(calculateTrackRecordKpis([
      fixture(),
      fixture({ id: "project-2", areaSqft: 25000 }),
      fixture({ id: "project-3", areaSqft: 17000, status: "ONGOING", workGroup: "TURNKEY_PMC" }),
      fixture({ id: "project-4", areaSqft: null, workGroup: "REPAIR_RESTORATION" }),
    ])).toEqual({ worksListed: 4, totalBuiltUpSqft: 57000, repairAuditsCompleted: 1, worksInProgress: 1 });
  });
});
