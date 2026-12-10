import { describe, expect, it } from "vitest";
import { assertDestructiveDatabaseTarget, databaseHost, maskDatabaseHost } from "@/lib/db/safety";

describe("database target safety", () => {
  it("masks hostnames without exposing a full connection string", () => {
    const url = "postgresql://private-user:private-password@ep-cool-neon.us-east-2.aws.neon.tech/db?sslmode=require";
    const output = `Database host: ${maskDatabaseHost(databaseHost(url))}`;
    expect(output).toBe("Database host: ep***ch");
    expect(output).not.toContain("private-user");
    expect(output).not.toContain("private-password");
    expect(output).not.toContain(url);
  });
  it("requires confirmation before destructive operations on a remote host", () => {
    expect(() => assertDestructiveDatabaseTarget("postgres://user:secret@remote.example.com/db", false)).toThrow("remote database host");
    expect(() => assertDestructiveDatabaseTarget("postgres://user:secret@localhost/db", false)).not.toThrow();
  });
});
