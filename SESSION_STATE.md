# Session State

## Objective
Show supported final records only through the first exact 100% qualification estimate.

## Branch
codex/win-target-release; canonical checkout C:/Users/asobe/Projects/Active/nm1-odds.

## Current Status
Published 30 December 2026 through PR13, merged as 75b4b0ab852eccbfb4c941c39be8c99135ef1514. Production shows 11–13, 12–12, 13–11 and 14–10, ending there.

## Files Changed
src/app/page.tsx, tasks/todo.md, SESSION_STATE.md.

## Accomplishments
Removed the expected-wins display window. Preserve the minimum 100 samples and include rows through the first exact zero miss probability. Calculations are unchanged.

## Things Tried
Local build unavailable because worktree dependencies were not installed. GitHub and Vercel provided successful full build and test verification.

## Things Learned
The current first exact 100% estimate is 14–10. Rounded percentages do not determine the cutoff.

## Known Issues
A 100% sampled estimate is not a mathematical clinch. Local worktree npm ci remains needed for local builds.

## Verification Run
GitHub tests/build and Vercel: PASS. Production HTTP: PASS, exact four expected rows and no 15–9 row. Whitespace checks: PASS.

## Next Steps
Release complete; Active checkout synced.

## Phase 2 guide · 30 December 2026
Branch codex/phase-two. Added /phase-2, homepage navigation, a shared sampler result accessor and carry-over tests. All 50 local tests passed. Article 1 retains direct results between same-group teams. Lower-group projections assume the actual 13-team schedule. Verify the hosted build and live route after merge.

## Qualification-only homepage
Phase 2 guide verified live in PR14, including scenario selection and reset. On codex/qualification-only the homepage keeps the qualify/miss split and drops the finish histogram and unused styles. Simulation and standings unchanged.

## Phase 2 rooting summary
codex/rooting-summary adds season-wide guidance near the top of /phase-2. Baseline simulations compare qualifying with 7+ carried wins across each non-Vitré fixture. Highlight up to three clubs per direction averaging at least one percentage point. Current leaders are Angers for and Lorient against. No projection parameters changed.
