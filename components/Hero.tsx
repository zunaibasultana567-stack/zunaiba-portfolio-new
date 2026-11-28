"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { site } from "@/data/site";
import SectionLink from "./SectionLink";
import { Deco, Sparkle, ease } from "./ui";

function Wave({ className, flip = false }: { className: string; flip?: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 400 200"
      className={`pointer-events-none absolute ${className}`}
      style={flip ? { transform: "scale(-1,-1)" } : undefined}
      preserveAspectRatio="none"
    >
      <path
        d="M0 200V90C40 40 110 60 170 100s140 40 230-30V200z"
        fill="#2563eb" fillOpacity=".28"
      />
      <path
        d="M0 200V130c50-30 100-10 160 20s150 20 240-20V200z"
        fill="#2563eb"
        opacity=".14"
      />
      <path
        d="M0 105C45 55 110 75 170 112s140 40 230-30"
        fill="none"
        stroke="#fff"
        strokeOpacity=".85"
        strokeWidth="2"
      />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-mist to-white px-4 py-10 sm:px-8 sm:py-14">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease }}
        className="reveal relative mx-auto max-w-6xl overflow-hidden rounded-md bg-gradient-to-br from-soft via-soft to-accent/35 shadow-[0_12px_32px_rgba(23,37,84,0.14)]"
      >
        {/* top-right dark blob + bottom-left wave, like the reference */}
        <div
          aria-hidden
          className="absolute -right-20 -top-24 h-52 w-60 rounded-[50%] bg-accent sm:-right-24 sm:-top-28 sm:h-72 sm:w-96"
        />
        <div
          aria-hidden
          className="absolute -right-8 -top-28 h-52 w-52 rounded-[50%] bg-navy/60 sm:-right-10 sm:-top-32 sm:h-72 sm:w-80"
        />
        {/* the masks fade each wave out so neither ends in a hard edge */}
        <Wave className="-bottom-1 left-0 h-40 w-[55%] mask-r-from-40%" />
        <Wave className="-bottom-1 right-0 h-28 w-[40%] opacity-80 mask-l-from-40%" />

        {/* on phones the first star sits above the name, clear of the word */}
        <Sparkle className="absolute left-[5%] top-[14%] h-7 w-7 sm:top-[38%]" />
        <Sparkle className="absolute left-[56%] top-[8%] h-5 w-5" />
        <Sparkle className="absolute left-[52%] top-[12%] h-3 w-3" />

        <div className="relative px-6 pb-12 pt-7 sm:px-10">
          {/* top row */}
          <div className="flex items-start text-sm font-medium text-navy">
            <span className="max-w-[9rem] leading-tight">{site.role}</span>
          </div>

          {/* white script name dipping slightly into the top of the capital
              word. A thin white stroke thickens the letters and the navy
              shadows keep them clear on the light background. Sizes follow the
              card width, so phone and laptop look the same */}
          <h1 className="@container pb-2 pt-12 text-center">
            <motion.span
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease, delay: 0.25 }}
              className="reveal font-script pointer-events-none relative z-10 -mb-[6cqw] block -rotate-3 whitespace-nowrap text-[13cqw] leading-none text-white [-webkit-text-stroke:0.018em_white] [filter:drop-shadow(0_0_1px_var(--navy))_drop-shadow(0_0_1px_var(--navy))_drop-shadow(0_2px_4px_rgba(20,32,79,0.55))]"
            >
              {site.name}
            </motion.span>{" "}
            <span className="block overflow-hidden pb-[0.04em]">
              <motion.span
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5, ease, delay: 0.1 }}
                className="reveal font-display block whitespace-nowrap text-[13.6cqw] font-black uppercase leading-[0.95] tracking-[-0.03em] text-navy"
              >
                {site.heading}
              </motion.span>
            </span>
          </h1>

          {/* main message: large, in the light glass pill with a drawn underline */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease, delay: 0.3 }}
            className="reveal relative mx-auto mt-6 flex w-fit max-w-full items-center justify-center gap-4 rounded-3xl border border-white/90 bg-white/75 px-4 py-3 text-center shadow-[0_12px_32px_rgba(37,99,235,0.24)] backdrop-blur-md sm:rounded-full sm:py-3 sm:pl-3 sm:pr-8 sm:text-left"
          >
            <span
              aria-hidden
              className="hidden h-14 w-14 shrink-0 place-items-center rounded-full bg-gradient-to-br from-accent to-navy text-white shadow-[0_6px_14px_rgba(37,99,235,0.45)] sm:grid"
            >
              <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current">
                <path d="M13.5 2 4.5 13.5H11L10 22l9.5-12H13z" />
              </svg>
            </span>
            {/* smaller on phones than on laptop, and each part stays on one line */}
            <p className="font-display text-[min(1.3rem,5.4vw)] font-semibold leading-tight text-navy sm:text-4xl xl:text-[2.5rem]">
              <span className="block xl:inline">{site.hook[0]}</span>{" "}
              <span className="relative mx-auto block w-fit font-extrabold text-accent-hover sm:mx-0 xl:inline-block">
                {site.hook[1]}
                <motion.span
                  aria-hidden
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.45, ease, delay: 0.6 }}
                  className="reveal absolute -bottom-0.5 left-0 h-1 w-full origin-left rounded-full bg-gradient-to-r from-accent to-accent/20"
                />
              </span>
            </p>
          </motion.div>

          {/* who the work is for */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease, delay: 0.35 }}
            className="reveal relative mx-auto mt-5 max-w-2xl text-balance text-center text-lg font-medium leading-relaxed text-navy sm:text-xl"
          >
            {site.audience}
          </motion.p>

          {/* calls to action */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease, delay: 0.4 }}
            className="reveal relative mt-6 flex flex-wrap items-center justify-center gap-3"
          >
            <SectionLink
              href={site.contactHref}
              className="rounded-full bg-accent-deep px-8 py-3.5 font-semibold text-white shadow-[0_12px_24px_rgba(23,37,84,0.28)] transition duration-200 hover:scale-105 hover:bg-accent-darkest"
            >
              {site.ctaLabel} <Deco>→</Deco>
            </SectionLink>
            <Link
              href="/projects"
              className="rounded-full bg-white px-8 py-3.5 font-semibold text-navy shadow-[0_12px_24px_rgba(37,99,235,0.2)] transition duration-200 hover:scale-105 hover:bg-mist"
            >
              View Projects <Deco>→</Deco>
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
