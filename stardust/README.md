# Site guide — www.myastrazeneca.ch → main--63d55235--aemcoder.aem.live

> Generated 2026-12-10 by `stardust/scripts/rollout/site-index.mjs` from the run's records. Edits here are
> overwritten; re-run it after changing the site. Read this first, then the files it points to.

This site was produced by an automated, AI-driven stardust run — a same-design migration: the old site's design was kept and only the platform changed, 2026-12-10. No person reviewed every detail; the decisions and checks are recorded in this folder and summarised below.

- **Pages:** 15 pages in `content/` (15 verified), plus 4 other documents (/de-chrome/footer, /de-chrome/nav, /footer, /nav).
- **Blocks:** 23 in `blocks/`. **Redirects:** 17 rows in `stardust/redirects.tsv`.

These lists hold what the run recorded. They are a starting point, not a full audit: for a go-live or quality question,
check the code and `content/` too (stray files, hard-coded hosts, scripts that call into `stardust/`).

## Ask your agent

Open this repository with a coding agent; it reads this guide first. For example:

- "What is left before we can go live?"
- "Which pages use the `page-hero` block, and what do I re-check if I change it?"
- "Build a new `article` page from `design/`, using only declared looks."
- "Where does this site deliberately differ from www.myastrazeneca.ch, and why?"
- "Which features ship in an interim form, and what does each one need?"
- "Add a block for a customer quote, with its contract in `design/components/`."
- "What did `/en/startseite/contact-us` contain on the old site?"
- "Where do the old URLs that changed now go?"

## Open before go-live

- Switch on analytics, tags and consent (`stardust/martech-handoff.md`).
- R-01 — Proprietary brand face self-hosted (licensing hand-over) (deferred; `stardust/replica/inconsistency-register.md`).

Dynamic features shipped in an interim form or waiting on the owner (`stardust/dynamic-features.md`):

| Feature | Status | Decision |
|---|---|---|
| like / bookmark / share buttons (socialFeaturesPost.json) | interim | owner: keep like/bookmark (needs the AEM user backend) or drop them; interim = the buttons render as captured, share opens the native share / mailto, like/bookmark carry no backend |
| contact form (first/last name, email, area of interest, enquiry, 2 consents) + captcha | interim | owner: production intake endpoint + captcha vendor id; interim = UI rebuilt verbatim, submit shows "no backend connected" message, nothing is sent |
| header search box (icon → field) | interim | owner: results page scope (no search page is in this migration's 15-page scope); interim = the field opens as on the source, submit is inert — never the source origin's results URL |
| language navigation (DE · FR · IT …) | interim | owner: scope of the de/fr/it trees (not in this migration); interim = links point to the source origin's locale pages |
| Login button (HCP sign-in) | interim | owner: authentication on the new host; interim = the button links to the source's login URL |
| CookieReports consent panel | scaffolded-awaiting-owner | owner: enable `consent.cmp` in stardust/martech-contract.json |
| Tealium iQ (utag.js) | scaffolded-awaiting-owner | owner: enable route `tealium`, rewrite path rules |

## Deliberate differences from the old site

Anything not listed here was meant to match the old site; a difference that is not listed is a defect.

- **R-01** Proprietary brand face self-hosted (licensing hand-over) — deferred (`stardust/replica/inconsistency-register.md`)
- **Accepted:** MISSING PLACEHOLDER "Enter Search Term" (footer) — Source a11y defect, look-neutral: the live searchbox wrapper carries role="contentinfo", so the live footer root resolves to the header search field. The build keeps the same input and placeholder in the header search toggle (canon) and gives the contentinfo role to the real footer. Decided hands-off by the replica archetype agent (en-startseite-html), evidence stardust/replica/gates/en-startseite-html-1440/content-diff-iter1.txt. (`stardust/replica/accepted.json`)
- **Accepted:** MISSING "Mobile Navigation Menu" (header) — Look-neutral: on the live page the name sits on an empty, unrendered mobile-overlay <div> that JS fills only below 1024px. The build names the visible mobile-menu button ("Mobile Navigation Menu", <1024px) and the open overlay dialog; at 1440 neither side renders the control. Decided hands-off by the replica archetype agent (en-startseite-html). (`stardust/replica/accepted.json`)
- **Accepted:** MISSING PLACEHOLDER "Suchbegriff eingeben" (footer) — Same source a11y defect as the accepted 'Enter Search Term' entry, on the German chrome the source serves for the 404 page (en-startseite-therapiegebiete-onkologie-haematologie-html): the live searchbox wrapper carries role="contentinfo", so the live footer root resolves to the header search field. The build keeps the same input and placeholder in the header search toggle and gives contentinfo to the real footer. Decided hands-off by the replica archetype agent (listing/unique/form), evidence stardust/replica/gates/en-startseite-therapiegebiete-onkologie-haematologie-html-1440/content-diff-iter1.txt. (`stardust/replica/accepted.json`)
- **Decision:** Decision — site root (D-site, 2026-12-10) (`stardust/direction.md`)
- **Decision:** Decision — links outside the migration scope (E2, 2026-12-10) (`stardust/direction.md`)

## Blocks as delivered

Counted from the delivered `content/` documents. Each block's contract is `design/components/<name>.json`
(parts, author fields, looks). A variant marked `*` is used in content but not declared there; one marked `†` is
migration debt: a one-off look reproduced from the old site on the pages `stardust/replica/design-debt.json` lists.
Which page uses what: `stardust/site-index.json`, or
`node stardust/scripts/rollout/site-index.mjs --pages-using <block>`.

| Block | What it is | Pages | Variants used |
|---|---|---|---|
| accordion | FAQ items | 1 | — |
| approval-code | the revision id / approval code line, placed below the footer as on the source | 11 | inline* |
| back-to-top | the right-aligned "Back to top" link between article chapters | 1 | — |
| breadcrumb | the source's trail between the header and the content | 13 | — |
| contact-form | the source's contact form, rebuilt as a static form | 1 | — |
| data-table | a genuine data table inside article copy | 1 | indent*, equal* |
| feature-card-trio | image-top therapy-area cards, three in a row from 768px | 12 | wide-title* |
| in-page-nav | the article's jump bar | 1 | — |
| media-text-row | image beside a heading and rich text | 11 | image-right*, desktop-space-md*, space-md*, desktop-space*, space*, p-gap* |
| page-hero | full-bleed home hero | 14 | band* |
| product-cards | protected product teasers | 1 | — |
| product-info-cta-band | text + CTA beside an image | 11 | — |
| product-tabs | the listing's therapy-area tabs | 1 | — |
| references | the small-print block under an article | 11 | — |
| resource-cards | downloadable resources | 1 | — |
| social-actions | like / save / share icon buttons beside the page intro | 12 | — |

In `blocks/` but used by no content document: cards, columns, hero, widget.

No contract in `design/components/`: cards, columns, hero, widget.

## Building something new

Build new pages and blocks from the design system in `design/`, not from the old site or another block's CSS.

- **Intent and rules:** `design/DESIGN.md` and `design/PRODUCT.md`.
- **Values:** the tokens in `design/tokens/`, used through `styles/tokens.css`. Never hard-code a value a token holds; after a token change, regenerate with `node stardust/scripts/stardust/design-tokens.mjs css`.
- **Blocks:** reuse a block and its declared looks before writing a new one; its contract lists the parts and the fields an author fills. Never put a `†` look on a new page.
- **A new block gets a contract:** `node stardust/scripts/stardust/design-seed.mjs blocks` drafts one for each block folder without it; complete it before the block ships.
- **Before shipping:** `node stardust/scripts/stardust/design-validate.mjs design --drift --content content` compares each contract with its block's CSS and flags debt looks on pages the register does not list; the `*` marks above add what authors put in content.

Page types (`design/context.json`):

| Page type | What it is | Built from |
|---|---|---|
| article | — | — |
| form | — | — |
| landing | — | — |
| listing | — | — |
| unique | — | — |

## Where to look

| Question | Read |
|---|---|
| Why the site is built the way it is | `stardust/direction.md`, `stardust/eds-conversion-log.md` |
| What happened, day by day | `stardust/journal.md` |
| How to build a new page or block | `design/`, § Building something new above |
| How a block is authored | `design/components/<name>.md` |
| Which pages use a block, which blocks a page uses | `stardust/site-index.json`, `content/` |
| Forms, search, listings, embeds | `stardust/dynamic-features.md`, `stardust/qa/dynamics-report.md` |
| Analytics, tags and consent | `stardust/martech-handoff.md` |
| Where an old URL went | `stardust/redirects.tsv` |
| What the old page contained | `stardust/current/pages` |
| How a page was compared with the old one | `stardust/replica/gates` |

When a record under `stardust/` and the code or `content/` disagree, the code and `content/` are what was delivered;
the records describe the plan and the checks at the time.

## Words the records use

| Term | Meaning |
|---|---|
| archetype | the one page per template that was rebuilt and checked first; the other pages of the template follow it |
| template | a group of source pages sharing one layout; also the `Template` page metadata |
| sibling | a page rendered from its template's archetype (Path A′) rather than rebuilt on its own |
| Path A / A′ / B | how a page was rendered: approved archetype / sibling of an archetype / one-off render |
| canon | the shared design decisions (chrome, buttons, cards, tokens) every page reuses |
| chrome | the header and footer, authored as the `nav` and `footer` documents |
| register | the inconsistency register: the only design changes a same-design migration was allowed to make |
| residual | a measured difference from the source that was accepted, with the reason recorded |
| gate | an automated comparison of the new page with the source (pixels, text, layout) that had to pass |
| round, iter | one gate attempt; `iter3` is the third |
| Δh | page height difference between source and new page, in pixels |
| unit | a repeated element (a card, a row) whose copies were checked one by one |
| interim | works now, with a simpler mechanism than the source (for example authored rows instead of a feed) |
| scaffolded-awaiting-owner | built and switched off until the owner supplies something (an endpoint, an id, a decision) |
| decided-out | deliberately not rebuilt (for example a signed-in area that stays on the old application) |
| content-pending | code delivered, page content not yet imported |
| EW1–EW10 | editability rules: block code moves authored elements instead of rebuilding them, so the editor keeps working |
| source parity | a quality finding the old site has too; recorded, not fixed by the migration |
| contract | a block's entry in `design/components/`: its parts, the fields an author fills, its looks |
| look | a declared visual variant of a block, set by a class on the block in content |
| migration debt | a one-off look reproduced from the old site on listed pages only; new content never uses it |

## What the repo still needs from `stardust/`

- `stardust/` is listed in `.hlxignore`: nothing in it is served or loaded by a page.
- `npm run lint:tokens` runs `node stardust/scripts/stardust/design-tokens.mjs check`: keep that file, or remove the script from `package.json`.
- `npm run lint:breakpoints` runs `node stardust/scripts/replica/breakpoint-lint.mjs`: keep that file, or remove the script from `package.json`.
- Everything else is records and evidence. Keep it while questions about the migration are likely: it is what an agent reads to answer them.
- To re-run the checks, install the stardust plugin (`adobe/skills`) and run its `qa` skill against the live site. The comparison gates measure against the old site, so they only work while it is still online.
