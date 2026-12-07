import type { Metadata } from "next";
import JoinForm from "@/components/JoinForm";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Join",
  description: "Play for NY Fanaticos, an amateur football club in Manhattan and Brooklyn.",
};

export default function JoinPage() {
  return (
    <>
      <PageHeader
        title="Play for us"
        subtitle="We're always keen to meet players who want to compete, improve and be part of the club. We play in Manhattan and Brooklyn."
      />

      <section className="bg-background">
        <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
          <div className="max-w-2xl">
            <JoinForm />
            <p className="mt-6 text-sm text-muted">
              Submitting doesn&apos;t guarantee a roster spot. We&apos;ll follow up if there&apos;s a fit.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
