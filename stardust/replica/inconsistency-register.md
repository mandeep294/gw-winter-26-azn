# Inconsistency register — myAstraZeneca Switzerland replica

Everything not listed here is frozen; any design delta found by the gate is a defect, not an improvement.

## R-01 — Proprietary brand face self-hosted (licensing hand-over)

- **Evidence:** the source serves `400_Lexia_Rg.woff` (Lexia, Dalton Maag — commercial) and `icomoon.woff` (custom icon font) from
  `/etc.clientlibs/intelligentcontent/clientlibs/publish/fonts/…` (stardust/current/assets/fonts/); Inter-Regular/Medium/Bold are OFL.
- **Finding:** the delivered site self-hosts the captured faces as-is; Lexia's web licence must cover the new host.
- **Minimal change:** none to the design — the same files ship as `@font-face`; deploy's licensing alert (`fonts/LICENSING.md`) names the owner action.
- **Status:** deferred
- **Where:** all page types (headings: Lexia; icons: icomoon)
