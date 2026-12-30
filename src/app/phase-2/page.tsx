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
  ["phase-two-v1", JSON.stringify(MODEL_CONFIG)],
  { revalidate: 3600 },
);

export default async function PhaseTwoPage() {
  const { data, dataAgeDays } = await loadSnapshot();
  const result = await project(data);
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
