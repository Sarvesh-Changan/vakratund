import { spawnSync } from "node:child_process";

const localUrl = "postgresql://vakratund_local:vakratund_local_only@localhost:5432/vakratund_dev?sslmode=disable";
const command = process.platform === "win32" ? "npx.cmd" : "npx";
const result = spawnSync(command, ["prisma", "migrate", "deploy"], { stdio: "inherit", shell: false, env: { ...process.env, DIRECT_URL: localUrl } });
process.exit(result.status ?? 1);
