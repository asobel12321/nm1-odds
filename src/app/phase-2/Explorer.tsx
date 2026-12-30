"use client";
import { useState } from "react";
import type { PhaseTwo } from "@/lib/phaseTwo";

function pct(value: number) {
  if (value > 0 && value < 0.001) return "<0.1%";
  if (value < 1 && value > 0.999) return ">99.9%";
  return (100 * value).toFixed(1) + "%";
}
function Distribution({ counts, total }: { counts: number[]; total: number }) {
  const max = Math.max(...counts);
  return (
    <div className="bars">
      {counts.map(
        (count, i) =>
          count > 0 && (
            <div key={i} className={count === max ? "peak" : ""}>
              <b>
                {i}–{counts.length - 1 - i}
              </b>
              <span>
                <i style={{ width: pctWidth(count / total) }} />
              </span>
              <strong>{pct(count / total)}</strong>
            </div>
          ),
      )}
    </div>
  );
}
function pctWidth(value: number) {
  return 100 * value + "%";
}

export default function Explorer({ result }: { result: PhaseTwo }) {
  const { baseline, games, opponents, round } = result;
  const [pick, setPick] = useState("");
  const choices = games.flatMap((g) =>
    g.outcomes.map((outcome, i) => ({
      key: g.id + "-" + i,
      label:
        i === 0 ? g.home + " beats " + g.away : g.away + " beats " + g.home,
      outcome,
    })),
  );
  const selected = choices.find((c) => c.key === pick);
  const view = selected?.outcome ?? baseline;
  const { qualified, records, n, lower, together } = view;
  const mode = records.indexOf(Math.max(...records));
  const sorted = [...opponents].sort((a, b) => together[b.id] - together[a.id]);
  return (
    <>
      {games.length > 0 && (
        <div className="picker">
          <label htmlFor="outcome" className="eyebrow">
            TRY ONE RESULT
          </label>
          <select
            id="outcome"
            value={selected?.key ?? ""}
            onChange={(e) => setPick(e.target.value)}
          >
            <option value="">Current projection</option>
            {choices.map((c) => (
              <option key={c.key} value={c.key}>
                {c.label}
              </option>
            ))}
          </select>
          {selected && <button onClick={() => setPick("")}>Reset</button>}
        </div>
      )}
      <div className="opening" aria-live="polite">
        <section className="scorecard">
          <div className="eyebrow">
            {selected?.label ?? "CURRENT PROJECTION"}
          </div>
          <div className="score">
            {qualified ? mode + "–" + (12 - mode) : "—"}
          </div>
          <h2>Most likely Groupe A start</h2>
          <p>
            {qualified
              ? pct(records[mode] / qualified) + " of qualifying simulations"
              : "No qualifying simulations"}
          </p>
          <div className="metric">
            Make the top seven <b>{pct(qualified / n)}</b>
          </div>
          <div className="metric">
            Start 6–6 or better if in{" "}
            <b>
              {qualified
                ? pct(records.slice(6).reduce((a, b) => a + b, 0) / qualified)
                : "—"}
            </b>
          </div>
        </section>
        <section className="paper">
          <h2>Opening record if Vitré qualifies</h2>
          <p>
            {qualified.toLocaleString("en-US")} of {n.toLocaleString("en-US")}{" "}
            simulations reached Groupe A.
          </p>
          <Distribution counts={records} total={qualified} />
        </section>
      </div>
      {games.length > 0 && (
        <section className="rooting">
          <div className="eyebrow green">
            ROUND {round} · ONE GAME AT A TIME
          </div>
          <h2>Who to root for</h2>
          <p>
            The bold number is the chance Vitré{" "}
            <strong>qualifies and starts 7–5 or better</strong> if that team
            wins. We compare 5,000 seasons per side with all other games open.
            Gaps under one percentage point are a toss-up. Select a winner to
            update the chart and opponent table.
          </p>
          <div className="picks">
            {games.map((g) => {
              const close = Math.abs(g.swing) < 0.01;
              const better = g.swing > 0 ? 0 : 1;
              return (
                <article key={g.id}>
                  <div className="eyebrow">
                    {g.date.slice(8, 10)}{" "}
                    {new Date(
                      g.date.slice(0, 10) + "T12:00:00Z",
                    ).toLocaleString("en-GB", {
                      month: "short",
                      timeZone: "UTC",
                    })}{" "}
                    ·{" "}
                    {close
                      ? "TOO CLOSE"
                      : (Math.abs(g.swing) * 100).toFixed(1) + " PT GAP"}
                  </div>
                  <h3>
                    {close
                      ? "Either result"
                      : "Root for " + (better === 0 ? g.home : g.away)}
                  </h3>
                  {g.outcomes.map((o, i) => {
                    const key = g.id + "-" + i;
                    const name = i === 0 ? g.home : g.away;
                    const rival = opponents.find((t) => t.name === name);
                    return (
                      <button
                        key={key}
                        aria-pressed={pick === key}
                        onClick={() => {
                          setPick(pick === key ? "" : key);
                          document.getElementById("outcome")?.focus();
                          document
                            .querySelector(".picker")
                            ?.scrollIntoView({ block: "start" });
                        }}
                      >
                        <span>
                          {name} wins
                          <small>
                            Top 7 · {pct(o.qualified / o.n)}
                            {rival &&
                              " · Vitré vs them " +
                                rival.wins +
                                "–" +
                                rival.losses}
                          </small>
                        </span>
                        <b>{pct(o.winningStart)}</b>
                      </button>
                    );
                  })}
                </article>
              );
            })}
          </div>
        </section>
      )}
      {qualified > 0 && (
        <section className="paper rivals">
          <div className="eyebrow green">
            {selected?.label ?? "CURRENT PROJECTION"}
          </div>
          <h2>Which results might count?</h2>
          <p>
            When Vitré qualifies, how often does each opponent come along? A
            sweep brings two wins. Going 0–2 brings two losses. Unplayed games
            are simulated in the chart above.
          </p>
          <table>
            <thead>
              <tr>
                <th>Opponent</th>
                <th>Vitré so far</th>
                <th>Joins Vitré</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((t) => (
                <tr key={t.id}>
                  <td>{t.name}</td>
                  <td>
                    <b
                      className={
                        t.wins === 2 ? "sweep" : t.losses === 2 ? "swept" : ""
                      }
                    >
                      {t.wins}–{t.losses}
                    </b>
                  </td>
                  <td>{pct(together[t.id] / qualified)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
      {n > qualified && (
        <details className="paper">
          <summary>
            If Vitré misses the top seven · {pct(1 - qualified / n)}
          </summary>
          <p>
            Projected Groupe B start across {n - qualified} simulations,
            assuming the current 13-team pool. Small samples are less reliable.
          </p>
          <Distribution counts={lower} total={n - qualified} />
        </details>
      )}
    </>
  );
}
