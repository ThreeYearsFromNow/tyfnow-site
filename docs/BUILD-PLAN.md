# Build plan

Each stage starts only after Sherry's yes. Each task ends in a pull request that Sherry merges. "Done means" is the test for closing a task.

Status key: ✅ done · 🔄 in progress · ⏳ waiting on Sherry · ⬜ not started

## Stage 0 · Discovery ✅
Crawl, DNS and mail records, free tiers, one-page plan. Output: `stage-0-plan.md` and `stage-0-site-inventory.md` in the project files.

## Stage 1 · Foundation 🔄
| # | Task | Done means |
|---|---|---|
| 1.1 | Replace the old static site with an Astro scaffold | Old files gone from `main` (kept on branch `archive/static-site-2026-10`); `npm run build` passes |
| 1.2 | Rules, plan, log | `CLAUDE.md`, this file and `docs/LOG.md` exist and match the brief |
| 1.3 | Headers, redirects, Cloudflare config as files | `public/_headers`, `public/_redirects`, `wrangler.jsonc`; header check passes on the local Cloudflare server |
| 1.4 | Content as data, base layout, tokens | Site facts and homepage copy in `src/content`; header and footer read from data |
| 1.5 | CI on every pull request | Build, tests, link check, headers, accessibility, Lighthouse budget, secret scan, dependency audit all run and pass |
| 1.6 | Dependabot and weekly live check | `.github/dependabot.yml`; weekly workflow reports and never changes anything |
| 1.7 | Connect Cloudflare ⏳ | Sherry connects the repo in Cloudflare Workers; a pull request shows a preview link; the preview sends `X-Robots-Tag: noindex` |

## Stage 2 · Homepage and shared components ✅
| # | Task | Done means |
|---|---|---|
| 2.1 | Typed TYF + NOW logo in code | Matches the logo chat; stops for reduced motion; no GIF |
| 2.2 | Typed intro v2 | Plays once, rests on "story", Skip intro works by keyboard, reduced motion shows the last frame, no layout shift |
| 2.3 | Sections as components | Hero, contact-sheet tile grid, three-column statement, cards, big statement, closing card, footer: each one component, copy from `home.json` |
| 2.4 | Homepage on the preview | Matches Doc B at 1280 and 1680; Sherry signs off on the preview |

## Stage 3 · Work ⬜
| # | Task | Done means |
|---|---|---|
| 3.1 | Images pulled and optimised | Every kept image at the largest size held, converted to AVIF/WebP with responsive sizes and real alt text |
| 3.2 | Work index and case study designed on the canvas | Sherry approves the canvas |
| 3.3 | Case study template | Client, brief, what we did, result as text; gallery order kept; video loads only on play |
| 3.4 | Existing case studies migrated | Copy word for word, minus named contractors; American Express pages removed (301s in place) |
| 3.5 | New: PMKS and The Badge Scanner | Content from Sherry; featured at the top with Conference Badges |

## Stage 4 · Services, About, Contact ⬜
Contact form with Turnstile and server-side checks, sends to team@ through Resend, keeps nothing; mailto fallback.

## Stage 5 · Blog and legal pages ⬜
Three posts migrated; Article structured data. Privacy, cookies and terms rewritten with the company facts and the consent set-up.

## Stage 6 · Data and visitor behaviour ⬜
Event list and UTM naming scheme approved first. Cloudflare Web Analytics (no cookies); consent banner (Reject as easy as Accept, off until accepted, changeable from the footer); PostHog EU after consent with every field masked.

## Stage 7 · Search, AI answers and sharing ⬜
Structured data (Organization, WebSite, CreativeWork, BreadcrumbList, Article), llms.txt, a generated share image for every page, Core Web Vitals green on mobile.

## Stage 8 · Mobile pass ⬜

## Stage 9 · Launch (Sherry's go at each step) ⬜
1. Site checked on the Cloudflare preview address.
2. DNS moved to Cloudflare with the five mail records copied exactly (see Stage 0 plan); Sherry makes the change.
3. Redirects and headers checked live; `launched: true`.
4. Search Console and Bing verified, sitemap submitted, old URLs checked for 301s.
5. Squarespace cancelled only after Sherry confirms. Archive first.
