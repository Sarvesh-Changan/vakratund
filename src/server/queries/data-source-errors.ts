import "server-only";
import { normalizeDatabaseError, isTransientDatabaseError } from "@/lib/db/errors";

type ErrorRecord = Record<string, unknown>;

const loggedQueryErrors = new WeakSet<object>();
const prismaMetaKeys = ["code", "column", "constraint", "database_error", "field_name", "modelName", "table"] as const;

function asRecord(value: unknown): ErrorRecord | null {
  return typeof value === "object" && value !== null ? value as ErrorRecord : null;
}

function readString(record: ErrorRecord, key: string): string | undefined {
  try {
    const value = record[key];
    return typeof value === "string" ? value : undefined;
  } catch {
    return undefined;
  }
}

function constructorName(value: unknown): string | undefined {
  const record = asRecord(value);
  try {
    const constructor = record?.constructor;
    return typeof constructor === "function" && typeof constructor.name === "string"
      ? constructor.name
      : undefined;
  } catch {
    return undefined;
  }
}

function redact(value: string): string {
  return value
    .replace(/(postgres(?:ql)?:\/\/)[^@\s/]+@/gi, "$1[redacted]@")
    .replace(/([?&](?:password|token|secret)=)[^&\s]+/gi, "$1[redacted]");
}

function describeError(error: unknown): ErrorRecord {
  const record = asRecord(error);
  if (!record) return { name: typeof error };

  const name = readString(record, "name") ?? constructorName(error) ?? "UnknownError";
  const type = readString(record, "type");
  const result: ErrorRecord = {
    name,
    ...(readString(record, "message") ? { message: redact(readString(record, "message")!) } : {}),
    ...(readString(record, "stack") ? { stack: redact(readString(record, "stack")!) } : {}),
    ...(readString(record, "code") ? { code: readString(record, "code") } : {}),
    ...(readString(record, "clientVersion") ? { clientVersion: readString(record, "clientVersion") } : {}),
    ...(type ? { eventType: type } : {}),
  };

  for (const key of ["defaultPrevented", "cancelable", "timeStamp"] as const) {
    const value = record[key];
    if (typeof value === "boolean" || typeof value === "number") result[key] = value;
  }

  const meta = asRecord(record.meta);
  if (meta) {
    const safeMeta = Object.fromEntries(
      prismaMetaKeys.flatMap((key) => {
        const value = meta[key];
        return typeof value === "string" || typeof value === "number" ? [[key, typeof value === "string" ? redact(value) : value]] : [];
      }),
    );
    if (Object.keys(safeMeta).length > 0) result.meta = safeMeta;
  }

  const cause = asRecord(record.cause);
  if (cause && cause !== record) result.cause = describeError(cause);
  const eventError = asRecord(record.error);
  if (eventError && eventError !== cause && eventError !== record) result.eventError = describeError(eventError);
  return result;
}

function categoryFor(error: unknown): string {
  if (isTransientDatabaseError(error) || (typeof error === "object" && error !== null && (error as { name?: unknown }).name === "ErrorEvent")) return "database_transport";
  const record = asRecord(error);
  const name = readString(record ?? {}, "name") ?? constructorName(error) ?? "";
  if (name.startsWith("Prisma") || name === "DriverAdapterError") return "prisma";
  if (readString(record ?? {}, "type") === "error" || name === "ErrorEvent") return "database_transport";
  return "query";
}

export function logPublicQueryFailure(
  operation: string,
  context: ErrorRecord,
  error: unknown,
): void {
  error = normalizeDatabaseError(error);
  if (typeof error === "object" && error !== null) loggedQueryErrors.add(error);
  console.error(JSON.stringify({ event: "public_data_query_failed", operation, category: categoryFor(error), context, error: describeError(error) }));
}

export function logPublicCacheFailure(
  operation: string,
  context: ErrorRecord,
  error: unknown,
): void {
  if (typeof error === "object" && error !== null && loggedQueryErrors.has(error)) return;
  console.error(JSON.stringify({ event: "public_data_cache_failed", operation, context, error: describeError(error) }));
}
