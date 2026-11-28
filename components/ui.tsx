"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

export const ease = [0.22, 1, 0.36, 1] as const;

// Decorative arrow or symbol: seen on screen, skipped by screen readers.
export function Deco({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span aria-hidden="true" className={className}>
      {children}
    </span>
  );
}

// Fades content in once about 10% of it is on screen. The "reveal" class lets
// globals.css show it at once for reduced motion (and layout.tsx for no script).
export function Reveal({
  children,
  delay = 0,
  className = "",
  ...rest
}: { children: ReactNode; delay?: number; className?: string } & Omit<
  HTMLMotionProps<"div">,
  "children" | "className"
>) {
  return (
    <motion.div
      className={`reveal ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      // long stagger delays are capped so nothing waits half-faded
      transition={{ duration: 0.45, ease, delay: Math.min(delay, 0.2) }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-soft px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent-hover">
      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
      {children}
    </span>
  );
}

export function SectionTitle({
  children,
  badge,
}: {
  children: ReactNode;
  badge?: string;
}) {
  return (
    <Reveal className="mb-10">
      {badge && (
        <div className="mb-4">
          <Badge>{badge}</Badge>
        </div>
      )}
      <h2 className="font-display text-4xl font-extrabold text-navy sm:text-5xl">
        {children}
      </h2>
      <span className="mt-3 block h-1 w-16 rounded-full bg-accent" />
    </Reveal>
  );
}

// Soft ambient light behind a section's content.
export function SectionDecor({
  variant = "left",
}: {
  variant?: "left" | "right";
}) {
  const left = variant === "left";
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div
        className={`absolute top-10 h-96 w-96 rounded-full bg-soft/70 blur-3xl ${
          left ? "-left-32" : "-right-32"
        }`}
      />
      <div
        className={`absolute bottom-0 h-80 w-80 rounded-full bg-accent/10 blur-3xl ${
          left ? "-right-24" : "-left-24"
        }`}
      />
    </div>
  );
}

export function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={`animate-twinkle fill-accent/60 ${className}`}
    >
      <path d="M12 0c.8 6.5 5.5 11.2 12 12-6.5.8-11.2 5.5-12 12-.8-6.5-5.5-11.2-12-12C6.5 11.2 11.2 6.5 12 0z" />
    </svg>
  );
}

export function Blob({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`animate-float pointer-events-none absolute rounded-[60%_40%_55%_45%/50%_55%_45%_50%] bg-accent/10 ${className}`}
    />
  );
}

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`glass-card rounded-3xl p-6 ${className}`}>{children}</div>
  );
}
