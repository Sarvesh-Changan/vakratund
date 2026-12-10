import "server-only";

import { createDatabaseClient } from "@/lib/db/create-client";
import type { PrismaClient } from "@/generated/prisma/client";

const globalForPrisma = globalThis as typeof globalThis & {
  prisma?: PrismaClient;
  prismaClose?: () => Promise<void>;
};

const resources = globalForPrisma.prisma
  ? { client: globalForPrisma.prisma, close: globalForPrisma.prismaClose ?? (async () => undefined) }
  : createDatabaseClient();
export const prisma = resources.client;
export const closeDatabase = resources.close;

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
  globalForPrisma.prismaClose = closeDatabase;
}
