"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { ProjectVideo } from "@/data/projects";

type Props = {
  title: string;
  image?: string;
  video?: ProjectVideo;
  aspect?: string;
  fit?: "cover" | "contain";
  className?: string;
  /** Optional control from the parent (e.g. a "Play Demo" button). */
  playing?: boolean;
  onPlayChange?: (playing: boolean) => void;
};

function PlayOverlay({ title }: { title: string }) {
  return (
    <>
      <span className="absolute inset-0 bg-navy/10 transition-colors duration-300 group-hover/media:bg-navy/25" />
      <span className="relative flex flex-col items-center gap-3">
        <span
          aria-hidden
          className="grid h-14 w-14 place-items-center rounded-full bg-white text-accent-deep group-hover/media:text-accent-darkest shadow-[0_8px_24px_rgba(23,37,84,0.35)] ring-4 ring-white/40 transition-transform duration-300 group-hover/media:scale-110 sm:h-16 sm:w-16"
        >
          <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6 fill-current sm:h-7 sm:w-7">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
      </span>
      <span className="sr-only">Play {title} demo video</span>
    </>
  );
}

// Mounted only after a click. Starts playback explicitly (no autoplay
// attribute, so the browser never resumes it on its own) and pauses every
// other demo video on the page, so each card plays only its own video.
function DemoVideo({
  src,
  poster,
  title,
}: {
  src: string;
  poster?: string;
  title: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    ref.current?.play().catch(() => {
      /* user can press play in the native controls */
    });
  }, []);
  return (
    <video
      ref={ref}
      className="h-full w-full object-contain"
      controls
      playsInline
      preload="auto"
      poster={poster}
      aria-label={`${title} demo video`}
      onPlay={() => {
        document.querySelectorAll("video").forEach((v) => {
          if (v !== ref.current) v.pause();
        });
      }}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}

export default function MediaPlayer({
  title,
  image,
  video,
  aspect = "aspect-video",
  fit = "cover",
  className = "",
  playing: playingProp,
  onPlayChange,
}: Props) {
  const [inner, setInner] = useState(false);
  const playing = playingProp ?? inner;
  const setPlaying = (v: boolean) => {
    setInner(v);
    onPlayChange?.(v);
  };
  const poster = video?.poster ?? image;
  const box = `group/media relative ${aspect} w-full overflow-hidden rounded-2xl bg-navy ${className}`;

  const posterImage = poster && (
    <Image
      src={poster}
      alt={`Preview of the ${title} project`}
      fill
      sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw"
      className="object-contain"
    />
  );

  // Local video file: poster first, load and play only after a click.
  if (video?.src) {
    if (!playing) {
      return (
        <button
          suppressHydrationWarning
          type="button"
          onClick={() => setPlaying(true)}
          className={`${box} grid cursor-pointer place-items-center`}
          aria-label={`Play ${title} demo video`}
        >
          {posterImage}
          <PlayOverlay title={title} />
        </button>
      );
    }
    return (
      <div className={box}>
        <DemoVideo src={video.src} poster={poster} title={title} />
      </div>
    );
  }

  // Hosted video (YouTube / Loom): load only after a click.
  if (video?.embedUrl) {
    return (
      <div className={box}>
        {playing ? (
          <iframe
            src={video.embedUrl}
            title={`${title} demo video`}
            className="absolute inset-0 h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        ) : (
          <button
            suppressHydrationWarning
            type="button"
            onClick={() => setPlaying(true)}
            className="absolute inset-0 grid cursor-pointer place-items-center"
            aria-label={`Play ${title} demo video`}
          >
            {posterImage}
            <PlayOverlay title={title} />
          </button>
        )}
      </div>
    );
  }

  // Image only
  if (image) {
    return (
      <div className={box}>
        <Image
          src={image}
          alt={`Preview of the ${title} project`}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className={`${fit === "contain" ? "object-contain p-2" : "object-cover"} transition-transform duration-500 group-hover:scale-[1.04]`}
        />
      </div>
    );
  }

  // No media yet: honest placeholder
  return (
    <div
      className={`${box} grid place-items-center bg-gradient-to-br from-navy to-secondary`}
    >
      <span className="rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white/80">
        Preview coming soon
      </span>
    </div>
  );
}
