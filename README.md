# threeyearsfromnow.com

Astro static site for Three Years From Now, deployed on Cloudflare Workers through Cloudflare's GitHub connection. Every pull request gets a preview link; previews are kept out of search.

- Rules: [CLAUDE.md](CLAUDE.md)
- Plan: [docs/BUILD-PLAN.md](docs/BUILD-PLAN.md)
- Log: [docs/LOG.md](docs/LOG.md)

```sh
npm ci
npm run dev          # local site
npm run build        # build to dist/
npm test             # page and config rules
npm run preview      # local Cloudflare server on :8787
```

The previous static site (October 2026) is kept on the branch `archive/static-site-2026-10`.
