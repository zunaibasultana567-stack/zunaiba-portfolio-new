"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { site } from "@/data/site";
import { Sparkle, ease } from "./ui";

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
    <section
      id="top"
      className="bg-gradient-to-b from-mist to-white px-4 py-10 sm:px-8 sm:py-14"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease }}
        className="relative mx-auto max-w-6xl overflow-hidden rounded-md bg-gradient-to-br from-soft via-soft to-accent/35 shadow-[0_12px_32px_rgba(23,37,84,0.14)]"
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

        <Sparkle className="absolute left-[5%] top-[20%] h-7 w-7 sm:top-[38%]" />
        <Sparkle className="absolute left-[56%] top-[8%] h-5 w-5" />
        <Sparkle className="absolute left-[52%] top-[12%] h-3 w-3" />

        <div className="relative px-6 pb-12 pt-7 sm:px-10">
          {/* top row */}
          <div className="flex items-start text-sm font-medium text-navy">
            <span className="max-w-[9rem] leading-tight">{site.role}</span>
          </div>

          {/* wordmark with the white script name half across it, starting on the
              "p". Phones use the same proportions as the laptop: the name is
              about 0.61 of the word's size (11vw to 18vw) */}
          <h1 className="relative py-16 text-center">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, ease, delay: 0.2 }}
                className="font-display block lowercase text-[18vw] font-black leading-[0.95] tracking-[-0.04em] text-navy sm:text-[15.5vw] lg:text-[200px]"
              >
                {site.heading}
              </motion.span>
            </span>{" "}
            <motion.span
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease, delay: 0.8 }}
              className="font-script pointer-events-none absolute inset-x-0 top-1/2 z-10 block -translate-y-[92%] -rotate-5 whitespace-nowrap text-[11vw] leading-none text-white drop-shadow-[0_2px_5px_rgba(20,32,79,0.8)] sm:text-[9.7vw] sm:drop-shadow-[0_3px_10px_rgba(20,32,79,0.6)] lg:text-[123px]"
            >
              {site.name}
            </motion.span>
            <motion.span
              aria-hidden
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.4, type: "spring" }}
              className="absolute bottom-10 right-[16%] text-3xl text-white drop-shadow sm:text-5xl"
            >
              ♡
            </motion.span>
          </h1>

          {/* hook line: light glass pill with a drawn underline */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease, delay: 0.6 }}
            className="relative mx-auto flex w-fit max-w-full items-center gap-3 rounded-full border border-white/90 bg-white/75 py-2 pl-2 pr-5 shadow-[0_12px_32px_rgba(37,99,235,0.24)] backdrop-blur-md sm:pr-7"
          >
            <span
              aria-hidden
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-accent to-navy text-white shadow-[0_6px_14px_rgba(37,99,235,0.45)]"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                <path d="M13.5 2 4.5 13.5H11L10 22l9.5-12H13z" />
              </svg>
            </span>
            <p className="flex flex-col font-display text-sm font-semibold leading-snug text-navy sm:flex-row sm:gap-x-1.5 sm:text-lg">
              <span className="whitespace-nowrap">{site.hook[0]}</span>
              <span className="relative w-fit whitespace-nowrap font-extrabold text-accent-hover">
                {site.hook[1]}
                <motion.span
                  aria-hidden
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.6, ease, delay: 1.1 }}
                  className="absolute -bottom-0.5 left-0 h-0.5 w-full origin-left rounded-full bg-gradient-to-r from-accent to-accent/20"
                />
              </span>
            </p>
          </motion.div>

          {/* calls to action */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease, delay: 0.75 }}
            className="relative mt-6 flex flex-wrap items-center justify-center gap-3"
          >
            <Link
              href="/projects"
              className="rounded-full bg-accent-deep px-8 py-3.5 font-semibold text-white shadow-[0_12px_24px_rgba(23,37,84,0.28)] transition duration-200 hover:scale-105 hover:bg-accent-darkest"
            >
              View Projects →
            </Link>
            <Link
              href="/#contact"
              className="rounded-full bg-white px-8 py-3.5 font-semibold text-navy shadow-[0_12px_24px_rgba(37,99,235,0.2)] transition duration-200 hover:scale-105 hover:bg-mist"
            >
              Hire Me
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
