// Checks a running site: node scripts/smoke.mjs https://joelkuijper.me
// Covers what a green build can't show: the server function starts, and the static files are served.
const base = process.argv[2];
if (!base) throw new Error("Usage: node scripts/smoke.mjs <url>");

const ATTEMPTS = 4;
const RETRY_MS = 15_000;

const checks = [
  { path: "/", status: 200, body: "<h1" },
  { path: "/log", status: 200, body: "<h1" },
  { path: "/rss.xml", status: 200, body: "<item>" },
  { path: "/sitemap.xml", status: 200, body: "<loc>" },
  // These two run in the server function.
  { path: "/admin", status: 302, location: "/__nuxt_studio/auth/github" },
  { path: "/smoke-test-missing-page", status: 404 },
];

/** Returns what is wrong, or undefined when the page is as expected. */
async function problem({ path, status, body, location }) {
  try {
    const response = await fetch(new URL(path, base), {
      redirect: "manual",
      signal: AbortSignal.timeout(20_000),
    });
    if (response.status !== status) return `status ${response.status}, expected ${status}`;
    if (location && !response.headers.get("location")?.includes(location)) {
      return `redirects to ${response.headers.get("location")}, expected ${location}`;
    }
    if (body && !(await response.text()).includes(body)) return `body has no ${body}`;
  } catch (error) {
    return `request failed: ${error.cause?.code ?? error.message}`;
  }
}

let failing = checks;
for (let attempt = 1; ; attempt++) {
  const results = await Promise.all(
    failing.map(async (check) => ({ check, reason: await problem(check) })),
  );
  const failed = results.filter(({ reason }) => reason);
  if (failed.length === 0) break;
  if (attempt === ATTEMPTS) {
    for (const { check, reason } of failed) console.log(`- \`${check.path}\`: ${reason}`);
    process.exit(1);
  }
  failing = failed.map(({ check }) => check);
  await new Promise((done) => setTimeout(done, RETRY_MS));
}
console.log(`All ${checks.length} checks passed on ${base}`);
