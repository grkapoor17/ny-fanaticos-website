import type { Metadata } from "next";
import MatchCard from "@/components/MatchCard";
import PageHeader from "@/components/PageHeader";
import Results from "@/components/Results";
import { INSTAGRAM_URL } from "@/data/club";
import { getClubData } from "@/lib/clubData";

export const metadata: Metadata = {
  title: "Matches",
  description: "Upcoming fixtures and results for NY Fanaticos.",
};

export default async function MatchesPage() {
  const { fixtures, results } = await getClubData();

  return (
    <>
      <PageHeader title="Matches" />

      <section className="bg-background">
        <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
          <h2 className="font-display text-3xl">Upcoming</h2>
          <div className="mt-6 space-y-4">
            {fixtures.length > 0 ? (
              fixtures.map((m) => <MatchCard key={m.id} match={m} />)
            ) : (
              <p className="border border-dashed border-border p-8 text-center text-sm text-muted">
                No fixtures confirmed yet. Follow{" "}
                <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer noopener" className="text-accent">
                  @nyfanaticos
                </a>{" "}
                for updates.
              </p>
            )}
          </div>

          <h2 className="font-display mt-16 text-3xl">Results</h2>
          <div className="mt-6">
            <Results results={results} />
          </div>
        </div>
      </section>
    </>
  );
}
