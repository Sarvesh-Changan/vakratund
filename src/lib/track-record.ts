export type TrackRecordWorkGroup = "TURNKEY_PMC" | "REPAIR_RESTORATION" | "OTHER";
export type TrackRecordStatus = "COMPLETED" | "ONGOING";

export type TrackRecordProjectInput = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  clientName: string | null;
  showClientName: boolean;
  locationText: string | null;
  areaSqft: number | null;
  floorsText: string | null;
  scopeText: string | null;
  year: number | null;
  periodLabel: string | null;
  status: TrackRecordStatus;
  progressPct: number | null;
  workGroup: TrackRecordWorkGroup;
  trackRecordOrder: number;
  cover: { url: string; alt: string; width: number | null; height: number | null } | null;
};

export type TrackRecordProject = Omit<TrackRecordProjectInput, "clientName" | "showClientName"> & {
  clientName?: string;
  publicLabel: string;
};

export type PublicTrackRecordEntry = {
  id: string;
  workDescription: string;
  scopeOfWork: string;
  clientName?: string;
  status: TrackRecordStatus;
  statusDetails: string | null;
  workGroup: TrackRecordWorkGroup;
  sortOrder: number;
};

export function toPublicTrackRecordEntry(entry: {
  id: string;
  workDescription: string;
  scopeOfWork: string;
  clientName: string | null;
  showClientName: boolean;
  status: TrackRecordStatus;
  statusDetails: string | null;
  workGroup: TrackRecordWorkGroup;
  sortOrder: number;
}): PublicTrackRecordEntry {
  const base = {
    id: entry.id,
    workDescription: entry.workDescription,
    scopeOfWork: entry.scopeOfWork,
    status: entry.status,
    statusDetails: entry.statusDetails,
    workGroup: entry.workGroup,
    sortOrder: entry.sortOrder,
  };
  return entry.showClientName && entry.clientName ? { ...base, clientName: entry.clientName } : base;
}

export function toTrackRecordProject(project: TrackRecordProjectInput): TrackRecordProject {
  const base = {
    id: project.id,
    slug: project.slug,
    title: project.title,
    summary: project.summary,
    locationText: project.locationText,
    areaSqft: project.areaSqft,
    floorsText: project.floorsText,
    scopeText: project.scopeText,
    year: project.year,
    periodLabel: project.periodLabel,
    status: project.status,
    progressPct: project.progressPct,
    workGroup: project.workGroup,
    trackRecordOrder: project.trackRecordOrder,
    cover: project.cover,
    publicLabel: [project.title, project.locationText].filter(Boolean).join(", "),
  };
  return project.showClientName && project.clientName ? { ...base, clientName: project.clientName } : base;
}

export function calculateTrackRecordKpis(projects: readonly Pick<TrackRecordProjectInput, "workGroup" | "areaSqft" | "status">[]) {
  const newBuilds = projects.filter((project) => project.workGroup === "TURNKEY_PMC");
  const totalArea = newBuilds.reduce((total, project) => total + (project.areaSqft ?? 0), 0);
  return {
    worksListed: projects.length,
    ...(newBuilds.some((project) => project.areaSqft !== null) ? { totalBuiltUpSqft: totalArea } : {}),
    repairAuditsCompleted: projects.filter((project) => project.workGroup === "REPAIR_RESTORATION" && project.status === "COMPLETED").length,
    worksInProgress: projects.filter((project) => project.status === "ONGOING").length,
  };
}
