import { z } from "zod";

const text = (max: number) => z.string().trim().min(1).max(max).refine((value) => !/[<>]/.test(value), "HTML is not allowed.");
const optionalText = (max: number) => z.string().trim().max(max).refine((value) => !/[<>]/.test(value), "HTML is not allowed.").optional().or(z.literal(""));

export const trackRecordEntrySchema = z.object({
  workDescription: text(600),
  scopeOfWork: text(300),
  clientName: optionalText(200),
  showClientName: z.boolean(),
  permissionConfirmed: z.boolean(),
  status: z.enum(["COMPLETED", "ONGOING"]),
  statusDetails: optionalText(100),
  workGroup: z.enum(["TURNKEY_PMC", "REPAIR_RESTORATION", "OTHER"]),
  sortOrder: z.number().int().min(0).max(100_000),
}).strict().superRefine((entry, context) => {
  if (entry.showClientName && !entry.permissionConfirmed) {
    context.addIssue({ code: "custom", path: ["permissionConfirmed"], message: "Confirm client permission before showing their name." });
  }
  if (entry.showClientName && !entry.clientName) {
    context.addIssue({ code: "custom", path: ["clientName"], message: "Enter a client name before making it public." });
  }
});

const trackRecordEntryId = z.string().min(1).max(64).regex(/^[A-Za-z0-9_-]+$/, "Invalid Track Record entry ID.");
export const trackRecordEntryIdSchema = z.object({ id: trackRecordEntryId }).strict();
