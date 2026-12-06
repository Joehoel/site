import { spawn } from "node:child_process";
import { existsSync, statSync } from "node:fs";
import { resolve } from "node:path";

// A production env can set NITRO_PRESET or SERVER_PRESET. The Nuxt CLI copies
// those over nuxt.config, so the build writes `.output` instead of the Vercel
// Build Output API and the deploy fails. Pin the preset for this process.
process.env.NITRO_PRESET = "vercel";
delete process.env.SERVER_PRESET;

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
