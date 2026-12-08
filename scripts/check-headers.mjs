// Fetches pages from a running server (local `wrangler dev` in CI, the live
// site in the weekly check) and confirms the security headers, redirects and
// 404 behave. Usage: node scripts/check-headers.mjs <base-url>
const base = (process.argv[2] || 'http://localhost:8787').replace(/\/$/, '');
const required = ['strict-transport-security', 'content-security-policy', 'x-frame-options', 'x-content-type-options', 'referrer-policy', 'permissions-policy'];
const problems = [];

async function get(path, opts = {}) {
  return fetch(base + path, { redirect: 'manual', ...opts });
}

for (const path of ['/', '/404-check-' + Date.now()]) {
  const res = await get(path);
  for (const h of required) if (!res.headers.get(h)) problems.push(`${path}: missing ${h}`);
  if (path !== '/' && res.status !== 404) problems.push(`${path}: expected 404, got ${res.status}`);
}

const redirects = { '/home': '/', '/portfolio/tt': '/work/todaytixgroup', '/work/amex': '/work' };
for (const [from, to] of Object.entries(redirects)) {
  const res = await get(from);
  const loc = res.headers.get('location') || '';
  if (res.status !== 301 || !loc.replace(base, '').replace(/^https?:\/\/[^/]+/, '').startsWith(to)) {
    problems.push(`${from}: expected 301 to ${to}, got ${res.status} ${loc}`);
  }
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`headers, redirects and 404 OK on ${base}`);
