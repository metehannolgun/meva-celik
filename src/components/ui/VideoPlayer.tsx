"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type VideoPlayerProps = {
  src: string;
  poster: string;
  alt: string;
  playLabel: string;
};

// Shows a poster first; the video file is only requested after the click,
// so it never slows down the initial page load.
export function VideoPlayer({ src, poster, alt, playLabel }: VideoPlayerProps) {
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // The button disappears on click, so hand keyboard focus to the video.
  useEffect(() => {
    if (playing) videoRef.current?.focus();
  }, [playing]);

  if (playing) {
    return (
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        aria-label={alt}
        controls
        autoPlay
        muted
        playsInline
        className="size-full object-cover"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={playLabel}
      className="group relative block size-full focus-visible:ring-4 focus-visible:ring-primer focus-visible:ring-inset"
    >
      <Image
        src={poster}
        alt={alt}
        fill
        sizes="(min-width: 768px) 33vw, 100vw"
        className="object-cover"
      />
      <span aria-hidden="true" className="absolute inset-0 grid place-items-center">
        <span className="grid size-16 place-items-center rounded-full bg-white/90 text-steel transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none">
          <svg viewBox="0 0 24 24" className="ml-1 size-6 fill-current">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
      </span>
    </button>
  );
}
