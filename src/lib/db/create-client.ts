import { PrismaNeon } from "@prisma/adapter-neon";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import { PrismaClient } from "../../generated/prisma/client.ts";
import { getEnv, selectedDatabaseDriver } from "../env.ts";
import { attachPoolErrorHandler, normalizeDatabaseError } from "./errors.ts";
import { databaseHost, isLocalDatabaseHost, maskDatabaseHost } from "./safety.ts";

export type DatabaseDriver = "pg" | "neon";
export type ClientResources = { client: PrismaClient; close: () => Promise<void> };

/** Create a Node-only Prisma client and its owned transport resources. */
export function createDatabaseClient(options: { driver?: DatabaseDriver; databaseUrl?: string; announceTarget?: boolean } = {}): ClientResources {
  const environment = getEnv();
  const databaseUrl = options.databaseUrl ?? environment.DATABASE_URL;
  if (!databaseUrl) throw new Error("DATABASE_URL is required to initialize Prisma.");
  const driver = options.driver ?? selectedDatabaseDriver(environment);
  if (options.announceTarget) {
    const host = databaseHost(databaseUrl);
    console.log(`Database target: ${isLocalDatabaseHost(host) ? "local" : "remote"} (${maskDatabaseHost(host)}).`);
  }
  const adapter = driver === "pg"
    ? (() => {
        const pool = new Pool({ connectionString: databaseUrl, max: 5, connectionTimeoutMillis: 10_000, idleTimeoutMillis: 30_000, keepAlive: true });
        attachPoolErrorHandler(pool, (error) => console.error("Database pool idle connection error", normalizeDatabaseError(error).code));
        return new PrismaPg(pool);
      })()
    : new PrismaNeon({ connectionString: databaseUrl }, {
        onPoolError: (error) => console.error("Neon pool idle connection error", normalizeDatabaseError(error).code),
        onConnectionError: (error) => console.error("Neon connection error", normalizeDatabaseError(error).code),
      });

  const client = new PrismaClient({ adapter });
  return { client, close: () => client.$disconnect() };
}
