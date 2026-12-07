import Image from "next/image";
import Link from "next/link";
import MatchCard from "@/components/MatchCard";
import type { Match } from "@/data/matches";
import { getClubData } from "@/lib/clubData";
import { honours, sponsor, INSTAGRAM_URL } from "@/data/club";
import hero from "@/assets/hero.jpg";
import champions from "@/assets/champions.jpg";
import lydiasLogo from "@/assets/lydias-logo.png";

export default async function Home() {
  const { fixtures, results } = await getClubData();
  const nextMatch = fixtures[0] ?? null;
  const latestResult = results[0] ?? null;
  const latestHonour = honours[0] ?? null;

  return (
    <>
      {/* HERO */}
      <section className="relative flex h-[85vh] min-h-[560px] items-end overflow-hidden">
        <Image
          src={hero}
          alt="NY Fanaticos playing at dusk with the Manhattan skyline behind"
          fill
          preload
          placeholder="blur"
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-14 sm:px-8 sm:pb-20">
          <p className="text-xs uppercase tracking-[0.3em] text-accent">New York City</p>
          <h1 className="font-display mt-3 text-[16vw] leading-[0.85] sm:text-[10vw] lg:text-[8rem]">NY Fanaticos</h1>
          <p className="mt-4 max-w-xl text-lg text-foreground/80 sm:text-xl">Football. New York City. Together.</p>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold uppercase tracking-wide">
            <Link href="/matches" className="transition-colors hover:text-accent">
              Matches →
            </Link>
            <Link href="/join" className="text-foreground/80 transition-colors hover:text-accent">
              Play for us →
            </Link>
          </div>
        </div>
      </section>

      {/* NEXT MATCH / LATEST RESULT */}
      <section className="bg-background">
        <div
          className={`mx-auto grid gap-10 px-5 py-16 sm:px-8 sm:py-20 ${
            nextMatch && latestResult ? "max-w-7xl lg:grid-cols-2" : "max-w-3xl"
          }`}
        >
          {nextMatch && <MatchBlock label="Next Match" match={nextMatch} />}
          {latestResult && <MatchBlock label="Latest Result" match={latestResult} />}
          {!nextMatch && (
            <p className="text-center text-sm text-muted">
              Next fixture to be confirmed. Follow{" "}
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer noopener" className="text-accent">
                @nyfanaticos
              </a>{" "}
              for updates.
            </p>
          )}
        </div>
      </section>

      {/* HONOURS */}
      {latestHonour && (
        <section className="border-t border-border bg-background-alt">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-8 sm:py-20 md:grid-cols-[2fr_3fr] md:items-center md:gap-14">
            <Image
              src={champions}
              alt={`NY Fanaticos with the ${latestHonour.competition} trophy`}
              placeholder="blur"
              sizes="(min-width: 768px) 40vw, 100vw"
              className="aspect-[4/5] w-full object-cover"
            />
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-accent">
                {latestHonour.season} · {latestHonour.competition}
              </p>
              <h2 className="font-display mt-3 text-5xl leading-[0.9] sm:text-7xl">{latestHonour.result}.</h2>
              <p className="mt-6 max-w-lg text-lg text-foreground/80">
                Top of the group, through the knockouts, and the trophy at the end of it.
              </p>
              <Link
                href="/club"
                className="mt-6 inline-block text-sm font-semibold uppercase tracking-wide text-accent"
              >
                The Club →
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* SPONSOR */}
      <section className="border-t border-border bg-background">
        <a
          href={sponsor.url}
          target="_blank"
          rel="noreferrer noopener"
          className="mx-auto flex max-w-7xl items-center justify-center gap-5 px-5 py-10 text-sm uppercase tracking-[0.2em] text-muted transition-colors hover:text-foreground sm:px-8"
        >
          Supported by
          <Image src={lydiasLogo} alt={sponsor.name} sizes="200px" className="h-14 w-auto rounded-md bg-white px-3 py-2" />
        </a>
      </section>
    </>
  );
}

function MatchBlock({ label, match }: { label: string; match: Match }) {
  return (
    <div>
      <h2 className="text-xs uppercase tracking-[0.3em] text-muted">{label}</h2>
      <div className="mt-4">
        <MatchCard match={match} />
      </div>
    </div>
  );
}
