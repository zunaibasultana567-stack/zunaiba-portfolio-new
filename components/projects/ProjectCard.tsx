"use client";

import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/data/projects";
import { Card, Deco, Reveal } from "../ui";
import MediaPlayer from "./MediaPlayer";

type Variant = "feature" | "showcase" | "standard" | "compact";

const btn =
  "inline-flex min-h-11 items-center gap-1.5 rounded-full px-5 py-2 text-sm font-semibold transition duration-200 hover:scale-105 hover:bg-accent-darkest";

function Actions({
  project,
  hasVideo,
  playing,
  onPlay,
}: {
  project: Project;
  hasVideo: boolean;
  playing: boolean;
  onPlay: () => void;
}) {
  const showPlay = hasVideo && !playing;
  const hasDetail = Boolean(project.detail);
  if (!showPlay && !hasDetail && !project.liveUrl && !project.githubUrl)
    return null;
  return (
    <div className="mt-5 flex flex-wrap gap-3">
      {showPlay && (
        <button
          suppressHydrationWarning
          type="button"
          onClick={onPlay}
          className={`${btn} bg-accent-deep text-white`}
        >
          <svg aria-hidden viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
            <path d="M8 5v14l11-7z" />
          </svg>
          Play Demo
        </button>
      )}
      {hasDetail && (
        <Link
          href={`/projects/${project.id}`}
          className={`${btn} border border-navy/20 bg-white text-navy hover:text-white`}
        >
          View Details <Deco>→</Deco>
        </Link>
      )}
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${btn} bg-accent-deep text-white`}
        >
          Live Demo <Deco>↗</Deco>
        </a>
      )}
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${btn} bg-accent-deep text-white`}
        >
          GitHub <Deco>↗</Deco>
        </a>
      )}
    </div>
  );
}

function Tools({ tools }: { tools: string[] }) {
  if (!tools.length) return null;
  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {tools.map((t) => (
        <li
          key={t}
          className="rounded-full bg-mist px-3 py-1 text-xs font-medium text-ink"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

function Features({ features }: { features: string[] }) {
  if (!features.length) return null;
  return (
    <ul className="mt-4 space-y-1.5 text-sm">
      {features.map((f) => (
        <li key={f} className="flex gap-2">
          <Deco className="text-accent">✓</Deco>
          {f}
        </li>
      ))}
    </ul>
  );
}

function Badge({ children }: { children: string }) {
  return (
    <span className="inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent-hover">
      {children}
    </span>
  );
}

export default function ProjectCard({
  project,
  variant = "standard",
  delay = 0,
  onProjectsPage = false,
  mediaAspect,
}: {
  project: Project;
  variant?: Variant;
  delay?: number;
  /** Overrides the picture shape of compact and standard cards. */
  mediaAspect?: string;
  /** Use the Projects-page title when the project defines one. */
  onProjectsPage?: boolean;
}) {
  const title = onProjectsPage
    ? (project.projectsPageTitle ?? project.title)
    : project.title;
  const [playing, setPlaying] = useState(false);
  const hasVideo = Boolean(project.video?.src || project.video?.embedUrl);
  const short = Boolean(project.detail);
  const text = short
    ? (project.cardDescription ?? project.description)
    : project.description;
  const chips = short ? project.tools.slice(0, 4) : project.tools;

  const media = (aspect?: string) => (
    <MediaPlayer
      title={title}
      image={project.image}
      fit={project.imageFit}
      video={project.video}
      aspect={aspect}
      playing={playing}
      onPlayChange={setPlaying}
    />
  );
  const actions = (
    <Actions
      project={project}
      hasVideo={hasVideo}
      playing={playing}
      onPlay={() => setPlaying(true)}
    />
  );

  if (variant === "feature") {
    return (
      <Reveal delay={delay}>
        <Card className="group grid gap-8 !p-5 sm:!p-8 lg:grid-cols-[1.25fr_1fr] lg:items-center">
          {media()}
          <div>
            {project.topic && <Badge>{project.topic}</Badge>}
            <h3 className="mt-3 font-display text-2xl font-extrabold text-navy sm:text-3xl">
              {title}
            </h3>
            <p className="mt-3 leading-relaxed">{text}</p>
            <Tools tools={chips} />
            {!short && <Features features={project.features} />}
            {actions}
          </div>
        </Card>
      </Reveal>
    );
  }

  if (variant === "showcase") {
    return (
      <Reveal delay={delay} className="h-full">
        <Card className="group flex h-full flex-col !p-4">
          {media()}
          <div className="flex flex-1 flex-col px-1 pb-2">
            {project.topic && (
              <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-accent-hover">
                {project.topic}
              </p>
            )}
            <h3 className="mt-1 font-display text-xl font-semibold text-navy">
              {title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed">{text}</p>
            <Tools tools={chips} />
            {!short && <Features features={project.features} />}
            <div className="mt-auto">{actions}</div>
          </div>
        </Card>
      </Reveal>
    );
  }

  const compact = variant === "compact";
  return (
    <Reveal delay={delay} className="h-full">
      <Card className={`group flex h-full flex-col ${compact ? "!p-3" : "!p-4"}`}>
        {media(mediaAspect ?? (compact ? "aspect-[4/3]" : "aspect-video"))}
        <div className={`flex flex-1 flex-col ${compact ? "px-1 pb-1" : "px-1 pb-2"}`}>
          {project.topic && (
            <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-accent-hover">
              {project.topic}
            </p>
          )}
          <h3
            className={`mt-1 font-display font-semibold text-navy ${
              compact ? "text-base" : "text-xl"
            }`}
          >
            {title}
          </h3>
          <p className={`mt-2 ${compact ? "text-sm" : ""}`}>
            {text}
          </p>
          <Tools tools={chips} />
          {!compact && !short && <Features features={project.features} />}
          <div className="mt-auto">{actions}</div>
        </div>
      </Card>
    </Reveal>
  );
}
