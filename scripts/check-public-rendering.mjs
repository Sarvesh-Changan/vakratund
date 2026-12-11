import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const manifestPath = resolve(process.cwd(), ".next", "prerender-manifest.json");
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
const prerendered = new Set([
  ...Object.keys(manifest.routes ?? {}),
  ...Object.keys(manifest.dynamicRoutes ?? {}),
]);
const requiredRoutes = [
  "/",
  "/about",
  "/services",
  "/services/[slug]",
  "/projects",
  "/projects/[slug]",
  "/estimate",
  "/faqs",
  "/testimonials",
];
const missingRoutes = requiredRoutes.filter((route) => !prerendered.has(route));

if (missingRoutes.length > 0) {
  console.error(`Expected public routes to be prerendered, but they were missing: ${missingRoutes.join(", ")}`);
  process.exitCode = 1;
} else {
  console.info(`Verified ${requiredRoutes.length} public routes are statically rendered or ISR-backed.`);
}
