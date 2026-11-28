"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";

type Props = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

// A link to a section that scrolls there on every click. A plain <Link> does
// nothing when the address already ends in that #section.
export default function SectionLink({ href, onClick, ...props }: Props) {
  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    onClick?.(e);
    // leave "open in new tab" clicks to the browser
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

    const [path, id] = href.split("#");
    // links to another page navigate as usual
    if (!id || path !== window.location.pathname) return;
    const target = document.getElementById(id);
    if (!target) return;

    e.preventDefault();
    window.history.replaceState(null, "", href);
    // smoothness follows scroll-behavior in globals.css
    target.scrollIntoView();
  }

  return <Link {...props} href={href} onClick={handleClick} />;
}
