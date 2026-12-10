# Header parity — finding for the site owner

Only the site owner clears a header-parity finding (stardust/chrome/header-decisions.json). Open:

- **control-missing@390 menu** — agent analysis (not a decision): Pairing defect, not a missing control: the source mobile-menu toggle (button.megamenu-hamburger-box, 20x28 at 324,45 on 360/390) has no accessible name, so the comparer looks for a build control named ""; the build ships the same toggle at the same box (measure.mjs --against @360: Δ0) with aria-label "Mobile Navigation Menu" (a11y improvement, look-neutral) and the explorer records it as a drawer (stardust/chrome/header-build.json @390: 1 drawer, 76 states; drill-down Back / level title / children mirrors 390-003 and 390-007 source shots). Classed by the replica archetype agent (en-startseite-html), not a site-owner decision.
