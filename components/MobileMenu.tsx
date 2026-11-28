"use client";

import { useState } from "react";
import SectionLink from "./SectionLink";

export default function MobileMenu({ links }: { links: string[][] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="md:hidden">
      <button
        suppressHydrationWarning
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Close menu" : "Open menu"}
        className="grid h-11 w-11 place-items-center rounded-full text-navy"
      >
        <span className="relative block h-3.5 w-5">
          <span
            className={`absolute left-0 h-0.5 w-5 bg-current transition-all ${
              open ? "top-1.5 rotate-45" : "top-0"
            }`}
          />
          <span
            className={`absolute left-0 top-1.5 h-0.5 w-5 bg-current transition-opacity ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`absolute left-0 h-0.5 w-5 bg-current transition-all ${
              open ? "top-1.5 -rotate-45" : "top-3"
            }`}
          />
        </span>
      </button>
      {open && (
        <ul
          id="mobile-nav"
          className="absolute inset-x-0 top-full border-b border-navy/10 bg-white px-6 py-4 shadow-lg"
        >
          {links.map(([label, href]) => (
            <li key={href}>
              <SectionLink
                href={href}
                onClick={() => setOpen(false)}
                className="block py-3 text-base font-medium text-ink hover:text-accent"
              >
                {label}
              </SectionLink>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
