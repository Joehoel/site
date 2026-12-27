import { spawn } from "node:child_process";
import { existsSync, statSync } from "node:fs";
import { resolve } from "node:path";

// A production env can set NITRO_PRESET or SERVER_PRESET. The Nuxt CLI copies
// those over nuxt.config, so the build writes `.output` instead of the Vercel
// Build Output API and the deploy fails. Pin the preset for this process.
process.env.NITRO_PRESET = "vercel";
delete process.env.SERVER_PRESET;

// Run this with Node, not Bun: under Bun, Nuxt Content bundles `bun:sqlite`, which crashes
// the Node functions on startup. Node must be 24.24.0 or newer: older undici versions can
// crash the prerender (CVE-2026-141997).
console.log(`Building with Node ${process.version} (undici ${process.versions.undici})`);
if (process.versions.bun) {
  console.error("Run this script with Node, not Bun.");
  process.exit(1);
}

const nuxt = resolve("node_modules/nuxt/bin/nuxt.mjs");
const child = spawn(process.execPath, [nuxt, "build", "--preset", "vercel"], {
  stdio: "inherit",
  env: process.env,
});
const code = await new Promise((done, fail) => {
  child.on("error", fail);
  child.on("exit", done);
});
if (code !== 0) process.exit(code ?? 1);

const config = ".vercel/output/config.json";
if (!existsSync(config) || statSync(config).size === 0) {
  console.error(
    "nuxt build finished without .vercel/output/config.json. Vercel then looks for dist and fails the deployment.",
  );
  process.exit(1);
}
