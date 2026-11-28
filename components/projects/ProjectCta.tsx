import Link from "next/link";
import { site } from "@/data/site";
import { Deco, Reveal } from "../ui";

// Dark call-to-action band shown at the end of the project pages.
export default function ProjectCta() {
  return (
    <section className="bg-white px-6 py-16">
      <Reveal className="expertise-panel relative mx-auto max-w-6xl overflow-hidden rounded-[28px] bg-navy px-6 py-12 text-center">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/30 blur-3xl"
        />
        <h2 className="relative font-display text-3xl font-extrabold text-white sm:text-4xl">
          Want something like this?
        </h2>
        <p className="relative mx-auto mt-3 max-w-xl text-soft/80">
          Tell me which task takes your time and let&apos;s automate it.
        </p>
        <Link
          href={site.contactHref}
          className="relative mt-7 inline-block rounded-full bg-white px-8 py-4 font-semibold text-navy transition duration-200 hover:scale-105 hover:bg-soft"
        >
          {site.ctaLabel} <Deco>→</Deco>
        </Link>
      </Reveal>
    </section>
  );
}
