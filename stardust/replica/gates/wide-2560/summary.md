# Wide report — all deployed pages (a report, not a delivery criterion), 2560px

2026-12-10T12:01:57.248Z · **14 PASS / 1 FAIL / 0 error of 15**

Verdict: pixel criterion (aligned % ≤ 10 AND total offset ≤ the bound; alignment not used: unaligned % ≤ 10) AND |Δh| ≤ 5% of origin height AND clipped ≤ 0 (+ documented allowance)

Calibration — pixel-only verdict (criteria 1+2): **14 PASS**; full verdict (1–4): **14 PASS**. Failing by criterion: pixel 1, height 0, clip 0, content 0; content n/a (origin not probed) 0; **units not declared 3 of 15** (no repeated-unit family applies: the check did not run on them); pixel criterion met only thanks to alignment (unaligned % over the threshold): 0; offsets over the strict bound, within the roster tolerance: 3; over the threshold at this width: **1 of 15**.
| page | template | tier | origin | browser | pixel % aligned (unaligned) [text] | offsets | Δh px | clipped | content | units | verdict | reasons |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `/en/startseite` | en-startseite-html | - | stitch-live | chrome | 0.03 | - | 0 | 0 | n/a | off 0 hidden 0 missing 0 (1 family checked) | PASS | - |
| `/en/startseite/therapiegebiete/cvrm/diabetes` | en-startseite-therapiegebiete-cvrm-diabetes-html | - | stitch-live | chrome | 0.03 | - | 0 | 0 | n/a | off 0 hidden 0 missing 0 (1 family checked) | PASS | - |
| `/en/startseite/contact-us` | en-startseite-contact-us-html | - | stitch-live | chrome | 0.04 | - | 0 | 0 | n/a | not declared | PASS | (reported) units: no family declared for this page — the repeated-unit check did not run |
| `/en/startseite/therapiegebiete/onkologie/haematologie` | en-startseite-therapiegebiete-onkologie-haematologie-html | - | stitch-live | chrome | 0.06 | - | 0 | 0 | n/a | not declared | PASS | (reported) units: no family declared for this page — the repeated-unit check did not run |
| `/en/startseite/therapiegebiete/ri/lupus` | article | - | stitch-live | chrome | 0.07 | - | 0 | 0 | n/a | off 0 hidden 0 missing 0 (1 family checked) | PASS | - |
| `/en/startseite/therapiegebiete/cvrm/herzinsuffizienz` | article | - | stitch-live | chrome | 0.08 | - | 0 | 0 | n/a | off 0 hidden 0 missing 0 (1 family checked) | PASS | - |
| `/en/startseite/produkte` | en-startseite-produkte-html | - | stitch-live | chrome | 0.12 | - | 0 | 0 | n/a | not declared | PASS | (reported) units: no family declared for this page — the repeated-unit check did not run |
| `/en/startseite/therapiegebiete/onkologie/lungenkrebs` | article | - | stitch-live | chrome | 0.1 (0.37) | 1 step(s), 1px (bound 35) | 1 | 0 | n/a | off 0 hidden 0 missing 0 (1 family checked) | PASS | - |
| `/en/startseite/therapiegebiete/cvrm/chronischeniereninsuffizienz` | article | - | stitch-live | chrome | 0.55 (1.83) | 2 step(s), 20px (bound 41) | 20 | 0 | n/a | off 0 hidden 0 missing 0 (1 family checked) | PASS | - |
| `/en/startseite/therapiegebiete/onkologie/eierstockkrebs` | article | - | stitch-live | chrome | 1.32 (2.89) | 3 step(s), 48px (bound 37, tolerance 184) | 16 | 0 | n/a | off 0 hidden 0 missing 0 (1 family checked) | PASS | (reported) offsets within the roster tolerance: 48px total, largest step 16px (strict bound 37px, tolerance 184px) |
| `/en/startseite/therapiegebiete/cvrm/acutecare` | article | - | stitch-live | chrome | 1.6 (3.11) | 6 step(s), 105px (bound 70, tolerance 347) | -39 | 0 | n/a | off 0 hidden 0 missing 0 (1 family checked) | PASS | (reported) offsets within the roster tolerance: 105px total, largest step 40px (strict bound 70px, tolerance 347px) |
| `/en/startseite/therapiegebiete/ri/asthma` | article | - | stitch-live | chrome | 0.92 (4.01) | 2 step(s), 32px (bound 36) | 0 | 0 | n/a | off 0 hidden 0 missing 0 (1 family checked) | PASS | - |
| `/en/startseite/therapiegebiete/onkologie/leberkrebs` | article | - | stitch-live | chrome | 0.4 (4.18) | 1 step(s), 16px (bound 47) | 16 | 0 | n/a | off 0 hidden 0 missing 0 (1 family checked) | PASS | - |
| `/en/startseite/therapiegebiete/ri/copd` | article | - | stitch-live | chrome | 3.63 (5.56) | 12+ step(s), 405px (bound 157, tolerance 783) | 261 | 0 | n/a | off 0 hidden 0 missing 0 (1 family checked) | PASS | (reported) offsets within the roster tolerance: 405px total, largest step 68px (strict bound 157px, tolerance 783px) |
| `/en/startseite/therapiegebiete/onkologie/brustkrebs` | article | - | stitch-live | chrome | 10.61 (14.71) | 6 step(s), 120px (bound 48, tolerance 241) | 120 | 0 | n/a | off 0 hidden 0 missing 0 (1 family checked) | FAIL | pixel aligned 10.61% (unaligned 14.71%) > 10% |
