import { spawnSync } from "node:child_process";

const nextExecutable = process.platform === "win32" ? "next.cmd" : "next";
const result = spawnSync(nextExecutable, ["build", "--webpack"], {
  stdio: "inherit",
  env: { ...process.env, ANALYZE: "true" },
  shell: process.platform === "win32",
});

if (result.error) throw result.error;
process.exit(result.status ?? 1);
