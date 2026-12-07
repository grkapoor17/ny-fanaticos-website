import type { Match } from "@/data/matches";
import { formatDate } from "@/lib/date";

/**
 * One match as a card: the score for a result, "vs" plus date/time/venue for
 * a fixture. Used for the home page's latest result / next match and for
 * upcoming fixtures on /matches.
 */
export default function MatchCard({ match }: { match: Match }) {
  const isResult = match.status === "final";
  const when = [formatDate(match.date) ?? "Date TBD", match.time, match.venue].filter(Boolean).join(" · ");

  return (
    <div className="border border-border bg-background-alt p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs uppercase tracking-[0.2em] text-muted">
        <span>
          <span className="text-accent">{match.competition}</span> · {match.stage}
        </span>
        <span>{match.season}</span>
      </div>

      <div className="mt-6 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
        <div className="text-right font-display text-2xl leading-none tracking-wide sm:text-3xl">NY Fanaticos</div>
        {isResult ? (
          <div className="font-display text-3xl leading-none sm:text-5xl">
            {match.nyFanaticosScore ?? "–"}
            <span className="mx-2 text-muted">–</span>
            {match.opponentScore ?? "–"}
          </div>
        ) : (
          <div className="font-display px-2 text-lg text-muted sm:text-2xl">vs</div>
        )}
        <div className="font-display text-2xl leading-none tracking-wide text-foreground/90 sm:text-3xl">
          {match.opponent}
        </div>
      </div>

      <div className="mt-5 space-y-1 text-center text-sm text-muted">
        <p>
          {isResult ? formatDate(match.date) : when}
          {match.forfeit && <span className="ml-2 border border-border px-2 py-0.5 text-[10px] uppercase">Forfeit</span>}
        </p>
        {match.penaltiesFor !== null && match.penaltiesAgainst !== null && (
          <p>
            Penalties {match.penaltiesFor}–{match.penaltiesAgainst}
          </p>
        )}
        {match.scorers.length > 0 && (
          <p className="text-foreground/70">
            {match.scorers.map((s) => (s.goals > 1 ? `${s.name} ${s.goals}` : s.name)).join(", ")}
          </p>
        )}
        {match.note && <p>{match.note}</p>}
      </div>
    </div>
  );
}
