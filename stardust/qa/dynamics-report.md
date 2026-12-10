# Dynamics parity check — https://main--63d55235--aemcoder.aem.live — 2026-12-10T12:07:58.386Z

Replayed 12 checks over 12 features · pass 12 · fail 0. Flows, not presence.

| feature | class | status | check | result | detail | third-party requests |
|---|---|---|---|---|---|---|
| like / bookmark / share buttons | A | interim | dom-count | PASS | 3 × .social-actions .social-actions-item (min 1) |  |
| contact form + captcha | F | interim | dom-count | PASS | 7 × form.contact-form-form input, form.contact-form-form select, form.contact-form-form textarea (min 7) |  |
| header search box | S | interim | dom-count | PASS | 1 × .searchbox-field input (min 1) |  |
| language navigation | I18N | interim | dom-count | PASS | 4 × .languagenavigation li a (min 3) |  |
| primary navigation mega menu | X | done | dom-count | PASS | 67 × .megamenu-content (min 2) |  |
| CookieReports consent panel | T | scaffolded-awaiting-owner | consent-gate | PASS | no request to 2 gated host pattern(s) before consent |  |
| CookieReports consent panel | T | scaffolded-awaiting-owner | martech | PASS | no tag host requested (2 gated · 0 cross-site host(s) blocked) |  |
| Tealium iQ (utag.js) | T | scaffolded-awaiting-owner | martech | PASS | no tag host requested (2 gated · 0 cross-site host(s) blocked) |  |
| Helix RUM | T | done | no-page-errors | PASS | none on 5 page(s) |  |
| in-page accordion / product tabs | X | done | dom-count | PASS | 6 × .accordion-item .accordion-header (min 1) |  |
| in-page accordion / product tabs | X | done | dom-count | PASS | 3 × .product-tabs-tab (min 3) |  |
| martech: consent + tag routing | T | scaffolded-off | martech | PASS | no tag host requested (2 gated · 0 cross-site host(s) blocked) |  |

## Features without checks

- page settings object utag_data (A) — done
- Login button (X) — interim · owner: authentication on the new host; button links to the source login URL
