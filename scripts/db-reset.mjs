import { spawnSync } from "node:child_process";
import { loadStandaloneEnv } from "../src/lib/standalone-env.ts";
import { assertDestructiveDatabaseTarget, databaseHost, isLocalDatabaseHost, maskDatabaseHost } from "../src/lib/db/safety.ts";

if (process.env.NODE_ENV === "production") {
  console.error("Refusing to reset the database when NODE_ENV=production.");
  process.exit(1);
}

const command = process.platform === "win32" ? "npx.cmd" : "npx";
const loaded = loadStandaloneEnv();
const url = loaded.environment.DIRECT_URL || loaded.environment.DATABASE_URL;
if (!url) {
  console.error("Refusing reset: DATABASE_URL or DIRECT_URL is missing.");
  process.exit(1);
}
try { assertDestructiveDatabaseTarget(url, process.argv.includes("--confirm-remote")); }
catch (error) { console.error(error instanceof Error ? error.message : "Refusing destructive operation."); process.exit(1); }
console.log(`About to reset ${isLocalDatabaseHost(databaseHost(url)) ? "local" : "remote"} database (${maskDatabaseHost(databaseHost(url))}).`);
const result = spawnSync(command, ["prisma", "migrate", "reset", "--force", "--skip-seed"], {
  stdio: "inherit",
  shell: false,
});

process.exit(result.status ?? 1);
