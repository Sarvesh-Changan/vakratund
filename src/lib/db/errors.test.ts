import { describe, expect, it, vi } from "vitest";
import { attachPoolErrorHandler, isTransientDatabaseError, normalizeDatabaseError, retryRead } from "@/lib/db/errors";

describe("database transport errors", () => {
  it("normalizes an ErrorEvent-like object and preserves its message", () => {
    const error = normalizeDatabaseError({ name: "ErrorEvent", message: "Received network error or non-101 status code." });
    expect(error).toBeInstanceOf(Error);
    expect(error.message).toContain("non-101");
    expect(error.code).toBe("WEBSOCKET_UPGRADE_FAILED");
  });

  it("retries a transient read and succeeds after two failures", async () => {
    const operation = vi.fn().mockRejectedValueOnce(Object.assign(new Error("connection reset"), { code: "ECONNRESET" })).mockRejectedValueOnce(Object.assign(new Error("connection reset"), { code: "ECONNRESET" })).mockResolvedValue("ok");
    await expect(retryRead(operation, { delay: async () => undefined })).resolves.toBe("ok");
    expect(operation).toHaveBeenCalledTimes(3);
  });

  it("gives up after three attempts", async () => {
    const operation = vi.fn().mockRejectedValue(Object.assign(new Error("timeout"), { code: "ETIMEDOUT" }));
    await expect(retryRead(operation, { delay: async () => undefined })).rejects.toThrow("timeout");
    expect(operation).toHaveBeenCalledTimes(3);
  });

  it("does not classify non-transient errors for retry", () => {
    expect(isTransientDatabaseError(new Error("validation error"))).toBe(false);
  });

  it("handles idle pool error events without throwing", () => {
    let listener: ((error: Error) => void) | undefined;
    const pool = { on: (_event: "error", callback: (error: Error) => void) => { listener = callback; } };
    attachPoolErrorHandler(pool, () => { throw new Error("logger failure"); });
    expect(() => listener?.(new Error("socket reset"))).not.toThrow();
  });
});
