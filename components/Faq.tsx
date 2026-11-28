"use client";

import { useState } from "react";
import { LuCodeXml } from "react-icons/lu";
import { faqs } from "@/data/faq";
import { Reveal } from "./ui";

function FaqVisual() {
  return (
    <div
      aria-hidden
      className="relative mx-auto mt-10 h-72 w-full max-w-sm select-none sm:h-80"
    >
      {/* glow */}
      <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-3xl" />
      {/* back glass panel */}
      <div className="animate-float absolute left-4 top-6 h-44 w-52 -rotate-6 rounded-[28px] border border-white/70 bg-gradient-to-br from-white/90 to-soft shadow-[0_24px_48px_rgba(37,99,235,0.22)]" />
      {/* front navy panel with chat bubble */}
      <div className="absolute right-2 top-16 h-48 w-56 rotate-3 rounded-[28px] border border-accent/30 bg-navy shadow-[0_28px_56px_rgba(23,37,84,0.4)]">
        <div className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-accent/30 to-transparent" />
        <div className="relative flex h-full flex-col items-center justify-center gap-3">
          {/* drawn as icons, not typed text, so they are never read aloud */}
          <div className="grid h-16 w-16 place-items-center rounded-2xl bg-white text-accent shadow-[0_10px_20px_rgba(0,0,0,0.25)]">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-9 w-9"
              fill="none"
              stroke="currentColor"
              strokeWidth={3.2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M8 8a4 4 0 1 1 6 3.5c-1.4.8-2 1.6-2 3M12 20h.01" />
            </svg>
          </div>
          <div className="flex gap-1.5">
            <span className="h-1.5 w-8 rounded-full bg-soft/80" />
            <span className="h-1.5 w-5 rounded-full bg-soft/50" />
            <span className="h-1.5 w-3 rounded-full bg-soft/30" />
          </div>
        </div>
      </div>
      {/* code badge */}
      <div className="animate-float absolute bottom-6 left-10 grid h-14 w-20 place-items-center rounded-2xl border border-white/70 bg-white text-accent shadow-[0_16px_32px_rgba(37,99,235,0.28)]">
        <LuCodeXml aria-hidden="true" className="h-8 w-8" strokeWidth={2.4} />
      </div>
      {/* orbs */}
      <div className="animate-float absolute right-8 top-2 h-7 w-7 rounded-full bg-gradient-to-br from-white to-accent/50 shadow-[0_10px_20px_rgba(37,99,235,0.35)]" />
      <div className="animate-float absolute bottom-10 right-16 h-4 w-4 rounded-full bg-accent/60" />
    </div>
  );
}

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative overflow-hidden bg-white">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-28 top-20 h-96 w-96 rounded-full bg-soft/70 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-mist blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 py-20">
        <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          {/* left */}
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-soft px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent-hover">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Have Questions?
              </span>
              <h2 className="mt-4 font-display text-4xl font-extrabold text-navy sm:text-5xl">
                Frequently Asked Questions
              </h2>
              <span className="mt-3 block h-1 w-16 rounded-full bg-accent" />
              <p className="mt-5 max-w-md text-body">
                Everything you need to know about my services, tools and
                workflow.
              </p>
            </Reveal>
            <Reveal delay={0.15} className="hidden lg:block">
              <FaqVisual />
            </Reveal>
          </div>

          {/* right: accordion */}
          <div className="space-y-4">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <Reveal key={f.q} delay={i * 0.05}>
                  <div
                    className={`faq-item rounded-2xl border bg-white ${
                      isOpen
                        ? "border-accent/40 shadow-[0_14px_32px_rgba(37,99,235,0.14)]"
                        : "border-accent/15 shadow-[0_6px_16px_rgba(23,37,84,0.05)]"
                    }`}
                  >
                    <h3>
                      <button
                        suppressHydrationWarning
                        type="button"
                        id={`faq-q-${i}`}
                        aria-expanded={isOpen}
                        aria-controls={`faq-a-${i}`}
                        onClick={() => setOpen(isOpen ? null : i)}
                        className="flex w-full items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left sm:px-6 sm:py-5"
                      >
                        <span className="font-display text-base font-semibold text-navy sm:text-lg">
                          {f.q}
                        </span>
                        <span
                          className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-colors duration-300 ${
                            isOpen ? "bg-accent text-white" : "bg-soft text-accent"
                          }`}
                        >
                          <svg
                            viewBox="0 0 24 24"
                            className="h-4 w-4"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2.4}
                            strokeLinecap="round"
                            aria-hidden
                          >
                            <path d="M5 12h14" />
                            <path
                              d="M12 5v14"
                              className={`origin-center transition-transform duration-300 ${
                                isOpen ? "scale-y-0" : "scale-y-100"
                              }`}
                              style={{ transformBox: "fill-box" }}
                            />
                          </svg>
                        </span>
                      </button>
                    </h3>
                    <div
                      id={`faq-a-${i}`}
                      role="region"
                      aria-labelledby={`faq-q-${i}`}
                      className="faq-panel"
                      data-open={isOpen}
                    >
                      <div className="overflow-hidden">
                        <p className="px-5 pb-5 leading-relaxed text-body-strong sm:px-6">
                          {f.a}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
