type ErrorLike = { name?: unknown; message?: unknown; code?: unknown; error?: unknown; type?: unknown };

const transportCodes = new Set(["ECONNRESET", "ETIMEDOUT", "ENOTFOUND", "EAI_AGAIN", "ECONNREFUSED", "57P01", "08000", "08003", "08006", "08001", "08004"]);

export function attachPoolErrorHandler(pool: { on: (event: "error", listener: (error: Error) => void) => unknown }, handler: (error: Error) => void): void {
  pool.on("error", (error) => {
    try { handler(error); } catch { /* Driver event handlers must never throw into the process. */ }
  });
}

export function normalizeDatabaseError(value: unknown): Error & { code?: string } {
  if (value instanceof Error) return value as Error & { code?: string };
  const event = typeof value === "object" && value !== null ? value as ErrorLike : {};
  const nested = typeof event.error === "object" && event.error !== null ? event.error as ErrorLike : {};
  const message = typeof event.message === "string" ? event.message : typeof nested.message === "string" ? nested.message : "Database transport failed.";
  const rawCode = typeof event.code === "string" ? event.code : typeof nested.code === "string" ? nested.code : undefined;
  const error = new Error(message) as Error & { code?: string };
  error.name = "DatabaseTransportError";
  error.code = rawCode ?? (message.toLowerCase().includes("101") || message.toLowerCase().includes("websocket") ? "WEBSOCKET_UPGRADE_FAILED" : "DATABASE_TRANSPORT_ERROR");
  return error;
}

export function isTransientDatabaseError(error: unknown): boolean {
  const normalized = normalizeDatabaseError(error);
  if (normalized.code && (transportCodes.has(normalized.code) || normalized.code.startsWith("08"))) return true;
  return /network error|non-101|websocket|connection (?:reset|refused|closed|terminated)|timeout|temporarily unavailable/i.test(normalized.message);
}

export async function retryRead<T>(operation: () => Promise<T>, options: { attempts?: number; delay?: (attempt: number) => Promise<void> } = {}): Promise<T> {
  const attempts = options.attempts ?? 3;
  for (let attempt = 1; ; attempt++) {
    try { return await operation(); }
    catch (cause) {
      if (attempt >= attempts || !isTransientDatabaseError(cause)) throw normalizeDatabaseError(cause);
      const base = 100 * (2 ** (attempt - 1));
      await (options.delay?.(attempt) ?? new Promise((resolve) => setTimeout(resolve, base + Math.random() * base)));
    }
  }
}
