<!-- stardust provenance: skill=stardust:dynamics · phase=plan draft · 2026-12-10T08:03:23.667Z · input stardust/current/_dynamics.json (6 pages, 18 findings) · reconciled against stardust/migrated -->
# Dynamic features — draft inventory (curate into `stardust/dynamic-features.md`)

One row per detected finding. Merge duplicates, drop noise, keep every axis honest. Columns: disposition = what we do · target = the delivery form (widget where no authored rows remain) · reproducibility = what it needs · status = where it stands (reference/triage.md).

| # | id | class | feature | pages | disposition | target | reproducibility | status | pattern | decision needed | notes |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | a-cms-app-settings-object-utag-data | A | CMS / app settings object utag_data | 6/6 | static-snapshot | content | self | pending | read-settings | — (keys name endpoints, ids, vendors) |  |
| 2 | a-cms-app-settings-object-cq | A | CMS / app settings object CQ | 2/6 | static-snapshot | content | self | pending | read-settings | — (keys name endpoints, ids, vendors) |  |
| 3 | a-first-party-api-post-content-intelligentcontent-portals-hc | A | first-party API POST /content/intelligentcontent/portals/hcp/ch/en/startseite/produkte/jcr:content.socialFeaturesPost.json | 1/6 (reach 1/15) | data-fed | block | needs-business-decision | pending | off-origin-data | which tier for the target host; consumer on the migrated pages? |  |
| 4 | a-first-party-api-post-content-intelligentcontent-portals-hc | A | first-party API POST /content/intelligentcontent/portals/hcp/ch/en/startseite/contact-us/jcr:content.socialFeaturesPost.json | 1/6 (reach 1/15) | data-fed | block | needs-business-decision | pending | off-origin-data | which tier for the target host; consumer on the migrated pages? |  |
| 5 | a-first-party-api-post-content-intelligentcontent-portals-hc | A | first-party API POST /content/intelligentcontent/portals/hcp/ch/en/startseite/therapiegebiete/cvrm/diabetes/jcr:content.socialFeaturesPost.json | 1/6 (reach 1/15) | data-fed | block | needs-business-decision | pending | off-origin-data | which tier for the target host; consumer on the migrated pages? |  |
| 6 | a-first-party-api-post-content-intelligentcontent-portals-hc | A | first-party API POST /content/intelligentcontent/portals/hcp/ch/en/startseite/therapiegebiete/ri/copd/jcr:content.socialFeaturesPost.json | 1/6 (reach 1/15) | data-fed | block | needs-business-decision | pending | off-origin-data | which tier for the target host; consumer on the migrated pages? |  |
| 7 | d-first-party-data-file-get-content-intelligentcontent-porta | D | first-party data file GET /content/intelligentcontent/portals/hcp/ch/en/startseite/contact-us/jcr:content.getFormServices.json | 1/6 (reach 1/15) | data-fed | content | self | pending | sheet-sync | none (sync from the source origin) |  |
| 8 | d-first-party-data-file-get-content-intelligentcontent-porta | D | first-party data file GET /content/intelligentcontent/portals/hcp/ch/en/startseite/contact-us/jcr:content.getSecureCookies.json | 1/6 (reach 1/15) | data-fed | content | self | pending | sheet-sync | none (sync from the source origin) |  |
| 9 | f-form-text-search-text-box-no-action-js-wired-1-fields | F | form "text:search-text-box" → no action (JS-wired) (1 fields) | 6/6 | client-only | widget | self | pending | client-compute | none |  |
| 10 | f-form-protection-captcha-antibot | F | form protection: captcha / antibot | 1/6 | rebuild-native | block | needs-backend | pending | forms | production backend (vendor form id + field mapping) |  |
| 11 | f-form-688868a0805e98000257e19e-no-action-js-wired-7-fields | F | form "688868a0805e98000257e19e" → no action (JS-wired) (7 fields) | 1/6 | client-only | widget | self | pending | client-compute | none |  |
| 12 | i18n-locale-variants-fr-it-de-de-de | I18N | locale variants fr,it,de,de,de | 4/6 | rebuild-native | runtime | needs-business-decision | pending | locale-tree | scope of the locale trees |  |
| 13 | i18n-locale-variants-de-fr-it-de-de | I18N | locale variants de,fr,it,de,de | 1/6 | rebuild-native | runtime | needs-business-decision | pending | locale-tree | scope of the locale trees |  |
| 14 | i18n-locale-variants-de-de-de-de-de | I18N | locale variants de,de,de,de,de | 1/6 | rebuild-native | runtime | needs-business-decision | delivered-by-capture | locale-tree | scope of the locale trees | output already carries "https://www.myastrazeneca.ch/de/error-40" |
| 15 | t-unknown-third-party-host-policy-cookiereports-com | T | unknown third-party host policy.cookiereports.com | 6/6 | embed-passthrough | embed | needs-business-decision | delivered-by-capture | consent-gated-tags | which tags run on the new host; property ids | output already carries "policy.cookiereports.com" |
| 16 | t-unknown-third-party-host-rum-hlx-page | T | unknown third-party host rum.hlx.page | 6/6 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 17 | t-tag-manager-tealium | T | tag manager: Tealium | 6/6 | embed-passthrough | embed | needs-business-decision | pending | consent-gated-tags | which tags run on the new host; property ids |  |
| 18 | x-sign-in-account-links | X | sign-in / account links | 6/6 | decided-out | — | needs-backend | pending | decided-out | auth / commerce on the new host? |  |

## Triage

- **Ships autonomously (reproducibility `self`):** 6 row(s) — read-settings, sheet-sync, client-compute.
- **One owner decision batch:** 9 row(s) — which tier for the target host; consumer on the migrated pages? · production backend (vendor form id + field mapping) · scope of the locale trees · which tags run on the new host; property ids.
- **Already delivered by the capture pipeline:** 2 row(s) — no work.
- **Host-bound on the target:** 0 of 0 probed API paths — the off-origin data work.
- **Martech:** no CMP · 0/1 route(s) enabled by the owner — `stardust/martech-handoff.md`.

## Phases

- **off-origin data** — 4
- **locale wave** — 3
- **tags** — 3
- **detect** — 2
- **data** — 2
- **client tools** — 2
- **forms** — 1
- **register** — 1
