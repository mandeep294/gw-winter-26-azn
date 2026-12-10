# EDS conversion log

## C0 foundation — home /en/startseite (landing archetype, en-startseite-html)

Publish decision: publish — every delivered page, the redirects sheet and the chrome documents go live on aem.live (owner decision recorded by the runner).

### Foundation
- `styles/tokens.css` generated from `design/tokens` (lifted from canon.css `:root`, names kebab-cased:
  `--bgColor-core-1` → `--bg-color-core-1`, …; `--nav-height: 86px` = language bar 29 + header row 57).
- `styles/styles.css`: boilerplate structural layer kept (body gate, header reservation), canon base rules
  mobile-first, fixed content container (1180 at >= 1280, 16px gutters 768–1279), full-bleed escapes for
  `page-hero` and `approval-code`, section styles `intro` and `title-center`, edit-mode CTA repaint.
- Fonts self-hosted from the capture (Lexia 400, Inter Regular/Medium/Bold, icomoon) in `styles/fonts.css`;
  stacks are brand + generic only, as canon. LICENSING ALERT: Lexia (proprietary) and icomoon are the
  source's own webfonts — confirm the embedding licence before go-live (banner in styles.css).
- Favicon: `stardust/prototypes/favicon.ico` → `/favicon.ico`.
- Martech: `scripts/martech.js` via `martech-scaffold.mjs` (contract untouched, everything `enabled: false`).
- `.stylelintrc.json` override: `color-hex-length` off for the generated `styles/tokens.css` only;
  `.eslintignore` gains `stardust/` (prototype/migrated JS, not runtime).

### Decode tier per section
| Section | Block / content | Tier |
|---|---|---|
| chrome | header (`/nav`: languages, logo, nested nav lists, Login + search label) | template-slotted |
| chrome | footer (`/footer`: logo + note, two link columns) | template-slotted |
| 1 | page-hero (desktop + mobile image, h1, lede) | template-slotted |
| 2 | intro texts + "Our therapy areas" (default content, section style `intro`) | default content |
| 2 | feature-card-trio (3 cards) | reconstructive (row per card, else most-frequent heading) |
| 3 | "Useful product information" (default content, section style `title-center`) | default content |
| 3 | product-info-cta-band (desktop/mobile image, text, CTA) | template-slotted |
| 4 | approval-code (revision id below the footer) | template-slotted |

davids-model 🟡 D1 on page-hero, product-info-cta-band, approval-code: kept as blocks — each carries a
bespoke layout (overlaid hero, art-directed image swap + CTA band, absolutely placed code line).

### Delivery notes
- DA drops empty paragraphs (`<p>&nbsp;</p>`) and a paragraph-leading `<br>`: the 24px blank line above
  each card's link list is restored in block CSS (`.card-description p:has(br) { margin-top: 24px }`).
- Art direction (desktop/mobile crops) is authored as two images per hero/card/band; the block shows
  one per breakpoint (768).
- Links to pages outside the 15-page plan stay absolute to https://www.myastrazeneca.ch (incl.
  `/en/startseite/therapiegebiete/onkologie/hematology.html`, which is not the planned `haematologie`).

### Checks
- block-roundtrip `--ew`: page-hero, feature-card-trio, product-info-cta-band, approval-code and the whole
  page — 0 structural 🔴, EW editable 19/19, dead 0, duplicated 0.
- delivery-lint clean (page + nav + footer); media-reconcile 11 hosted; davids-model-lint PASS;
  localize-links `--check` PASS; ai-readability code 100%.
- Preview geometry equals the prototype at 1440/1024/768/360 (main height, footer and code positions).

### Lint residue
None — `npm run lint` (eslint, stylelint, lint:tokens, lint:breakpoints) exits 0.

## archetype-article — /en/startseite/therapiegebiete/cvrm/diabetes (article archetype, en-startseite-therapiegebiete-cvrm-diabetes-html)

Encoder for the 11 therapy-area pages: `stardust/.work/rollout/probes/encode-article.py <prototype|migrated html> <out>
--media-base https://content.da.live/aemcoder/63d55235/media --scope <page> --in-plan <paths> --title … --description …`
(walks `<main>`'s containers, maps canon/article modules to blocks, reports unknown modules on stderr — COPD's
accordion / anchor bar / tables need encoder + block additions when that sibling is rendered).

### Decode tier per section
| Section | Block / content | Tier |
|---|---|---|
| 1 | breadcrumb (shared block, archetype-listing; article adds the #A9A9A9 intermediate-level rule) | template-slotted |
| 2 | page-hero (reused; desktop + mobile banner, h1 only) | template-slotted |
| 3 | h2 + lead paragraphs (default content) | default content |
| 3 | social-actions (one list: Like / Share / Save) | template-slotted |
| 3 | feature-card-trio (reused; 3 stat cards) | reconstructive |
| 3 | media-text-row ×3 (variants `image-right`, `desktop-space-md` / `desktop-space` / `space-md`; a text-only row = run-on text) | reconstructive (image rows → items) |
| 3 | references (one rich-text cell → small-print runs) | template-slotted |
| 4 | "Useful product information" + product-info-cta-band (reused, section style `title-center`) | template-slotted |
| 5 | approval-code (reused) | template-slotted |

davids-model 🟡 D1 on social-actions (icon buttons with behaviour), references (small-print typography and run
spacing differ from body copy) and breadcrumb (nav landmark + separators): kept as blocks. 🟡 D3 on media-text-row:
the text-only row is the run-on paragraph the source places under the last row inside the same container.

### Delivery notes
- CTA band: the live mobile image (produkt-informationen-mobile.jpg) never loads (0x0, 16x16 box); not authored —
  the band renders text + CTA only (desktop identical, 360 lacks the empty 16px box).
- Social actions: the hidden popup placeholders (`errorMessage`, `requestToSignInContent`, mail share icon) are
  source i18n keys, not content — not authored. Share = native share / mailto; like / save toggle aria-pressed
  (no backend; dynamic-features row 2).
- Foundation gaps (sup size, intro spacing) shipped as scoped rules in social-actions / media-text-row /
  references CSS; queued in stardust/rollout/foundation-requests.md.

### Checks
- block-roundtrip `--ew` per block + whole page: 0 structural 🔴, EW editable 29/29, dead 0, duplicated 0.
- delivery-lint clean; media-reconcile 14 hosted; davids-model-lint PASS (0 🔴); sanitise unchanged;
  localize-links `--check` PASS.

## C-archetype listing / form / unique — /en/startseite/produkte, /en/startseite/contact-us, /en/startseite/therapiegebiete/onkologie/haematologie

### Decode tier per section
| Page | Section | Block / content | Tier |
|---|---|---|---|
| produkte | 1 | breadcrumb + page-hero | template-slotted |
| produkte | 2 | social-actions (article unit's block) + product-tabs (one row per tab label) | template-slotted |
| produkte | 3–5 | `tab-panel` sections: intro paragraph (default content) + product-cards | reconstructive (row per card; heading cell = teaser, later text cell = overlay; leftovers pass) |
| produkte | 6 | page-hero `band` variant (dimmed image in the fixed container, centred h2 link + CTA) | template-slotted |
| produkte | 7 | approval-code `inline` variant (in-flow, right aligned) | template-slotted |
| contact-us | 1 | breadcrumb | template-slotted |
| contact-us | 2 | h1 + text (default content), social-actions, contact-form (row per field) | reconstructive |
| haematologie | 1 | page-hero (404 banner, h1, description) | template-slotted |
| haematologie | 2 | two h3 + link paragraphs, section style `not-found-links` | default content |

- product-tabs: panels are the sibling sections styled `tab-panel` that follow the block's section; the
  block toggles `hidden` on them (no section is moved). Sticky bar as the source (fixed once scrolled past,
  placeholder padding keeps the flow).
- product-cards: a single-paragraph cell reaches the block unwrapped (bare text + `<br>` + `<a>`); the
  overlay re-wraps it in a `<p>`. Empty picture wrappers are skipped by the leftovers pass. DA drops the
  source's empty paragraph between two indications: `p + p` margin-top 24px restores it.
- The plan's product-info-cta-band for the products band is delivered as page-hero `band` (same
  composition as the hero; cta-band is text beside image) — module-mapping deviation in the sidecar.
- contact-form (dynamic-features row 3, interim): rows `[label] · [type name required] · [placeholder |
  options | value]`, plus `error` and `notice` rows. Submit validates, sends nothing, shows the notice.
  EW7: the authored button label is the visible face; a transparent `<button>` covers it.
  `@ew-exempt config/derived` for form-control attributes and per-field message copies.
- contact-us carries an `<h1>` (delivery contract; the source has only an h2), sized as the source h2.
- haematologie (source soft-404, German chrome): page metadata `nav: /de-chrome/nav`,
  `footer: /de-chrome/footer`; both documents authored from the prototype chrome, `Robots | noindex`,
  published. Lone hidden breadcrumb item not authored (0px on the source). `lang` stays `en`
  (scripts.js, frozen) — foundation request.
- page-hero.css and approval-code.css gained additive variants only (`band`, `inline`, section style
  `not-found-links`); home re-gated: 1440 0.09% / 360 0.05%.

### Checks
- block-roundtrip `--ew`: product-cards 61/61, product-tabs 3/3, contact-form 11/29 + 18 exempt, page-hero,
  approval-code, breadcrumb, whole pages — 0 structural 🔴, dead 0, duplicated 0.
- delivery-lint clean (3 pages + 2 chrome docs); media-reconcile 32 + 2 hosted; davids-model-lint PASS
  (🟡 D1 only: bespoke blocks); localize-links `--check` PASS; `npm run lint` 0 errors.

## cluster-article — 10 therapy-area siblings of the article archetype (cvrm, ri, onkologie)

Pipeline: capture `stardust/current/pages/<slug>.html` → structural clone
`stardust/prototypes/<slug>-sibling.html` (`stardust/.work/rollout/probes/build-article-sibling.py`: the diabetes
prototype's chrome, `<main>` rebuilt in the article vocabulary; nested containers with their own spacing split out;
spacer paragraphs and indented table cells marked) → `migrate.mjs render … --archetype <slug>=diabetes` (A′, sibling
tier) → encoder `encode-article.py <migrated> <content> … --sections` (diabetes encodes byte-identical without
`--sections`). Media rehosted through an in-page fetch (source CDN 403 to bare curls;
`probes/fetch-media.mjs`), uploaded per page scope with da-media-upload.

### Decode tier per section (additions to the archetype)
| Section | Block / content | Tier |
|---|---|---|
| each source container | its own section; section-metadata `Style: article, <tokens>` (tb-space, tb-space-md, desktop-tb-space[-md], space, title-t-space[-md], title-tb-space-md, title-b-space[-md], title-t-0, text-t, text-b, p-gap, cards-flush) | default content |
| COPD jump bar | in-page-nav (rows: link, target heading text) | template-slotted |
| COPD chapter ends | back-to-top | template-slotted |
| COPD tables | data-table (`header`, `indent`) | reconstructive (rows) |
| COPD FAQ | accordion (rows: question heading, answer) | reconstructive |
| COPD resources | resource-cards (image, linked title, CTA) | reconstructive |
| COPD info sheet, Act on COPD, AECOPD | feature-card-trio (1 card), media-text-row (image left + CTA) | reused |
| acutecare figures | default-content images; small-print captions as references | default content |
| run-on texts / spacing | media-text-row variants `space` (container--tb-space) and `p-gap` | reused + variant |

The article section rules ship in blocks/media-text-row/media-text-row.css under `main .section.article` (every
article page carries a media-text-row; styles/ is frozen) — foundation request appended. Diabetes uses none of
these classes; re-gated after the change.

### Delivery notes
- The delivery pipeline drops `<p>&nbsp;</p>` spacer paragraphs, leading `<br>` in a paragraph and breaks that end an
  inline element: the encoder moves breaks out of sup/sub/strong/em and records spacers as the `p-gap` token/variant.
- COPD/brustkrebs: the revision id is in-content text (left, above the footer) — default content, not approval-code.
- The CTA band's mobile image (produkt-informationen-mobile.jpg) is a 404 on live (HTML body) — not authored.
