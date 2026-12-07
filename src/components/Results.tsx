"use client";

import { useMemo, useState } from "react";
import { outcome, seasonKey, type Match, type Outcome } from "@/data/matches";
import { formatDate } from "@/lib/date";

const ALL = "all";

/** Compact results, grouped by season (most recent first), with an optional season filter. */
export default function Results({ results }: { results: Match[] }) {
  const groups = useMemo(() => {
    const map = new Map<string, Match[]>();
    for (const m of results) map.set(seasonKey(m), [...(map.get(seasonKey(m)) ?? []), m]);
    return [...map.entries()];
  }, [results]);
  const [active, setActive] = useState(ALL);

  if (results.length === 0) {
    return <p className="border border-dashed border-border p-10 text-center text-sm text-muted">No results yet.</p>;
  }

  const shown = active === ALL ? groups : groups.filter(([key]) => key === active);

  return (
    <div>
      <select
        value={active}
        onChange={(e) => setActive(e.target.value)}
        aria-label="Season"
        className="border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-accent focus:outline-none"
      >
        <option value={ALL}>All seasons</option>
        {groups.map(([key]) => (
          <option key={key} value={key}>
            {key}
          </option>
        ))}
      </select>

      <div className="mt-8 space-y-12">
        {shown.map(([key, matches]) => {
          const r = summarize(matches);
          return (
            <div key={key}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="font-display text-2xl tracking-wide">
                  {matches[0].competition} <span className="text-muted">· {matches[0].season}</span>
                </h3>
                <p className="text-xs uppercase tracking-[0.15em] text-muted">
                  {matches.length} played · {r.W}W {r.D}D {r.L}L · {r.gf}–{r.ga}
                </p>
              </div>
              <ul className="mt-3 divide-y divide-border border-y border-border">
                {matches.map((m) => (
                  <ResultRow key={m.id} match={m} />
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function summarize(matches: Match[]) {
  const r = { W: 0, D: 0, L: 0, gf: 0, ga: 0 };
  for (const m of matches) {
    const o = outcome(m);
    if (o) r[o] += 1;
    r.gf += m.nyFanaticosScore ?? 0;
    r.ga += m.opponentScore ?? 0;
  }
  return r;
}

const outcomeStyle: Record<Outcome, string> = {
  W: "bg-emerald-500/15 text-emerald-400",
  D: "bg-foreground/10 text-muted",
  L: "bg-accent/15 text-accent",
};

function ResultRow({ match: m }: { match: Match }) {
  const o = outcome(m);
  const meta = [formatDate(m.date), m.stage, m.note]
    .filter(Boolean)
    .join(" · ");
  const pens = m.penaltiesFor !== null && m.penaltiesAgainst !== null ? `${m.penaltiesFor}–${m.penaltiesAgainst} pens` : null;

  return (
    <li className="grid grid-cols-[auto_1fr_auto] items-center gap-4 py-4">
      <span
        className={`flex h-8 w-8 items-center justify-center font-display text-base ${o ? outcomeStyle[o] : "text-muted"}`}
        aria-label={o === "W" ? "Win" : o === "L" ? "Loss" : o === "D" ? "Draw" : undefined}
      >
        {o ?? "–"}
      </span>

      <div className="min-w-0">
        <div className="truncate font-display text-lg tracking-wide sm:text-xl">
          {m.opponent}
          {m.forfeit && <span className="ml-2 align-middle font-sans text-[10px] uppercase tracking-wide text-muted">Forfeit</span>}
        </div>
        <div className="truncate text-xs text-muted">{meta}</div>
        {m.scorers.length > 0 && (
          <div className="mt-0.5 truncate text-xs text-foreground/60">
            {m.scorers.map((s) => (s.goals > 1 ? `${s.name} ×${s.goals}` : s.name)).join(", ")}
          </div>
        )}
      </div>

      <div className="text-right">
        <div className="font-display text-2xl leading-none">
          {m.nyFanaticosScore ?? "–"}–{m.opponentScore ?? "–"}
        </div>
        {pens && <div className="mt-1 text-[10px] uppercase tracking-wide text-muted">{pens}</div>}
      </div>
    </li>
  );
}
