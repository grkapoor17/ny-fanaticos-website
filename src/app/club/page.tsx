import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { honours, sponsor, staff, CONTACT_EMAIL } from "@/data/club";
import team from "@/assets/team.jpg";
import lydias from "@/assets/lydias.jpg";
import reshma from "@/assets/reshma.jpg";

export const metadata: Metadata = {
  title: "Club",
  description: "The story, honours and partners of NY Fanaticos, an amateur football club in New York City.",
};

const staffPhotos: Record<string, typeof reshma> = { reshma };

export default function ClubPage() {
  return (
    <>
      <PageHeader title="The Club" />

      {/* STORY */}
      <section className="bg-background">
        <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
          <Image
            src={team}
            alt="The NY Fanaticos squad"
            placeholder="blur"
            preload
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="aspect-[16/9] w-full object-cover"
          />
          <div className="mt-10 max-w-2xl space-y-4 text-lg text-foreground/80">
            <p>
              NY Fanaticos started as a group of friends who wanted to play football. It&apos;s grown into a
              competitive 7-a-side club playing multiple NYC leagues, mostly in Manhattan and Brooklyn.
            </p>
            <p>
              No training ground, no academy. Just New York pitches, late-night kickoffs and a group that keeps
              showing up. We play to win, but the club has always been about the people around it.
            </p>
          </div>
          <Link href="/join" className="mt-6 inline-block text-sm font-semibold uppercase tracking-wide text-accent">
            Play for us →
          </Link>
        </div>
      </section>

      {/* HONOURS */}
      <Section title="Honours" alt>
        <ul className="divide-y divide-border border-y border-border">
          {honours.map((h) => (
            <li key={`${h.season}-${h.competition}`} className="flex items-center justify-between gap-4 py-5">
              <div>
                <div className="font-display text-xl tracking-wide">{h.competition}</div>
                <div className="text-sm text-muted">{h.season}</div>
              </div>
              <div className="text-sm font-semibold uppercase tracking-wide text-accent">{h.result}</div>
            </li>
          ))}
        </ul>
      </Section>

      {/* PARTNERS */}
      <Section id="partners" title="Partners">
        <div className="grid gap-8 md:grid-cols-[2fr_3fr] md:items-center md:gap-12">
          <Image
            src={lydias}
            alt="Two NY Fanaticos players outside Lydia's"
            placeholder="blur"
            sizes="(min-width: 768px) 400px, 100vw"
            className="aspect-[4/5] w-full object-cover"
          />
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-muted">Primary sponsor</p>
            <h3 className="font-display mt-2 text-4xl">{sponsor.name}</h3>
            <p className="mt-4 text-lg text-foreground/80">{sponsor.description}</p>
            <a
              href={sponsor.url}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-5 inline-block text-sm font-semibold uppercase tracking-wide text-accent"
            >
              Visit Lydia&apos;s →
            </a>
            <p className="mt-10 border-t border-border pt-6 text-sm text-muted">
              Local business interested in jersey, social or matchday sponsorship?{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-foreground underline-offset-4 hover:underline">
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>
        </div>
      </Section>

      {/* BEHIND THE CLUB */}
      <Section title="Behind the Club" alt>
        <ul className="flex flex-wrap gap-x-10 gap-y-6">
          {staff.map((s) => (
            <li key={s.id} className="flex items-center gap-4">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full bg-background">
                {staffPhotos[s.id] && (
                  <Image src={staffPhotos[s.id]} alt={s.name} fill sizes="64px" className="object-cover" />
                )}
              </div>
              <div>
                <div className="font-display text-xl tracking-wide">{s.name}</div>
                <div className="text-sm text-muted">{s.role}</div>
              </div>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}

function Section({
  id,
  title,
  alt = false,
  children,
}: {
  id?: string;
  title: string;
  alt?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`scroll-mt-20 border-t border-border ${alt ? "bg-background-alt" : "bg-background"}`}>
      <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
        <h2 className="font-display text-3xl sm:text-4xl">{title}</h2>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}
