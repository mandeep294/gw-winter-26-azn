# Journal — myAstraZeneca Switzerland replica

## extract — 15-page live capture, brand surface, design seed (2026-12-10)

extract --prep complete
=======================

Inventory:    15 pages crawled (plan scope, `--pages-file`; no discovery)
Provenance:   15/15 live (every page has Playwright evidence, waitMode medium, waitMs 2500, httpStatus 200)
Page types:   landing 1 · listing 1 · form 1 · article 11 · unique 1

Module candidates: 7 (stardust/migration.json) — page-hero 14 · feature-card-trio 12 · media-text-row 31 ·
  product-info-cta-band 11 · references 11 · social-actions 12 · approval-code 13

Typed slots:  filled per page-type (current/pages/<slug>.json § slots)
Capture gaps: uncaptured first-level targets: none (no locale root in the plan scope)

Notes:
- First crawl kept the CookieReports banner + 70 % white overlay; re-crawled with `--consent-overlays` (visionCheck: recaptured ×14).
- `onkologie/haematologie.html` serves the site's German "Error 404" page with HTTP 200 (visionCheck: suspect). The live nav links
  `onkologie/hematology.html`, which is outside the fixed plan scope; the page is migrated as served (type `unique`).
- Content model: contentMaxWidth 1180 px, shell fluid (stardust/replica/sizing.json, consistent across the 5 archetypes).
- Font files (Lexia, Inter-*) not in the captures — resolved from the source CSS at recreation.
- Martech evidence: CookieReports CMP (policy.cookiereports.com) + Tealium utag (tags.tiqcdn.com, script-injected; seen in rendered DOM only).

## preserve-direction — verbatim promotion, register, dynamic surface (2026-12-10)

- stardust/current/design/ → design/ byte for byte; root DESIGN.md / PRODUCT.md symlinks; design-validate exit 0; design files in .hlxignore.
- Register: R-01 deferred (Lexia proprietary face self-hosted; licensing hand-over). Otherwise pure replica.
- Source CSS (35 clientlib sheets) and font files (Lexia Rg woff, Inter Regular/Medium/Bold woff2, icomoon) harvested via the shared browser into stardust/current/assets/{css,fonts}/.
- Header contract recorded (root `.cmp-experiencefragment--customMenu`; 1 menu control at 1440).
- Dynamics: 18 findings → 11 curated rows, all dispositioned (stardust/dynamic-features.md + plan). Martech: contract with CookieReports CMP + Tealium route, every part disabled.

## source-fidelity-gate — landing archetype en-startseite-html (2026-12-10)

- 1440: pixel 0.04 %, Δh 0, content-diff 0 red / 0 nothing-lost, clipped 0, cap-probe PASS (2560). 360: pixel 0.01 %, Δh 0.
- Canon established: stardust/prototypes/canon.css + canon.js (tokens, self-hosted fonts, language bar, header + mega menu, footer, shared modules).
- Content root `.root > .cmp-container > .container.responsivegrid` (stardust/replica/notes.md).
- Motion: 5 observed / 5 implemented. Approved hands-off.
- Header parity: one 390 finding (source mobile toggle has no accessible name, so the comparer cannot pair it) is left OPEN for the owner
  (stardust/chrome/header-findings-for-owner.md); an agent never signs header-decisions.json.

## source-fidelity-gate — article archetype en-startseite-therapiegebiete-cvrm-diabetes-html (2026-12-10)

- 1440: pixel 0.04 %, Δh 0, content-diff 0 red / 0 nothing-lost, clipped 0, cap-probe PASS. 360: pixel 0.03 %, Δh 0. Motion: none fires on live; 0/0.
- Shared article layer stardust/prototypes/article.css (breadcrumb, hero, social actions, media-text rows, references). Canon untouched.
- Gate capture needs `--consent "#CookieReportsBannerAZ .wscrOk" --dismiss "#CookieReportsBannerAZ,#CookieReportsOverlay"` on both sides (notes.md).
- Sibling modules not in the prototype (COPD: accordion, anchor bar, tables, buttons, bands, card variants; acutecare: standalone images) — sibling tier at migrate.

## recreate — session boundary (2026-12-10)

- Gated + approved: landing, article. In progress, NOT gated: listing (en-startseite-produkte-html), unique (haematologie), form (contact-us) —
  partial prototypes under stardust/prototypes/; contact-us source-spec compare still off (1 section Δh, 1527 px total offset). Resume these three.

## source-fidelity-gate — listing, form, unique archetypes + prototype table (2026-12-10)

- listing (en-startseite-produkte-html): 1440 iter5 pixel 0.06 %, Δh 0, cap-probe PASS at 2560 (cap-iter2; the first probe ran without the content root); 360 iter3 0.02 %, Δh 0, Clipped 2 = the live page's own clipping (accept-residual + prototypes-360/clip-allow.json). Motion 5 parity / 5 dead.
- form (en-startseite-contact-us-html): 1440 0.08 %, 360 0.03 %, Δh 0, cap-probe PASS. Form submit interim per dynamics row 3. Motion 2 parity / 4 dead.
- unique (haematologie soft-404): 1440 0.12 %, 360 0.06 %, Δh 0, cap-probe PASS. Motion 0 / 2 dead.
- source-spec compare: main sections Δh 0 on all three; the only off row is the documented live search-box-as-footer artefact. Products card titles line-height 34→36 (sup ®), logged.
- gate-all --stage prototype: 1440 5/5 PASS, 360 5/5 PASS. All five archetypes approved (hands-off). Next: handoff (migrate → deploy → rollout).

## plan — migrate plan for the 15 planned pages (2026-12-10)

- 5 Path A archetypes (landing, article, listing, form, unique), 10 Path A′ article siblings rendered only after the article archetype is live and gated. 0 path collisions. Ledger: stardust/migrate/progress.json.
- render-archetypes unit: rendered 5, refused 0; module ids set per sidecar. "Broken" links are nav/footer targets outside the 15-page plan — repointed to the source at E2.

## A-inventory — rollout coverage (2026-12-10)

- 15 pages in coverage; 5 archetypes to deliver now, 10 article siblings content-pending. rollout.json site: DA aemcoder/63d55235 ref main, liveHost main--63d55235--aemcoder.aem.live.

## B-block — block dedup plan (2026-12-10)

- 10 distinct blocks, 20 instances; each converts once on its representative (home, diabetes, produkte, contact-us), haematologie reuses.

## B2-dynamic — dynamic surface re-checked before import (2026-12-10)

- dynamics-plan re-run with --migrated/--martech: 18 draft rows, all covered by the 11 curated rows of stardust/dynamic-features.md (API rows = social actions/login, captcha = contact-form, i18n = language switcher, RUM, Tealium, CookieReports). 0 host-bound at this point; nothing new to triage.
- The regenerated martech contract lost the curated CookieReports CMP entry (cmp: null); the committed contract was restored. Contract stays all-disabled; scripts/martech.js is scaffolded in C0.

## C-deliver — foundation + landing archetype (2026-12-10)

- C0 (subagent): styles/tokens/fonts/favicon/head, header + footer blocks, /nav + /footer (noindex), scripts/martech.js (all disabled), home /en/startseite live. Publish decision recorded in eds-conversion-log.md.
- Foundation-first gate on the preview origin: gate-all home 1440 0.09 % / 360 0.05 %, Δh 0, content MISSING 0; crop header 0.00 % / footer 0.33 %; chrome-parity first showed 4 header deltas (label whitespace +4px, Login span, white region bg) — fixed by the foundation agent (d3b03d5), then 0 at 1440 and 360. Frozen 19 files.
- Instrument setup: gates/all-<w>/presence.json gives every page `main` = live content root (else the live language bar reads as body); units.json `eds: .feature-card-trio > .card`. gate.sh content-diff cannot pair two roots (live falls back to body) — the table's presence probe is the content signal on the published stage.

## C-deliver — article archetype (2026-12-10)

- diabetes live: 1440 0.07 %, 360 0.46 % (unaligned 1.48 %), Δh 0 / 16 (the CTA band's mobile image never loads on live: 16×16 box), clipped 0, content 0. Blocks social-actions, media-text-row, references; breadcrumb shared with the listing unit. 2 foundation requests (sup/sub size, article intro spacing) shipped as scoped overrides. Sibling encoder: stardust/.work/rollout/probes/encode-article.py (reports unknown modules: COPD accordion, anchor bar, tables, buttons).

## C-deliver — listing, form, unique archetypes (2026-12-10)

- produkte 1440 0.26 % / 360 0.55 % (clip allowance 2 = live); contact-us 0.07 % / 0.04 % (form interim: validates, sends nothing, "no backend connected"); haematologie soft-404 0.12 % / 0.07 % with German chrome via /de-chrome/nav + /de-chrome/footer (noindex). All Δh 0. New blocks product-tabs, product-cards, contact-form; page-hero `band` variant (deviation: products bottom band), approval-code `inline`. Contact page: live has no h1 — "Contact us" authored h1 at h2 size (deviation). Home re-gated after the shared-block variants: still 0.09 % / 0.05 %. Foundation requests queued: sup/sub, page lang (404 page `lang="de"`), two section styles.

## C-deliver — article cluster, 10 siblings (2026-12-10)

- 10/10 live, all PASS at 1440 and 360; worst brustkrebs 7.3 % / 6.0 % (live hero has no dark overlay — C0 block, design debt), COPD passed on round 3 (tables, accordion, anchor bar). New blocks in-page-nav, back-to-top, data-table, accordion, resource-cards; media-text-row variants (diabetes re-gated, unchanged). Migrate units article (6 rendered) and article-2 (4 rendered). Pipeline drops empty spacer paragraphs → section-level paragraph gap, logged in design-debt.json.

## C-deliver — gate-all 1440 (2026-12-10)

- First roster run 13/15: units off on acutecare (live cards lack `teaser--text-center`, so the title box spans the card; visually identical) and brustkrebs (the 24px link-list gap matched a `<strong>…<br>` stat paragraph). Fixed in feature-card-trio: `wide-title` variant (acutecare content republished), gap rule narrowed to `p:has(br):has(a)`. Re-run on every page: 15/15 PASS, worst brustkrebs 7.73 % aligned (hero overlay, design debt).

## C-deliver — gate-all 360 (2026-12-10)

- 14/15 on the full run: home units off 11, the build probe read the card links at fallback-font metrics (17px boxes); the delivered page measures 192px / 24px gaps like the source. Re-gated with --skip-existing: 15/15 PASS, worst brustkrebs 5.26 % aligned.

## C-deliver — gate-all wide 2560 (2026-12-10)

- Report, not a criterion. First run 1/15: the frozen origin references held the CookieReports scrim (wide run was started without the notes.md consent flags). Re-frozen with `--recapture-origin --consent "#CookieReportsBannerAZ .wscrOk" --dismiss "#CookieReportsBannerAZ,#CookieReportsOverlay"`: 14/15 under 10 %, brustkrebs 10.61 % (hero overlay, design debt).

## C-deliver — final (2026-12-10)

- foundation-freeze check clean; request queue applied once: page lang from Language metadata (haematologie lang=de, DE active; re-gated 0.12 % / 0.06 %); the six style requests stay as their shipped scoped overrides (disposition in foundation-requests.md). Re-frozen. update-coverage --gate 1440 + 360: 15/15 rows, 0 flips. C-deliver ends: 15/15 pages live and gated on the published origin.

## D-site — site assembly (2026-12-10)

- Redirects sheet /redirects.json (17 rows: 15 `.html` → extensionless, `/` and `/index.html` → /en/startseite) PUT, previewed, published; `/` → 301 → 200. Root decision in direction.md (source root is the out-of-scope German home). Chrome nav/footer + de-chrome nav/footer carry noindex, live 200. assemble --verify-origin: served 15 = assembled 15.

## D2-dynamic — parity on the published origin (2026-12-10)

- stardust/dynamics/parity.json: 11 features, 12 replayable checks; dynamics-check on aem.live 12/12 PASS (contact form 7 fields; accordion 6 items; product tabs 3; mega menu; no page errors on 5 archetypes; consent-gate + martech gate: no CookieReports/Tealium request — contract all disabled, owner switches). Interim rows (social actions, contact backend, search, language trees, login) carry their owner decisions.

## E-full-site — verify (2026-12-10)

- verify.mjs --base aem.live --all: 15/15 verified, 0 failed (200, no about:error, internal hrefs resolve, gate pass true). No restoreAtDelivery entries in replica progress; every template rendered headless in gate-all 1440/360 and dynamics no-page-errors.

## E2-link-audit (2026-12-10)

- localize-links --check: 0 source-host links still localizable; 48 out-of-scope targets keep their source URLs (decision + list in direction.md). Internal hrefs root-relative and resolving (verify.mjs 15/15).

## F-optimize + G-aem (2026-12-10)

- optimize on aem.live: health 100/100, open P1 0 / P2 0 / P3 0; 18 source-parity findings (no JSON-LD / meta description on the source either) informational. autofix-aem dry run: 0 candidates.

## H-report (2026-12-10)

- report.md (summary + owner actions), learnings.md (3 pending), site-index (stardust/README.md, site-index.json, AGENTS/README sections), DA library published (5 templates, blocks, config tab). Header parity re-recorded on aem.live rooted at `header .header-bar` (the contract's nav-bar region; the default `body>header` adds the language bar: 8 false scroll-state errors): 1 error, classed instrument (unnamed source hamburger), owner sign-off pending.

## handoff — complete (2026-12-10)

- migrate render + state-and-report closed (state 15/15 migrated). Runner done-check: complete, no gaps. 15/15 pages live on aem.live, gated 1440 + 360 (worst brustkrebs 7.73 % / 5.26 %), verified, health 100, dynamics 12/12, redirects + sitemap served 15. Owner actions: rollout/report.md § Owner actions (martech enable, contact backend, social actions, search, locale trees, login, fonts licensing, header sign-off).
