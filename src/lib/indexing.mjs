import site from '../content/site.json' with { type: 'json' };

// A build may be indexed only when the site has launched (site.json) AND the
// build is the production branch. Cloudflare Workers Builds sets
// WORKERS_CI_BRANCH; pull request previews and local builds stay noindex.
export function isIndexable(env = process.env) {
  if (!site.launched) return false;
  return env.WORKERS_CI_BRANCH === 'main' || env.SITE_FORCE_INDEXABLE === 'true';
}
