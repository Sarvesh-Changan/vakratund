import { lookup } from "node:dns/promises";
import { Socket } from "node:net";
import { neon, Pool as NeonPool } from "@neondatabase/serverless";
import { createDatabaseClient } from "../src/lib/db/create-client.ts";
import { loadStandaloneEnv, validateStandaloneEnvironment } from "../src/lib/standalone-env.ts";
import { databaseHost, maskDatabaseHost } from "../src/lib/db/safety.ts";
import { selectedDatabaseDriver } from "../src/lib/env.ts";

const loaded = loadStandaloneEnv();
const validation = validateStandaloneEnvironment(loaded.environment);
if (!validation.success || !validation.data.DATABASE_URL) {
  console.error("Database check cannot run: DATABASE_URL is missing or environment validation failed.");
  process.exit(1);
}
const environment = validation.data;
const url = environment.DATABASE_URL;
if (!url) {
  console.error("Database check cannot run: DATABASE_URL is missing.");
  process.exit(1);
}
const host = databaseHost(url);
const shownHost = maskDatabaseHost(host);
let websocketFailed = false;
let tcpFailed = false;

async function check(name: string, operation: () => Promise<void>): Promise<boolean> {
  const start = performance.now();
  try {
    await operation();
    console.log(`PASS ${name} (${Math.round(performance.now() - start)} ms)`);
    return true;
  } catch (error) {
    const code = typeof error === "object" && error !== null && "code" in error && typeof error.code === "string" ? error.code : "FAILED";
    console.log(`FAIL ${name} (${Math.round(performance.now() - start)} ms; ${code})`);
    return false;
  }
}

async function tcpConnect(): Promise<void> {
  await new Promise<void>((resolve, reject) => {
    const socket = new Socket();
    socket.setTimeout(10_000);
    socket.once("connect", () => { socket.destroy(); resolve(); });
    socket.once("error", reject);
    socket.once("timeout", () => { socket.destroy(); reject(Object.assign(new Error("TCP timeout"), { code: "ETIMEDOUT" })); });
    socket.connect(5432, host);
  });
}

async function prismaCheck(driver: "pg" | "neon"): Promise<void> {
  const resources = createDatabaseClient({ driver, databaseUrl: url });
  try { await resources.client.$queryRaw`SELECT 1`; }
  finally { await resources.close(); }
}

console.log(`Database host: ${shownHost}`);
const a = await check("DNS A lookup", async () => { const result = await lookup(host, { family: 4 }); if (!result.address) throw new Error("No A record"); });
const aaaa = await check("DNS AAAA lookup", async () => { const result = await lookup(host, { family: 6 }); if (!result.address) throw new Error("No AAAA record"); });
tcpFailed = !await check("TCP connect to port 5432", tcpConnect);
await check("Neon HTTPS SELECT 1", async () => { await neon(url)`SELECT 1`; });
const wsOk = await check("Neon WebSocket handshake", async () => {
  const pool = new NeonPool({ connectionString: url, max: 1, connectionTimeoutMillis: 10_000 });
  pool.on("error", () => undefined);
  try { const client = await pool.connect(); client.release(); }
  finally { await pool.end(); }
});
websocketFailed = !wsOk;
const selected = selectedDatabaseDriver(environment);
await check(`Prisma SELECT 1 using selected driver (${selected})`, () => prismaCheck(selected));
const other = selected === "pg" ? "neon" : "pg";
await check(`Prisma SELECT 1 using other driver (${other})`, () => prismaCheck(other));

if (websocketFailed && !tcpFailed) console.log("Recommendation: WebSocket blocked on this network: use DB_DRIVER=pg.");
else if (tcpFailed && websocketFailed) console.log("Recommendation: both transports failed: use a local Postgres (see docs/RUNBOOK.md) and run npm run db:check again.");
else if (tcpFailed) console.log("Recommendation: TCP 5432 blocked: use DB_DRIVER=neon or a local Postgres (see docs/RUNBOOK.md).");
else if (!a && !aaaa) console.log("Recommendation: DNS lookup failed; check hotspot DNS, try another resolver or a VPN, then run npm run db:check again.");
else console.log(`Recommendation: both network transports passed. Keep DB_DRIVER=${selected} or compare the Prisma checks above.`);
