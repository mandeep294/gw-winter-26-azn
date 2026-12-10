# Dynamic features plan — myAstraZeneca Switzerland

| phase | rows | deliverable | authoring contract | verification | owner decision | effort |
|---|---|---|---|---|---|---|
| chrome | 6, 7, 5, 4 | header block: mega menu (hover desktop, drawer mobile), login link, language links, search toggle | nav document (header) | chrome-compare vs header-contract.json; published origin 1440/360 | search, locale, sign-in (interim ships) | M |
| client tools | 11 | accordion / tabs blocks | rows = panels | interaction parity (motion-observe) | none | S |
| forms | 3 | contact-form block, submission blocked with "no backend connected" | rows = field definitions | form renders, validation fires, nothing sent | backend + captcha | M |
| social | 2 | social-actions block (static) | none (widget) | renders as captured | keep/drop like & bookmark | S |
| tags | 8, 9, 1 | scripts/martech.js (all parts disabled) | stardust/martech-contract.json | dynamics-check `martech` | enable parts | S |
| native | 10 | boilerplate RUM | — | — | none | 0 |
