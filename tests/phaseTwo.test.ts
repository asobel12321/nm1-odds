import test from "node:test";
import assert from "node:assert/strict";
import { loadData, findFocusTeamId } from "../src/lib/data";
import { buildPhaseTwo } from "../src/lib/phaseTwo";
import { simulateSeason } from "../src/lib/simulate";
import { DEFAULT_SEED } from "../src/lib/competition";

test("each season retains only same-group opponents and reproduces top-seven odds", () => {
  const data = loadData();
  const focus = findFocusTeamId(data);
  const result = buildPhaseTwo(data, 300);
  assert.ok(
    result.interests.every((t) => t.id !== focus && Number.isFinite(t.impact)),
  );
  assert.equal(result.interests.length, data.teams.length - 1);
  const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
  for (const view of [
    result.baseline,
    ...result.games.flatMap((g) => g.outcomes),
  ]) {
    assert.equal(sum(view.records), view.qualified);
    assert.equal(sum(view.lower), view.n - view.qualified);
    assert.equal(sum(Object.values(view.together)), 6 * view.qualified);
    assert.equal(view.records.length, 13);
    assert.equal(view.lower.length, 11);
    assert.equal(view.winningStart, sum(view.records.slice(7)) / view.n);
  }
  const expected = simulateSeason(data, {
    simulations: 300,
    seed: DEFAULT_SEED,
    homeAdv: 3,
    probabilityScale: 10,
  });
  assert.ok(
    Math.abs(result.baseline.qualified / 300 - expected.playoffOdds[focus]) <
      0.01,
  );
});
test("a completed season keeps both direct results against the six other qualifiers", () => {
  const data = loadData();
  const focus = findFocusTeamId(data);
  const picked = data.teams
    .filter((t) => t.id !== focus)
    .slice(0, 6)
    .map((t) => t.id);
  for (const g of data.games) {
    g.played = true;
    const homeWins =
      g.home === focus
        ? picked.includes(g.away)
        : g.away !== focus || !picked.includes(g.home);
    g.homeScore = homeWins ? 80 : 70;
    g.awayScore = homeWins ? 70 : 80;
  }
  data.teams.forEach((t, i) => {
    t.points = t.id === focus ? 48 : 40 - i;
  });
  const result = buildPhaseTwo(data, 10);
  assert.equal(result.baseline.records[12], 10);
  assert.equal(result.games.length, 0);
  assert.ok(result.interests.every((t) => t.impact === 0));
});
