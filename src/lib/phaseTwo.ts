import { nextScenarioRound } from "./bestCase";
import { DEFAULT_SEED, PLAYOFF_CUTOFF } from "./competition";
import { findFocusTeamId } from "./data";
import {
  createProjectionModel,
  DEFAULT_HOME_ADV,
  DEFAULT_PROBABILITY_SCALE,
} from "./projectionModel";
import { createRng } from "./rng";
import { createSeasonSampler } from "./seasonSampler";
import type { DataFile, Game, GameResult } from "./types";

export function buildPhaseTwo(data: DataFile, simulations = 20000) {
  const focus = findFocusTeamId(data);
  const forecast = data.games.some((g) => !g.played)
    ? createProjectionModel(data).forecast
    : () => {
        throw new Error("No fixtures remaining");
      };
  const versus = data.games.filter((g) => g.home === focus || g.away === focus);
  const opponent = (g: Game) => (g.home === focus ? g.away : g.home);
  const past = versus.filter((g) => g.played);
  const base = Object.fromEntries(data.teams.map((t) => [t.id, 0]));
  for (const g of past) {
    if (g.homeScore! > g.awayScore! === (g.home === focus)) base[opponent(g)]++;
  }
  const opponents = data.teams
    .filter((t) => t.id !== focus)
    .map((t) => ({
      id: t.id,
      name: t.name,
      wins: base[t.id],
      losses: past.filter((g) => opponent(g) === t.id).length - base[t.id],
    }));
  // Compare both outcomes of every non-Vitré fixture in the baseline draws.
  const fixtures = data.games
    .filter((g) => !g.played && g.home !== focus && g.away !== focus)
    .map((g) => ({ g, homeCount: 0, homeSuccess: 0, awaySuccess: 0 }));
  function run(n: number, game?: Game, side?: GameResult) {
    const sampler = createSeasonSampler(
      data,
      {
        simulations: n,
        seed: DEFAULT_SEED,
        homeAdv: DEFAULT_HOME_ADV,
        probabilityScale: DEFAULT_PROBABILITY_SCALE,
        forcedOutcomes: game && side ? { [game.id]: side } : {},
      },
      forecast,
    );
    const lots = createRng(DEFAULT_SEED + 1);
    const records = Array<number>(2 * PLAYOFF_CUTOFF - 1).fill(0);
    const lower = Array<number>(
      2 * (data.teams.length - PLAYOFF_CUTOFF) - 1,
    ).fill(0);
    const together = Object.fromEntries(opponents.map((t) => [t.id, 0]));
    let qualified = 0;
    for (let i = 0; i < n; i++) {
      const wins = sampler.sampleWins();
      const { rankedIds, unresolvedGroups } = sampler.rank(wins);
      const top = rankedIds.slice(0, PLAYOFF_CUTOFF);
      // Draw lots only when a fully unresolved tie straddles seventh.
      for (const group of unresolvedGroups) {
        const places = group.filter((id) => top.includes(id)).length;
        if (!places || places === group.length) continue;
        const pool = [...group];
        for (let j = 0; j < top.length; j++) {
          if (group.includes(top[j]))
            top[j] = pool.splice(Math.floor(lots() * pool.length), 1)[0];
        }
      }
      const upper = top.includes(focus);
      if (upper) {
        qualified++;
        for (const id of top) if (id !== focus) together[id]++;
      }
      let carried = 0;
      for (const g of versus) {
        if (top.includes(opponent(g)) !== upper) continue;
        const homeWon = g.played
          ? g.homeScore! > g.awayScore!
          : sampler.homeWon(g.id);
        if (homeWon === (g.home === focus)) carried++;
      }
      (upper ? records : lower)[carried]++;
      if (!game) {
        const success = upper && carried >= PLAYOFF_CUTOFF;
        for (const f of fixtures) {
          if (sampler.homeWon(f.g.id)) {
            f.homeCount++;
            if (success) f.homeSuccess++;
          } else if (success) f.awaySuccess++;
        }
      }
    }
    return {
      n,
      qualified,
      records,
      lower,
      together,
      winningStart:
        records.slice(PLAYOFF_CUTOFF).reduce((a, b) => a + b, 0) / n,
    };
  }
  const baseline = run(simulations);
  const interests = opponents
    .map((team) => {
      const swings = fixtures
        .filter(
          (f) =>
            (f.g.home === team.id || f.g.away === team.id) &&
            f.homeCount >= 100 &&
            simulations - f.homeCount >= 100,
        )
        .map((f) => {
          const diff =
            f.homeSuccess / f.homeCount -
            f.awaySuccess / (simulations - f.homeCount);
          return f.g.home === team.id ? diff : -diff;
        });
      const impact =
        swings.reduce((sum, x) => sum + x, 0) / (swings.length || 1);
      return { ...team, impact };
    })
    .sort((a, b) => b.impact - a.impact);
  const names = Object.fromEntries(data.teams.map((t) => [t.id, t.name]));
  const round = nextScenarioRound(data);
  const games = (round?.games ?? [])
    .map((g) => {
      const n = Math.min(simulations, 5000);
      const home = run(n, g, "home");
      const away = run(n, g, "away");
      return {
        id: g.id,
        date: g.date,
        home: names[g.home],
        away: names[g.away],
        outcomes: [home, away],
        swing: home.winningStart - away.winningStart,
      };
    })
    .sort((a, b) => Math.abs(b.swing) - Math.abs(a.swing));
  return { interests, baseline, games, round: round?.roundNumber, opponents };
}
export type PhaseTwo = ReturnType<typeof buildPhaseTwo>;
