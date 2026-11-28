"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import { site } from "@/data/site";
import { Deco } from "./ui";

const noSubscribe = () => () => {};

type Status = "idle" | "sending" | "sent" | "failed" | "inactive";

const field =
  "mt-1.5 w-full rounded-2xl border border-white/30 bg-white/[0.06] px-4 py-3 text-base text-white placeholder:text-soft/70 outline-none transition focus:border-soft/70 focus:bg-white/[0.1] focus:ring-4 focus:ring-accent/40";
const label =
  "block font-display text-xs font-semibold uppercase tracking-wider text-soft/80";

// Glossy 3D envelope on a layered tile, drawn in SVG/CSS.
function Envelope3D() {
  return (
    <div
      aria-hidden
      className="animate-float pointer-events-none relative h-20 w-20 shrink-0 select-none sm:h-24 sm:w-24"
    >
      {/* back tile gives the depth */}
      <div className="absolute inset-0 translate-x-2 translate-y-2 rotate-12 rounded-[26px] bg-accent/60 shadow-[0_18px_30px_rgba(0,0,0,0.35)]" />
      {/* front glossy tile */}
      <div className="absolute inset-0 grid -rotate-6 place-items-center rounded-[26px] border border-white/70 bg-gradient-to-br from-white via-soft to-[#93c5fd] shadow-[inset_0_-6px_12px_rgba(37,99,235,0.35),inset_0_4px_8px_rgba(255,255,255,0.9),0_16px_32px_rgba(37,99,235,0.45)]">
        <svg
          viewBox="0 0 64 48"
          className="w-3/4 drop-shadow-[0_6px_5px_rgba(23,37,84,0.4)]"
        >
          <defs>
            <linearGradient id="env-body" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#60a5fa" />
              <stop offset="1" stopColor="#1d4ed8" />
            </linearGradient>
            <linearGradient id="env-flap" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#bfdbfe" />
              <stop offset="1" stopColor="#3b82f6" />
            </linearGradient>
          </defs>
          <rect x="2" y="4" width="60" height="42" rx="8" fill="url(#env-body)" />
          <path
            d="M5 43 26 25M59 43 38 25"
            stroke="#fff"
            strokeOpacity=".45"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M3 10c1-4 4-6 8-6h42c4 0 7 2 8 6L36 29c-2.4 1.8-5.6 1.8-8 0z"
            fill="url(#env-flap)"
            stroke="#fff"
            strokeOpacity=".8"
            strokeWidth="1.5"
          />
        </svg>
      </div>
      {/* small orb */}
      <div className="absolute -bottom-2 -left-3 h-5 w-5 rounded-full bg-gradient-to-br from-white to-accent shadow-[0_8px_14px_rgba(0,0,0,0.3)]" />
    </div>
  );
}

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  // False until the page's script is running. The button stays off until then,
  // so the browser never reloads the page instead of sending the message.
  const ready = useSyncExternalStore(
    noSubscribe,
    () => true,
    () => false,
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!site.sheetUrl) {
      setStatus("inactive");
      return;
    }

    const form = event.currentTarget;
    // Sent as ordinary form fields, which Google Apps Script accepts from
    // other websites.
    const body = new URLSearchParams();
    new FormData(form).forEach((value, key) => body.append(key, String(value)));

    setStatus("sending");
    try {
      const response = await fetch(site.sheetUrl, { method: "POST", body });
      const result: { success?: boolean } = await response.json();
      if (!response.ok || !result.success) {
        setStatus("failed");
        return;
      }
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <div className="expertise-panel relative overflow-hidden rounded-[28px] border border-accent/30 bg-navy p-6 text-left sm:p-8">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/30 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-accent/15 blur-3xl"
      />

      <div className="relative flex items-center justify-between gap-4">
        <div>
          <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-soft/70">
            Contact Me
          </p>
          <h3 className="mt-2 font-display text-2xl font-extrabold text-white sm:text-3xl">
            Send me a message
          </h3>
        </div>
        <Envelope3D />
      </div>

      {/* thank-you message takes the form's place after sending */}
      <div role="status" aria-live="polite" className="relative">
        {status === "sent" && (
          <div className="mt-8 flex flex-col items-center py-10 text-center">
            <span
              aria-hidden
              className="grid h-20 w-20 place-items-center rounded-full bg-white text-navy shadow-[0_16px_32px_rgba(37,99,235,0.45)]"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-10 w-10"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.6}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12.5 10 17.5 19 7.5" />
              </svg>
            </span>
            <p className="mt-6 font-display text-2xl font-extrabold text-white">
              Thank you for filling in the form.
            </p>
            <p className="mt-2 text-soft">Our team will contact you soon.</p>
            <button
              suppressHydrationWarning
              type="button"
              onClick={() => setStatus("idle")}
              className="mt-8 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-navy"
            >
              Send another message
            </button>
          </div>
        )}
      </div>

      <form
        method="post"
        onSubmit={handleSubmit}
        className={`relative mt-6 space-y-4 ${status === "sent" ? "hidden" : ""}`}
      >
        {/* spam trap: people never see it, bots tick it */}
        <input
          suppressHydrationWarning
          type="checkbox"
          name="botcheck"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden
          className="hidden"
        />
        <div>
          <label htmlFor="contact-name" className={label}>
            Name
          </label>
          <input
            suppressHydrationWarning
            id="contact-name"
            name="name"
            type="text"
            required
            maxLength={100}
            autoComplete="name"
            placeholder="Your name"
            className={field}
          />
        </div>
        <div>
          <label htmlFor="contact-email" className={label}>
            Email
          </label>
          <input
            suppressHydrationWarning
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={200}
            autoComplete="email"
            placeholder="you@example.com"
            className={field}
          />
        </div>
        <div>
          <label htmlFor="contact-message" className={label}>
            Message
          </label>
          <textarea
            suppressHydrationWarning
            id="contact-message"
            name="message"
            required
            maxLength={3000}
            rows={4}
            placeholder="Tell me what you would like to automate"
            className={`${field} resize-y`}
          />
        </div>

        <button
          suppressHydrationWarning
          type="submit"
          disabled={!ready || status === "sending"}
          className="w-full rounded-full bg-white px-8 py-4 font-semibold text-navy shadow-[0_12px_24px_rgba(0,0,0,0.25)] transition duration-200 hover:scale-[1.02] hover:bg-soft disabled:cursor-wait disabled:opacity-70 disabled:hover:scale-100"
        >
          {status === "sending" ? (
            "Sending..."
          ) : (
            <>
              Send Message <Deco>→</Deco>
            </>
          )}
        </button>

        <p className="text-center text-xs text-soft/80">
          Your details are saved privately and only used to reply to you.
        </p>

        <div role="alert">
          {(status === "failed" || status === "inactive") && (
            <p className="rounded-2xl bg-white px-4 py-3 text-center text-sm font-semibold text-navy">
              {status === "failed"
                ? "Sorry, your message could not be sent."
                : "This form is not active yet."}{" "}
              Please reach me through the links at the bottom of this page.
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
