import Image from "next/image";
import Link from "next/link";
import { navLinks, site } from "@/data/site";
import MobileMenu from "./MobileMenu";
import SectionLink from "./SectionLink";
import { Deco } from "./ui";

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-navy/10 bg-white">
      <nav className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" aria-label={`${site.name} - home`} className="shrink-0">
          <Image
            src="/images/logo.png"
            alt={`${site.name} logo`}
            width={512}
            height={512}
            priority
            sizes="(min-width: 640px) 48px, 40px"
            className="h-10 w-10 object-contain sm:h-12 sm:w-12"
          />
        </Link>
        <ul className="hidden gap-8 text-sm font-medium text-ink md:flex">
          {navLinks.map(([label, href]) => (
            <li key={href}>
              <SectionLink
                href={href}
                className="transition-colors hover:text-accent"
              >
                {label}
              </SectionLink>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <SectionLink
            href={site.contactHref}
            className="inline-flex min-h-11 items-center gap-1 rounded-full bg-accent-deep px-5 py-2 text-sm font-semibold text-white transition duration-200 hover:scale-105 hover:bg-accent-darkest"
          >
            Hire me <Deco>→</Deco>
          </SectionLink>
          <MobileMenu links={navLinks} />
        </div>
      </nav>
    </header>
  );
}
