import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import PlayerCard from "@/components/PlayerCard";
import SquadLeaders from "@/components/SquadLeaders";
import { positionOrder, playersByPosition } from "@/data/players";
import { getClubData } from "@/lib/clubData";

export const metadata: Metadata = {
  title: "Squad",
  description: "The NY Fanaticos squad, top scorers and most appearances.",
};

export default async function SquadPage() {
  // Inactive (retired) players keep their profile page but aren't listed here.
  const players = (await getClubData()).players.filter((p) => p.active);

  return (
    <>
      <PageHeader title="The Squad" />

      <section className="bg-background">
        <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
          <SquadLeaders players={players} />

          {positionOrder.map((position) => {
            const group = playersByPosition(players, position);
            if (group.length === 0) return null;
            return (
              <div key={position} className="mb-14 last:mb-0">
                <h2 className="font-display text-2xl tracking-wide text-muted sm:text-3xl">{position}s</h2>
                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                  {group.map((p) => (
                    <PlayerCard key={p.id} player={p} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
