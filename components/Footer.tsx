import Image from "next/image";
import SectionLink from "./SectionLink";
import { navLinks, site, socials, type SocialId } from "@/data/site";
import { SiFiverr, SiUpwork } from "react-icons/si";
import { Deco, Reveal } from "./ui";

const heading =
  "font-display text-xs font-semibold uppercase tracking-[0.2em] text-soft/70";
const iconButton =
  "grid h-12 w-12 place-items-center rounded-full border border-white/20 bg-white/[0.07] text-white transition duration-300 hover:-translate-y-1 hover:border-white hover:bg-white hover:text-navy hover:shadow-[0_12px_28px_rgba(37,99,235,0.55)] motion-reduce:transition-none motion-reduce:hover:translate-y-0";

function Icon({ name }: { name: SocialId }) {
  switch (name) {
    case "github":
      return (
        <svg aria-hidden viewBox="0 0 16 16" className="h-5 w-5 fill-current">
          <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5 fill-current">
          <path d="M5 2.75a2.35 2.35 0 1 1 0 4.7 2.35 2.35 0 0 1 0-4.7zM3 9.25h4V21H3zM9.5 9.25h3.8v1.6h.05c.55-1 1.85-2.05 3.8-2.05 4.05 0 4.85 2.65 4.85 6.1V21h-4v-5.4c0-1.3 0-2.9-1.75-2.9s-2.05 1.35-2.05 2.8V21H9.5z" />
        </svg>
      );
    case "instagram":
      return (
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
        >
          <rect x="3" y="3" width="18" height="18" rx="5.5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none" />
        </svg>
      );
    // The Fiverr and Upwork marks are wide, so they are drawn a little larger.
    case "fiverr":
      return <SiFiverr aria-hidden className="h-7 w-7" />;
    case "upwork":
      return <SiUpwork aria-hidden className="h-6 w-6" />;
  }
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-accent-deep text-soft/80">
      {/* top light line + ambient glow */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-accent to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-accent/25 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -right-16 h-96 w-96 rounded-full bg-accent/20 blur-3xl"
      />

      {/* the deep bottom space keeps the chat button off the last line */}
      <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-16">
        <Reveal className="grid gap-12 text-center md:grid-cols-[1.3fr_0.8fr_1.1fr] md:text-left">
          {/* identity */}
          <div>
            <div className="flex flex-col items-center gap-3 md:flex-row">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-white shadow-[0_12px_28px_rgba(37,99,235,0.45)]">
                <Image
                  src="/images/logo.png"
                  alt={`${site.name} logo`}
                  width={512}
                  height={512}
                  sizes="48px"
                  className="h-12 w-12 object-contain"
                />
              </span>
              <div>
                <p className="font-display text-xl font-extrabold text-white">
                  {site.name}
                </p>
                <p className="text-sm">{site.role}</p>
              </div>
            </div>
            <p className="mx-auto mt-5 max-w-xs text-sm leading-relaxed md:mx-0">
              I build AI workflows, agents and chatbots that take repetitive
              work off your plate.
            </p>
          </div>

          {/* quick links */}
          <nav aria-label="Footer">
            <p className={heading}>Quick Links</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-sm md:grid-cols-1">
              {navLinks.map(([label, href]) => (
                <li key={href}>
                  <SectionLink
                    href={href}
                    className="inline-block transition hover:translate-x-1 hover:text-white motion-reduce:transition-none motion-reduce:hover:translate-x-0"
                  >
                    {label}
                  </SectionLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* connect */}
          <div>
            <p className={heading}>Connect With Me</p>
            <ul className="mt-5 flex flex-wrap justify-center gap-3 md:justify-start">
              {socials
                .filter((s) => s.url)
                .map((s) => (
                  <li key={s.id}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${s.label} profile (opens in a new tab)`}
                      title={s.label}
                      className={iconButton}
                    >
                      <Icon name={s.id} />
                    </a>
                  </li>
                ))}
            </ul>
            <div className="mt-6">
              <SectionLink
                href={site.contactHref}
                className="inline-block rounded-full bg-white px-7 py-3 text-sm font-semibold text-navy shadow-[0_12px_24px_rgba(0,0,0,0.25)] transition duration-200 hover:scale-105 hover:bg-soft"
              >
                {site.ctaLabel} <Deco>→</Deco>
              </SectionLink>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 flex flex-col items-center gap-4 border-t border-white/15 pt-6 text-center text-xs md:flex-row md:justify-between">
          <p>© {site.name}. All rights reserved.</p>
          <a href="#top" className="font-semibold transition hover:text-white">
            Back to top <Deco>↑</Deco>
          </a>
        </div>
      </div>
    </footer>
  );
}
