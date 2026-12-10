# Rollout report — www.myastrazeneca.ch → aem-eds (replica)

```
rollout — https://www.myastrazeneca.ch/ → aem-eds (https://main--63d55235--aemcoder.aem.live)
Pages       15 total · 15 verified · 0 deployed · 0 pending · 0 content-pending · 0 stale
Templates   5 (landing 1/1 · listing 1/1 · form 1/1 · unique 1/1 · article 11/11)
Blocks      23 block folders shipped (10 planned groups + variants); DA library published
Quality     health 100/100 · open P1 0 / P2 0 / P3 0 (18 source-parity findings, informational)
Pixel table prototypes 5/5 PASS (1440 and 360) · deployed 15/15 PASS at 1440 and 360 (pixel-only 15/15) — gates/{prototypes,all}-1440/summary.md
Wide report 2560px: 14/15 under 10 % (brustkrebs 10.61 %, hero overlay — design debt)
Design      3 design-debt entries (stardust/replica/design-debt.json); drift advisory
To deliver  none
Content     0 pages awaiting content track
```

Worst published pages: brustkrebs 7.73 % (1440) / 5.26 % (360) aligned; all Δh within 5 %, clipped 0, content MISSING/HIDDEN 0.

## Dynamic parity

12/12 checks PASS on aem.live — stardust/qa/dynamics-report.md.

## Owner actions

- Turn on analytics and consent when ready: CookieReports (`consent.cmp`) and Tealium (route `tealium`) are carried over disabled in stardust/martech-contract.json (stardust/martech-handoff.md).
- Contact form: give the production intake endpoint and the captcha vendor id; until then it validates and sends nothing.
- Social actions (like / bookmark): keep (needs the AEM user backend) or drop.
- Header search: decide the results-page scope (no search page in this migration).
- Language trees (de/fr/it) and the German site root: not in this migration; links and the root redirect point to the English home and the source site.
- Login: authentication on the new host; the button links to the source login.
- Fonts: proprietary faces self-hosted as captured — confirm web licensing (inconsistency register).
- Header check sign-off: one header-parity finding (`control-missing@390 menu`) is classed `instrument` — the source's mobile menu button has no accessible name, ours is labelled "Mobile Navigation Menu"; same box, same drawer. Sign it off (or ask for the label to be removed) in stardust/chrome/header-decisions.json.
