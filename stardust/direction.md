---
_provenance:
  writtenBy: stardust:replica
  writtenAt: 2026-12-10T06:36:19Z
  againstInput: https://www.myastrazeneca.ch/en/startseite.html
  readArtifacts:
    - stardust/current/design/
---

# Direction — preserve mode (same-design migration)

Mode: PRESERVE. The target spec is the captured current state of https://www.myastrazeneca.ch/en/startseite.html,
promoted verbatim (no direct invocation, no creative decisions).

Promoted: stardust/current/design/ → design/ (at 2026-12-10T06:36:19Z).

Permitted deltas: ONLY the entries of stardust/replica/inconsistency-register.md
(1 entry, deferred — licensing hand-over only; no visual delta: pure replica).

Fidelity: ia verbatim · design verbatim · content verbatim.

Hands-off: activated 2026-12-10T06:36:19Z (`--hands-off` on stardust:replica); gates auto-resolve only after every quality gate passes.
Publish decision (owner, pre-made): publish — delivered pages, redirects sheet and chrome documents go live on aem.live.
Martech (owner, pre-made): keep the source's analytics, tags and consent — carried over with every contract part disabled.

## Decision — site root (D-site, 2026-12-10)

The source root `/` serves the German home page ("Willkommen bei myAstraZeneca!"), which is not one of the 15 pages this run migrates. Rather than deliver an out-of-scope page as `index`, the redirects sheet sends `/` and `/index.html` to the English home `/en/startseite` (301). Delivering a German root is an owner follow-up together with the other locale trees.

## Decision — links outside the migration scope (E2, 2026-12-10)

The page scope is fixed at 15 pages. 48 internal source targets linked from nav, footer and pages are outside it (other product pages, therapy-area hubs, de/fr/it trees, login) — scope extension, not capture gaps: they keep their absolute source URLs (no 404 on the new origin). Every in-scope target is root-relative (localize-links --check: 0 localizable). Targets: /en/startseite/therapiegebiete, /en/user/login, /de/startseite, /de/trixeo/uberblick, /en/startseite/produkte/lynparza, /en/startseite/produkte/truqap, /en/startseite/produkte/imfinzi/uhcc, /en/startseite/produkte/tagrisso, /en/startseite/therapiegebiete/cvrm, /en/startseite/therapiegebiete/onkologie, /de/produkte, /en/startseite/therapiegebiete/onkologie/hematology, /en/startseite/therapiegebiete/ri, /de/wainzua, /de/fasenra/egpa/zusammenfassung, /de/fasenra/asthma/indikation, /de/symbicort, /en/startseite/produkte/calquence/calquence-overview, /en/startseite/produkte/imfinzi/biliary-tract-cancer, /en/startseite/produkte/lynparza/ovarian-cancer, /en/startseite/produkte/imfinzi/endometrial-cancer, /en/startseite/produkte/lynparza/prostate-cancer, /en/startseite/produkte/imfinzi/mibc, /en/startseite/produkte/lynparza/pancreatic-cancer, /de/fasenra, /en/startseite/produkte/calquence, /en/startseite/produkte/imfinzi, /de/trixeo/ressourcen/copd-datenblatt, /de/error-404, /de/lokelma/ressourcen, /de/saphnelo, /de/akutversorgung, /de/chronische-niereninsuffizienz, /de/diabetes, /de/herzinsuffizienz, /de/asthma, /de/copd, /de/lupus, /de/startseite/therapiegebiete/onkologie/leberkrebs, /de/eierstockkrebs, /de/lungenkrebs, /de/brustkrebs, /de/kontakt, /de/benutzer/anmelden, /en/see-the-pattrns/home, /fr/trixeo/ressources/bpco-fiche-technique, /fr/startseite, /it/startseite.
