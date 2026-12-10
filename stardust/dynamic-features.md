# Dynamic features — myAstraZeneca Switzerland (15-page replica)

Source: stardust/current/_dynamics.json (6 archetype probes, reach over 15 pages) · draft stardust/dynamics/dynamic-features.generated-plan.md.
Hands-off: every non-`self` row ships its interim tier and names the decision; nothing is `decided-out` by assumption.

## Listings contract
none — no listing block reads an index (the products page is two authored product cards, the home "therapy areas" are authored cards).

## Features
| # | id | feature | class | reach | disposition | target | reproducibility | status | pattern | decision / owner | evidence |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | settings-utag-data | page settings object `utag_data` / `CQ` | A | 15/15 | static-snapshot | content | self | planned | read-settings | none — consumed only by Tealium (row 9); page metadata carries the same fields | draft #1–2 |
| 2 | social-actions | like / bookmark / share buttons (socialFeaturesPost.json) | A | 12/15 | static-snapshot | block | needs-business-decision | interim | off-origin-data | owner: keep like/bookmark (needs the AEM user backend) or drop them; interim = the buttons render as captured, share opens the native share / mailto, like/bookmark carry no backend | draft #3–6, dead on target (404) |
| 3 | contact-form | contact form (first/last name, email, area of interest, enquiry, 2 consents) + captcha | F | 1/15 | rebuild-native | block | needs-backend | interim | forms | owner: production intake endpoint + captcha vendor id; interim = UI rebuilt verbatim, submit shows "no backend connected" message, nothing is sent | draft #7–8, #10–11 (getFormServices / getSecureCookies host-bound) |
| 4 | header-search | header search box (icon → field) | S | 15/15 | static-snapshot | widget | needs-business-decision | interim | search-index-backed | owner: results page scope (no search page is in this migration's 15-page scope); interim = the field opens as on the source, submit is inert — never the source origin's results URL | draft #9 |
| 5 | language-switcher | language navigation (DE · FR · IT …) | I18N | 15/15 | static-snapshot | runtime | needs-business-decision | interim | locale-tree | owner: scope of the de/fr/it trees (not in this migration); interim = links point to the source origin's locale pages | draft #12–14 |
| 6 | megamenu | primary navigation mega menu (Our medicines / Therapeutic Areas) | X | 15/15 | rebuild-native | runtime | self | planned | chrome | none — header contract stardust/chrome/header-contract.json | chrome-explore |
| 7 | login | Login button (HCP sign-in) | X | 15/15 | static-snapshot | content | needs-backend | interim | chrome | owner: authentication on the new host; interim = the button links to the source's login URL | draft #18 |
| 8 | cmp-cookiereports | CookieReports consent panel | T | 15/15 | embed-passthrough | embed | needs-business-decision | scaffolded-awaiting-owner | consent-gated-tags | owner: enable `consent.cmp` in stardust/martech-contract.json | draft #15 |
| 9 | tag-tealium | Tealium iQ (utag.js) | T | 15/15 | embed-passthrough | embed | needs-business-decision | scaffolded-awaiting-owner | consent-gated-tags | owner: enable route `tealium`, rewrite path rules | draft #17 |
| 10 | rum | Helix RUM (rum.hlx.page) | T | 15/15 | rebuild-native | runtime | self | planned | — | none — the EDS boilerplate ships RUM natively | draft #16 |
| 11 | copd-accordion | in-page accordion / tabs (COPD, products tabs) | X | 2/15 | client-only | block | self | planned | client-compute | none | css capture: accordion, tabs |

## Decision batch
One message to the owner (recorded, not awaited — hands-off):
1. **Contact form backend** — where submissions go (endpoint, captcha vendor id). Until then the form renders and does not send.
2. **Social actions** — keep like/bookmark (requires user accounts) or remove; share works without a backend.
3. **Sign-in** — authentication on the new host; the Login button links to the current login until then.
4. **Search** — whether a search results page joins the site; the search field is inert until then.
5. **Language trees** — whether de/fr/it migrate; switcher links point to the current site until then.
6. **Consent and tags** — turn on CookieReports and Tealium in stardust/martech-contract.json (stardust/martech-handoff.md).

## Register (decided-out)
| feature | reason | production statement |
|---|---|---|
| — | none: no owner statement yet | — |
