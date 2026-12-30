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
