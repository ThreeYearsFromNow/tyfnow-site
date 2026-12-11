# Log

Newest first. Rough hours per stage.

## 2026-12-08 · Stage 1 · foundation (about 1.5 h)
- Replaced the October static site with an Astro 7 scaffold on branch `stage-1-foundation`. Old site kept on branch `archive/static-site-2026-10`.
- Added CLAUDE.md, BUILD-PLAN.md, this log.
- Headers, redirects and Cloudflare config as files. Strict CSP with no inline code. Previews and pre-launch builds are noindex three ways (meta, robots.txt, X-Robots-Tag).
- Site facts and locked homepage copy as JSON. Placeholder homepage shows the hero only.
- CI: audit, build, tests, link check, header and redirect check on a local Cloudflare server, pa11y (WCAG 2.1 AA), Lighthouse mobile budget, secret scan. Dependabot weekly; weekly live check.
- Checked locally: build, 22 tests, links, headers and redirects, pa11y 0 errors, Lighthouse budget met (SEO is only a warning on noindex builds).

## 2026-12-08 · Stage 0 · discovery (about 1 h)
- Crawled the Squarespace site (41 sitemap URLs), recorded DNS and mail, checked free tiers, wrote the plan.
- Decisions from Sherry: reuse this repo; no American Express; no named contractors; orphan pages 301 to /work; PMKS is one client; PostHog EU after consent; legal pages rebuilt.
- 8 Dec 2026: Cloudflare Workers Builds connected (GitHub app given access to tyfnow-site). The dashboard's preview deploy command is `npx wrangler preview`, which needs a `previews` block in wrangler.jsonc; added. Preview links follow `<branch>-tyfnow-website.team-79e.workers.dev` and serve noindex. Roughly 0.5h.
- 8 Dec 2026, Stage 2: typed TYF NOW logo (CSS only, 0.12s a letter, two cursor blinks), typed intro v2 as the opening of the homepage (13s once-only timing, rests on "story", Skip intro and Enter the site jump to the hero), Doc B sections as components fed by home.json. Showreel shows only once `hero.video` is set; tile images come in Stage 3, and the /work/* tile links are in pending-pages.json until then. Local checks: tests, links, headers, pa11y all pass; CLS 0.003 at 1280 and 0.001 at 390. Roughly 1.5h.
- 8 Dec 2026, Stage 2 rework (Sherry's feedback): the intro is now a splash screen over the homepage instead of a section on it. It covers the screen on arrival at /, is skipped when coming from another page of the site, and is hidden without script. It types "Three years from now" and then three questions in turn: business (how it runs), brand (how it's seen), story (what you're proud to tell), ending with a question mark. The hero sits directly under the header. Splash and hero copy options are in /mnt/project-files/website-rebuild/stage-2-copy-options.md.
- 8 Dec 2026, Stage 2 feedback round 2: the splash keeps "How will your" on screen and retypes only the end (business run, brand be seen, story be felt), with brand and story highlighted. The hero is two sentences on two lines, full stops allowed there only, with a showreel frame on the right. "What we've made" is one row of three plus a See all the work link. Added CLAUDE.md, which was missing from the repo.
- 8 Dec 2026, Stage 2 feedback round 3: business is highlighted too, "Let's build something epic" is typed as the closing line, and Enter the site is the only button. Version B of the splash (stacked lines) is at /?splash=b for comparison.
- 8 Dec 2026, Stage 2: version A of the splash chosen and version B removed. The closing line is now "Let's make it epic".
- 8 Dec 2026: Netlify removed by Sherry (projects deleted, GitHub app uninstalled). Cloudflare Workers Builds is the only deploy path.
- 8 Dec 2026: homepage tweaks. Removed Get in touch from the nav and moved the links right. Hero line 2 now reads "We'll turn it into a brand." and the second link reads "See others' stories".
- 8 Dec 2026: the logo loops, in the header and on the splash: blinking cursor, then NOW deletes and retypes every 6 seconds.
- 8 Dec 2026: homepage brought up to the live site's scale. Content width 1214px (was 1120), hero h1 up to 56px, two lines, centred, with the Conference Badges before-and-after image full width under it (replaces the showreel frame; it links to the case study). Body text 18px, work tiles 436:384 like the live grid, header logo 32px type. The splash logo is now still; only the header logo moves. Roughly 0.5h.
- 9 Dec 2026: saved headline back (Operate like a business. / Show up like a brand.), filmic sub-line, hero button removed, splash rewritten as "What is your business / brand / story becoming?" closing "Let's go and see", TYFNOW tags off the thumbnails. Options in /mnt/project-files/website-rebuild/splash-and-hero-copy-v2.md. Roughly 0.5h.
- 9 Dec 2026: splash back to the run / be seen / unfold version; hero sub-line without film wording; hero button Let's build something epic; work section intro line. Roughly 0.3h.
- 9 Dec 2026: hero sub-line split over two lines on desktop, hero button removed. 0.1h.
- 9 Dec 2026: Conference Badges before/after image from Sherry in the hero (2400px WebP, 32 KB; original PNG kept in assets-source/, not served). 0.1h.
- 9 Dec 2026, Stage 3 (branch stage-3-inner-pages): Work, Services, About us and Contact us built from the approved boards. Shared PageHero, PageCta, ContactForm and Hl components; copy in src/content/pages/*.json. Work tiles are image and name only; the "Before TYFNOW" tag is gone from the homepage tiles. Image slots, client logos and two Services accordion panels are placeholders until assets and copy arrive. The forms render but do not send yet (Stage 4: Turnstile, server checks, Resend, nothing stored). Inner-page body 17px on phones; the phone nav keeps Contact us on one line. Tests pass. Roughly 1h.

- 11 Dec 2026: homepage hero mirrors live: The Badge Scanner app before/after image (16px corners, alt text, link, caption) and the live sub-line. ~0.5h.
