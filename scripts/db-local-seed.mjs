import { spawnSync } from "node:child_process";

const localUrl = "postgresql://vakratund_local:vakratund_local_only@localhost:5432/vakratund_dev?sslmode=disable";
const command = process.platform === "win32" ? "node.exe" : "node";
const result = spawnSync(command, ["--no-warnings=ExperimentalWarning", "--experimental-strip-types", "prisma/seed.ts"], { stdio: "inherit", shell: false, env: { ...process.env, DATABASE_URL: localUrl, DIRECT_URL: localUrl, DB_DRIVER: "pg" } });
process.exit(result.status ?? 1);
