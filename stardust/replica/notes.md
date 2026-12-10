# Replica notes — myAstraZeneca CH

## Content root (all archetypes)

`--main ".root > .cmp-container > .container.responsivegrid"`

- Live: the AEM page has no `<main>`; `div.root > div.cmp-container` holds, in order, the language bar
  (`.languagenavigation`), the header XF (`.experiencefragment.cmp-experiencefragment--customMenu`), the
  breadcrumb (`.breadcrumb`, zero height on the home page), the content container
  (`div.container.responsivegrid`, the content root) and the footer XF (`.cmp-experiencefragment--footerSocial`).
- Prototypes adopt it: `<div class="root"><div class="cmp-container"> … <main class="container responsivegrid">`.
  Keep the breadcrumb OUTSIDE `<main>` (a sibling before it), as on live.
- Do not tag-qualify the selector (live is a `div`, the prototype a `main`). Never pass `>` selectors to
  chrome-parity `--region` through run-bg (exit 1 "--live-only takes <liveURL> alone"); use single-class selectors.

## Chrome regions (live has no header landmark)

- header: `--region "header=.cmp-experiencefragment--customMenu"`; in gate.sh rounds
  `GATE_CHROME_REGION="header=.cmp-experiencefragment--customMenu|.cmp-experiencefragment--customMenu"`.
- language bar: `--region "langbar=.languagenavigation"` (separate region, sits above the header).
- footer: auto-detected on live (`.cmp-experiencefragment--footerSocial`), `<footer>` on the build.
- source-spec's "footer" section on live is the header search box (it carries `role="contentinfo"`): its compare
  row 2 (live y 38 h 40) never pairs — an instrument artefact; main sections are the signal.
- Accepted look-neutral deltas: stardust/replica/accepted.json (search placeholder under the live "footer" root,
  the empty mobile-overlay aria-label). Header contract: closed CAPPED with one `instrument` class in
  stardust/chrome/header-decisions.json (unnamed live hamburger vs named build toggle).

## Canon (stardust/prototypes/canon.css + canon.js, from en-startseite-html)

Tokens, @font-face (fonts/ — Lexia 400, Inter-Regular/Medium/Bold, icomoon), language bar, header (logo, mega menu
desktop panels + mobile drill-down with Back, search toggle `.searchbox-enabled`, Login), footer, revision-id block
(`.vivo`, absolutely placed below the footer: top 300px >=768, 465px below), and shared modules:
home hero (`.teaser--home-hero`), title (`.title--t-space`, `--t-space-md`, `--mobile-center`), text (`.text`,
`--t-space-0`, `--b-space-0`), image-top cards (`.cards > .card`, units.json family `therapy-area-cards`) and the
"Useful product information" CTA band (`.cta-band`, `.button-primary`). Spacing tokens: `--space-md` 20/40,
`--text-gap` 10/16 (<768 / >=768). Font stacks are brand + generic only (visual-diff reads a named fallback as the
rendered face). `html` hides x-overflow, `body` uses `overflow-x: clip` (hidden makes body a scroll container and
stitch-shot stalls).

## Article layer (therapy-area pages, from en-startseite-therapiegebiete-cvrm-diabetes-html)

`stardust/prototypes/article.css` (on top of canon): breadcrumb (outside `<main>`), page hero = canon
`.teaser--home-hero` + `.page-hero`, `.social-actions` (icomoon e91d/e91b/e915, hidden popups), section
utilities `.container--desktop-tb-space[-md]`, `.media-text` (image left; `--image-right`), `.text--small`
references, sup/sub 10px line-height 0. Gate flags when the CookieReports banner shows on live captures:
`--consent "#CookieReportsBannerAZ .wscrOk" --dismiss "#CookieReportsBannerAZ,#CookieReportsOverlay"`
(--dismiss alone only clicks and leaves the banner + whitening overlay).
