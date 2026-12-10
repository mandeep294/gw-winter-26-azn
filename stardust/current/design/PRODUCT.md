<!-- stardust:provenance
  writtenBy:        stardust:extract
  writtenAt:        2026-12-10T07:30:00Z
  readArtifacts:
    - stardust/current/_brand-extraction.json
    - stardust/current/pages/*.json
    - stardust/current/_crawl-log.json
    - stardust/state.json
    - stardust/migration.json
  synthesizedInputs: []
  stardustVersion:  0.55.0
-->

# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Healthcare professionals practising in Switzerland. The footer of every page states "This website is intended for healthcare professionals in Switzerland only", and the home intro calls the site "The information platform for health care professionals." The site is published in German, English, French and Italian (language switcher DE | EN | FR | IT); this capture covers the English (`/en/`) tree.

## Product Purpose

myAstraZeneca Switzerland is AstraZeneca's Swiss HCP information portal. It offers "information about our therapy areas, indications and products - compact, up-to-date and to the highest quality standards" (home intro). Public pages summarise diseases in three therapy areas: Cardiovascular, Renal & Metabolism (acute care, chronic kidney disease, diabetes, heart failure), Respiratory & Immunology (asthma, COPD, systemic lupus erythematosus) and Oncology & Hematology (breast, ovarian, liver and gallbladder, lung cancer, haematology). Each page covers epidemiology, symptoms, diagnosis and treatment with numbered references. Product detail sits behind a login: "Upon signing in, you will receive further information about our medications, such as study data, details on the mechanism of action, case studies, and patient profiles" (products page).

## Positioning

_provenance: inferred. Basis: captured copy only._ A manufacturer-run, Swiss-specific clinical reference that pairs disease education with Swiss epidemiology (Federal Statistical Office, Swiss Cancer League and FOPH sources cited) and links to AstraZeneca's own product sites (forxiga.ch, xigduo.ch).

## Capabilities and Constraints

- Built on Adobe Experience Manager Sites (core components: teaser, title, text, image, tabs, accordion, breadcrumb, language navigation, mega menu, searchbox, experience fragments for header and footer).
- Login (`#loginHeader`) gates product information; a search toggle sits in the header.
- Contact form (contact-us page): first name, last name, email, area of interest, enquiry text, terms and privacy consent, "Send".
- Social actions (like, bookmark, share/mail) on most interior pages.
- Compliance elements on every content page: an approval code plus revision date (for example "CH-12812 Revision date 05/2026"), the HCP-only disclaimer, and footer routes to report side effects, report quality complaints and make medical enquiries.
- Third-party scripts seen: Tealium (tags.tiqcdn.com), CookieReports consent, Adobe Target, Mouseflow.
- Known source defects: `/en/startseite/therapiegebiete/onkologie/haematologie.html` serves the German 404 page with HTTP 200 (the site's own links point to `/en/startseite/therapiegebiete/onkologie/hematology.html`, which was not captured); the language switcher offers a different set of languages on different pages.

## Brand Commitments

- **Register:** brand. The site reads as a public informational and marketing surface (banner heroes, CTA bands, no data tools), with product depth behind login.
- **Name and assets:** "myAstraZeneca" (page titles use "MyAstraZeneca"); AstraZeneca wordmark in plum with the gold mark (`stardust/current/assets/logo.svg`); favicon (`stardust/current/assets/favicon.ico`).
- **Personality (observed):** professional, formal and evidence-led: third-person clinical prose, superscript citations, sourced statistics, product names with ® and INN in brackets.
- **Visual identity (observed):** magenta interaction colour, plum headings, Lexia slab-serif display over Inter, photographic banners with scientific imagery.
- **Anti-references (observed):** no consumer or patient-facing tone, no promotional superlatives, no uppercase shouting; product claims stay behind login or on product sites.

## Evidence on Hand

- 15 live Playwright renders: `stardust/current/pages/<slug>.json` + `.html` (home, products, contact, 11 therapy-area pages, one soft-404 page), each with a `slots` section.
- Full-page screenshots: `stardust/current/assets/screenshots/<slug>.png`.
- Computed-style census at 1440 and 360: `stardust/current/_computed-styles.json`.
- Brand surface: `stardust/current/_brand-extraction.json`; module candidates: `stardust/migration.json`; content caps: `stardust/replica/sizing.json`.
- Logo `stardust/current/assets/logo.svg`, favicon `stardust/current/assets/favicon.ico`.
- Absent: font files (Lexia, Inter faces, icomoon; no URL in the captures), DE/FR/IT page captures, logged-in product content, testimonials or case studies. Do not fabricate them.

## Product Principles

_provenance: inferred. Basis: recurring copy and page structure across the 11 therapy-area pages._
1. Evidence first: every figure is sourced and referenced.
2. Professional audience only: content is framed and gated for Swiss HCPs.
3. One template per disease: a predictable overview, key figures, symptoms, diagnosis and treatment sequence.
4. Compliance is visible: approval codes, revision dates and reporting routes stay on the page.

## Accessibility & Inclusion

_provenance: inferred. Basis: capture statistics._ Four-language audience (DE/EN/FR/IT). 186 of 277 captured images carry empty alt text, the footer logo's alt reads "Connessiallasalute.it", and banner titles are white on photography, so contrast depends on the image.
