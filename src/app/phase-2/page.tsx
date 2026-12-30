import Link from "next/link";
import { unstable_cache } from "next/cache";
import { loadSnapshot } from "@/lib/snapshot";
import { buildPhaseTwo } from "@/lib/phaseTwo";
import { MODEL_CONFIG } from "@/lib/projectionModel";
import { SOURCE_URL } from "@/lib/competition";
import Explorer from "./Explorer";
import "./guide.css";

export const metadata = {
  title: "Vitré · Phase 2 starting record & rooting guide",
};
export const dynamic = "force-dynamic";
export const maxDuration = 60;
const project = unstable_cache(
  async (data: Parameters<typeof buildPhaseTwo>[0]) => buildPhaseTwo(data),
  ["phase-two-rooting-v2", JSON.stringify(MODEL_CONFIG)],
  { revalidate: 3600 },
);

export default async function PhaseTwoPage() {
  const { data, dataAgeDays } = await loadSnapshot();
  const result = await project(data);
  const favorites = result.interests
    .filter((t) => t.impact >= 0.01)
    .slice(0, 3);
  const rivals = result.interests
    .filter((t) => t.impact <= -0.01)
    .reverse()
    .slice(0, 3);
  const names = new Intl.ListFormat("en", { type: "conjunction" });
  const best = favorites[0],
    worst = rivals[0];
  const date = new Date(data.updated).toLocaleDateString("en-GB", {
    timeZone: "Europe/Paris",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  return (
    <div className="site-shell">
      <nav className="site-nav wrap">
        <Link href="/" className="brand">
          <span className="brand-mark">V</span> VITRÉ{" "}
          <span className="brand-sub">/ THE TOP SEVEN RACE</span>
        </Link>
        <Link href="/" className="phase-link">
          ← Top seven odds
        </Link>
      </nav>
      <main className="wrap guide">
        <header className="intro">
          <span className="eyebrow">NM1 · {data.season} · PHASE 2</span>
          <span className="data-date">Data checked {date}</span>
        </header>
        {dataAgeDays > 2 && (
          <p className="stale-note">
            Saved snapshot from {date}. Later results are missing.
          </p>
        )}
        <h1>
          What carries <em>over?</em>
        </h1>
        <p className="lead">
          Finish in the top seven and Vitré takes both results against each of
          the other six qualifiers into Groupe A. That’s 12 games on the board
          before tipoff.
        </p>
        {(best || worst) && (
          <aside className="season-guide">
            <h2>Who to root for the rest of the way</h2>
            <p>
              When Vitré isn’t playing,{" "}
              {best && (
                <>
                  root for{" "}
                  <strong className="sweep">
                    {names.format(favorites.map((t) => t.name))}
                  </strong>
                </>
              )}
              {best && worst && " and "}
              {worst && (
                <>
                  root against{" "}
                  <strong className="swept">
                    {names.format(rivals.map((t) => t.name))}
                  </strong>
                </>
              )}
              .
              {best?.wins === 2 && worst?.losses === 2 && (
                <>
                  {" "}
                  If {best.name} qualifies alongside Vitré instead of{" "}
                  {worst.name}, Vitré carries over two wins instead of two
                  losses.
                </>
              )}
            </p>
          </aside>
        )}
        <Explorer result={result} />
        <section className="rules">
          <h2>How Phase 2 works</h2>
          <p>
            The top seven from each pool join Groupe A. Vitré keeps its results
            against fellow qualifiers and plays the seven newcomers home and
            away. After those 14 new games, first place wins the title and
            places 2–9 enter the playoffs.
          </p>
          <p>
            The season guide compares Vitré’s chances of qualifying and starting
            7–5 or better when each team wins versus loses, averaged across its
            remaining games against other clubs. It lists up to three teams each
            way with an average swing of at least one percentage point.
          </p>
          <p>
            The model plays out Phase 1 with the same adjusted ratings, home
            advantage and score-based tiebreaks as the main page. It draws lots
            for unresolved cutoff ties, then counts only games against teams in
            Vitré’s new group. The published format assumes 14 teams per pool.
            The current Group B schedule has 13, so the lower projection uses
            five fellow teams and 10 results, subject to FFBB confirmation.
          </p>
          <a href="https://api.ffbb.app/assets/98830834-2257-4aa4-adef-01d602c49ac6">
            FFBB rules · Article 1 ↗
          </a>{" "}
          · <a href={SOURCE_URL}>Official results ↗</a>
        </section>
      </main>
    </div>
  );
}
