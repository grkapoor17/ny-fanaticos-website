import Image from "next/image";
import Link from "next/link";
import { CONTACT_EMAIL, INSTAGRAM_URL } from "@/data/club";
import crest from "@/assets/crest.jpg";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <Link href="/" className="flex items-center gap-2.5 font-display text-xl tracking-wide">
          <Image src={crest} alt="" width={28} height={28} className="rounded-full" />
          NY Fanaticos
        </Link>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-muted">
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer noopener" className="hover:text-foreground">
            @nyfanaticos
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-foreground">
            {CONTACT_EMAIL}
          </a>
          <span>&copy; {new Date().getFullYear()} NY Fanaticos</span>
        </div>
      </div>
    </footer>
  );
}
