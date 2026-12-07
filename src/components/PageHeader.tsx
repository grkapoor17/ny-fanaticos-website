/** Compact page title (the home page is the only one with a full photo hero). */
export default function PageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <section className="bg-background pt-28 sm:pt-32">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <h1 className="font-display text-5xl leading-none sm:text-7xl">{title}</h1>
        {subtitle && <p className="mt-3 max-w-2xl text-base text-foreground/70 sm:text-lg">{subtitle}</p>}
      </div>
    </section>
  );
}
