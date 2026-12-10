# Learnings

### gate-all wide run reused no consent flags
- failure class: capture-gap
- evidence: gate-all --wide (2560) froze origin references with the CookieReports scrim over the page — 14/15 "failing" at ~19 %; the project's consent flags lived only in stardust/replica/notes.md. Re-frozen with --consent/--dismiss: 14/15 under 10 %.
- proposed change: skills/replica/scripts/gate-all.mjs — persist --consent/--dismiss per project (e.g. in sizing.json or a gates/capture.json) and apply them to every width, wide included.
- status: pending

### units probe measured fallback-font metrics on one build capture
- failure class: silent-render
- evidence: gate-all 360 home: units off 11 (links 17px tall, narrower) while the delivered page measured 192px / 24px gaps; a --skip-existing re-gate passed with 0 off.
- proposed change: skills/diff/scripts/unit-geometry.mjs — await document.fonts.ready (and the font-load check gate-all already has) before reading unit rects.
- status: pending

### header parity rooted at different regions on source and build
- failure class: instrument
- evidence: chrome-explore on the EDS build defaulted to `body>header` (language bar + nav, 86px) while the contract rooted at the source nav container (57px): 8 scroll-state errors with identical pixels.
- proposed change: skills/diff/scripts/chrome-explore.mjs — record the contract's root semantics and require --root on the build when the source root is not a <header>; skills/replica/reference/handoff-contract.md § 3 row E — name the build root.
- status: pending
