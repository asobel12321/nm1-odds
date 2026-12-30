# Adjusted efficiency production release

- [x] Validate current Group B box scores and reconcile all13 teams.
- [x] Fit opponent-adjusted offense, defense, net efficiency and pace.
- [x] Connect headline odds, fixture probabilities, win-target table and scenarios.
- [x] Preserve cap20, +3 home advantage, standings order and tiebreak rules.
- [x] Validate complete source refreshes and possession-aware cache invalidation.
- [x] Update homepage methodology, README and production documentation.
- [x] Regenerate complete production data and odds snapshots.
- [x] Pass26 tests, typecheck, full lint, build and local HTTP checks.
- [x] Pass GitHub checks, merge PR6 and verify production.

## Review/results

Vitré adjusted net+1.55 per100. Production snapshot top7=73.36%,20,000 simulations, seed20261021. Independent historical efficiency validation is pending. The original39-game comparison was essentially even with the old margin model. Production refreshes retain a complete saved snapshot when FFBB scores and possession inputs disagree.

## 90% homepage target

- [x] Derive the minimum sampled win target from the existing conditional win table.
- [x] Add the target near the hero headline, with its final record and actual estimated chance.
- [x] Verify, merge and confirm the live target updates from model data.

## Best upcoming round
- [x] Preserve official round numbers and compare all outcomes with shared randomness.
- [x] Cache and display the full best-case scenario and conditional top-seven odds.
- [x] Verify round grouping, probability replay, UI and performance; publish and confirm live.


## Best-round review/results

Published PR8 on 23 October 2026. Round 8 best case: Bordeaux, Laval, Lorient, Vitré, Challans and Rennes win; conditional top-seven odds 83.14% versus the unchanged 73.36% headline forecast. All six displayed outcomes reproduce the estimate in the full simulator and API. All 32 tests, typecheck, lint, build, GitHub checks and Vercel deployment passed. Production HTTP and browser inspection passed. Conditional estimates retain existing model and future-score tiebreak limitations; scenario calculations use 5,000 shared-draw simulations per combination.

## Next-game scenarios and compact round outlook

- [x] Calculate cached top-seven odds conditional on a win or loss in Vitré’s next fixture.
- [x] Show win/loss estimates first and a compact best-round estimate with expandable results.
- [x] Verify scenario replay and unchanged baseline; review responsive styles; publish and sync the release.


## Next-game outlook review/results

Published PR9 on 10 November 2026. Current next-game qualification estimates: 78.18% after a win, 58.76% after a loss; best Round 11 80.18%. All previous forecast fields remain exactly unchanged (baseline 69.59%). Required best-round results are collapsed by default in the compact section. All 36 tests, typecheck, lint, build, built-page/API replay, GitHub checks and Vercel deployment passed. Production HTTP confirms all three cards, correct fixture, six collapsed results and 13 standings rows. Browser inspection stopped because the tool could not verify its URL, so no visual/mobile preview is claimed.


## Remove homepage schedule

- [x] Remove the Up next / Vitré schedule sidebar and give the standings the full row.
- [x] Verify the page and production release, then sync the Active checkout.


Removed the homepage schedule/sidebar in PR10. Standings fill the row. Lint, build, GitHub checks and Vercel preview passed; production HTTP confirms the section is absent, with 13 standings rows and all three scenario cards retained.


## NM1 score-based tiebreakers

- [x] Confirm the 2026/27 FFBB rules for tied teams and the phase-one cutoff.
- [x] Use classification points and score-based tiebreaks across the projections.
- [x] Test two-team and multi-team ties, replay scenarios, and verify game win probabilities are unchanged.
- [x] Publish, verify the live methodology and odds, and sync the Active checkout.


### Tiebreak release results

Published PR11 on 11 November 2026. Same-snapshot Vitré odds 69.59% → 70.03%; ratings, win distributions and source data match exactly. All 43 tests, lint, build, GitHub checks and Vercel deployment passed. Local what-if replay matched all three scenarios; production homepage/API report the new version and updated methodology. Exceptional administrative match rulings are outside the projection.


## Restore automatic FFBB refresh

- [x] Diagnose failed Nov 18–20 jobs and compare current FFBB feeds.
- [x] Reproduce venue inversion and missing standings failures; fix source parsing while preserving full score/stat validation.
- [x] Refresh and verify current scores, odds, cache, and daily workflow.
- [x] Deploy, confirm the live update, and sync the Active checkout.


### Refresh repair results

Published PR12 on 21 November 2026. The source had removed standings rows and reversed the Laval–Les Sables venue, colliding the previous fixture IDs. Stable round/pair IDs and score-derived standings restore refresh without relaxing complete box/team-stat validation. Full refresh now validates 75 games; Vitré 6–5, top-seven 70.92%. All 48 tests and patched builds passed in CI/Vercel. Workflow 44899504254 completed refresh/tests/commit successfully; live page and API are current. Next.js 16.4.6 resolves the build advisory. Windows local dependency downloads reset, so local npm ci remains an environment follow-up.


## Win-target display range

- [x] Replace the likely-record window with supported records through the first exact 100% qualification estimate, inclusive.
- [x] Verify and publish; current display ends at 14–10.

## Phase 2 guide
- [x] Verify FFBB Article 1 and distinguish the current 13-team schedule.
- [x] Model the opening record and both sides of each upcoming game.
- [x] Test the shared draws and carry-over calculation.
- [x] Remove redundant finishing-position chart and retain the headline qualify/miss split.
- [x] Add dynamic season-long rooting interests to the Phase 2 introduction.
