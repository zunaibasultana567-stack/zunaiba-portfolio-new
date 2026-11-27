"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { testimonials } from "@/data/testimonials";
import { Reveal } from "./ui";

function initials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1" role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className={`h-5 w-5 drop-shadow-sm ${
            i < rating ? "fill-[#F59E0B]" : "fill-soft"
          }`}
          aria-hidden
        >
          <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" />
        </svg>
      ))}
    </div>
  );
}

function QuoteMark({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
    </svg>
  );
}

function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d={dir === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
    </svg>
  );
}

/* Decorative layer: waves, dot grids and a glossy 3D quotation mark */
function Decor() {
  const dots =
    "bg-[radial-gradient(circle,rgba(37,99,235,0.55)_2px,transparent_2.5px)] [background-size:24px_24px]";
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="absolute -left-40 top-24 h-[28rem] w-[28rem] rounded-full bg-soft/80 blur-3xl" />
      <div className="absolute -right-32 top-0 h-[24rem] w-[24rem] rounded-full bg-soft blur-3xl" />
      <div className={`absolute left-6 top-10 hidden h-28 w-44 opacity-80 md:block ${dots}`} />
      <div className={`absolute bottom-8 left-6 hidden h-20 w-40 opacity-50 md:block ${dots}`} />
      {/* corner waves */}
      <svg
        viewBox="0 0 600 300"
        className="absolute -bottom-px -right-10 hidden h-48 w-[34rem] md:block"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="wave-a" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2563EB" stopOpacity=".05" />
            <stop offset="1" stopColor="#2563EB" stopOpacity=".7" />
          </linearGradient>
        </defs>
        <path d="M0 300V190C120 120 260 150 380 110S560 20 600 60V300z" fill="url(#wave-a)" />
      </svg>
      <svg
        viewBox="0 0 600 240"
        className="absolute -bottom-px -left-10 hidden h-32 w-[30rem] md:block"
        preserveAspectRatio="none"
      >
        <path d="M0 240V90C100 40 220 60 320 110S520 190 600 150V240z" fill="#2563EB" fillOpacity=".08" />
      </svg>
      {/* glossy 3D quote mark */}
      <div className="absolute right-[4%] top-8 hidden lg:block">
        <QuoteMark className="h-28 w-28 -rotate-6 text-accent drop-shadow-[0_14px_20px_rgba(37,99,235,0.45)]" />
      </div>
    </div>
  );
}

export default function Testimonials() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const lockUntil = useRef(0); // ignore scroll updates right after an arrow/dot click
  const count = testimonials.length;

  const cards = () =>
    Array.from(track.current?.querySelectorAll<HTMLElement>("[data-card]") ?? []);

  const goTo = useCallback((i: number) => {
    setActive(i);
    lockUntil.current = Date.now() + 900;
    const el = track.current;
    if (!el || el.scrollWidth <= el.clientWidth + 4) return; // everything visible
    const card = Array.from(el.querySelectorAll<HTMLElement>("[data-card]"))[i];
    card?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, []);

  // keep `active` in sync when the user swipes the track
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      if (el.scrollWidth <= el.clientWidth + 4) return;
      if (Date.now() < lockUntil.current) return;
      const box = el.getBoundingClientRect();
      const mid = box.left + box.width / 2;
      let best = 0;
      let bestDist = Infinity;
      cards().forEach((c, i) => {
        const r = c.getBoundingClientRect();
        const d = Math.abs(r.left + r.width / 2 - mid);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      setActive(best);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-gradient-to-b from-white via-mist to-soft/60"
    >
      <Decor />

      <div className="relative mx-auto max-w-6xl px-6 py-20">
        {/* header */}
        <Reveal className="text-center">
          <div className="flex items-center justify-center gap-4">
            <span className="hidden h-px w-24 bg-gradient-to-r from-transparent to-accent/40 sm:block md:w-40" />
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-soft/80 px-5 py-2 text-sm font-semibold text-navy shadow-[0_8px_20px_rgba(37,99,235,0.12)]">
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-accent" aria-hidden>
                <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" />
              </svg>
              Testimonials
            </span>
            <span className="hidden h-px w-24 bg-gradient-to-l from-transparent to-accent/40 sm:block md:w-40" />
          </div>
          <h2 className="mt-5 font-display text-4xl font-black text-navy sm:text-5xl lg:text-6xl">
            What People <span className="text-accent">Say</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base font-medium text-body-strong sm:text-lg">
            Building meaningful connections through smart solutions and
            exceptional work.
          </p>
        </Reveal>

        {/* cards */}
        <div
          ref={track}
          className="no-scrollbar -mx-3 mt-12 flex snap-x snap-mandatory items-stretch gap-6 overflow-x-auto px-3 pb-10 pt-3"
        >
          {testimonials.map((t, i) => {
            const isActive = i === active;
            return (
              <Reveal
                key={t.id}
                delay={i * 0.1}
                className="flex w-full shrink-0 snap-center sm:w-[calc(50%-12px)] lg:w-[calc((100%-48px)/3)]"
              >
                <article
                  data-card
                  aria-label={`Testimonial from ${t.name}`}
                  className={`glass-card testimonial-card relative flex w-full flex-col overflow-hidden rounded-[28px] p-6 sm:p-7 ${
                    isActive ? "is-active" : ""
                  }`}
                >
                  {/* corner wave */}
                  <svg
                    aria-hidden
                    viewBox="0 0 160 110"
                    className="pointer-events-none absolute bottom-0 right-0 h-24 w-36"
                  >
                    <defs>
                      <linearGradient id={`cw-${t.id}`} x1="0" y1="1" x2="1" y2="0">
                        <stop offset="0" stopColor="#2563EB" stopOpacity=".05" />
                        <stop offset="1" stopColor="#2563EB" stopOpacity=".85" />
                      </linearGradient>
                    </defs>
                    <path d="M160 0C140 40 110 70 40 80c-14 2-26 12-40 30h160z" fill={`url(#cw-${t.id})`} />
                  </svg>

                  <QuoteMark className="absolute right-5 top-5 h-10 w-10 text-accent/80" />

                  <header className="flex items-center gap-4">
                    {t.photo ? (
                      <Image
                        src={t.photo}
                        alt={`Photo of ${t.name}`}
                        width={160}
                        height={160}
                        className="h-[4.5rem] w-[4.5rem] shrink-0 rounded-full border-[3px] border-accent object-cover shadow-[0_8px_18px_rgba(37,99,235,0.3)]"
                      />
                    ) : (
                      <span className="grid h-[4.5rem] w-[4.5rem] shrink-0 place-items-center rounded-full border-[3px] border-accent bg-gradient-to-br from-accent to-navy font-display text-lg font-bold text-white">
                        {initials(t.name)}
                      </span>
                    )}
                    <div className="min-w-0 pr-7">
                      <h3 className="font-display text-lg font-bold text-navy sm:text-xl">
                        {t.name}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-accent/80">
                        {t.role}
                        {t.company ? `, ${t.company}` : ""}
                      </p>
                      <div className="mt-2">
                        <Stars rating={t.rating} />
                      </div>
                    </div>
                  </header>

                  <span className="mt-6 block h-0.5 w-14 rounded-full bg-gradient-to-r from-accent to-transparent" />

                  <p className="mt-4 flex-1 text-base leading-relaxed text-navy/90 sm:text-[17px]">
                    &ldquo;{t.quote}&rdquo;
                  </p>

                  <span className="mt-6 block h-0.5 w-24 rounded-full bg-gradient-to-r from-accent to-transparent" />

                  {t.placeholder && (
                    <span className="absolute left-5 top-5 rounded-full bg-soft px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-accent">
                      Sample placeholder
                    </span>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* controls */}
        <div className="flex items-center justify-center gap-6">
          <button
            suppressHydrationWarning
            type="button"
            onClick={() => goTo((active - 1 + count) % count)}
            aria-label="Previous testimonial"
            className="carousel-btn"
          >
            <Chevron dir="left" />
          </button>
          <div className="flex items-center gap-3" role="group" aria-label="Choose testimonial">
            {testimonials.map((t, i) => (
              <button
                suppressHydrationWarning
                key={t.id}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show testimonial ${i + 1}`}
                aria-current={i === active}
                className={`h-3 rounded-full transition-all duration-300 ${
                  i === active ? "w-3 bg-accent shadow-[0_0_0_4px_rgba(37,99,235,0.18)]" : "w-3 bg-accent/25 hover:bg-accent/50"
                }`}
              />
            ))}
          </div>
          <button
            suppressHydrationWarning
            type="button"
            onClick={() => goTo((active + 1) % count)}
            aria-label="Next testimonial"
            className="carousel-btn"
          >
            <Chevron dir="right" />
          </button>
        </div>
      </div>
    </section>
  );
}
