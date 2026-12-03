"use client";

import { useId } from "react";
import type { Locale } from "@/i18n/config";

// Emoji flags do not render on Windows, so the flags are drawn as SVG (3:2 box, cropped to fit).
// A flag stands for a country, not a language: English uses the UK flag, Arabic the UAE flag.

/** Five-pointed star as an SVG polygon, one tip pointing right. */
function starPoints(cx: number, cy: number, outer: number) {
  const inner = outer * 0.382;
  return Array.from({ length: 10 }, (_, i) => {
    const angle = (Math.PI / 5) * i;
    const r = i % 2 === 0 ? outer : inner;
    return `${(cx + r * Math.cos(angle)).toFixed(2)},${(cy + r * Math.sin(angle)).toFixed(2)}`;
  }).join(" ");
}

export function Flag({ locale, className = "" }: { locale: Locale; className?: string }) {
  const id = useId();

  return (
    <span
      aria-hidden="true"
      className={`inline-block h-4 w-6 shrink-0 overflow-hidden rounded-[3px] ring-1 ring-black/15 ${className}`}
    >
      {locale === "tr" && (
        <svg viewBox="0 0 30 20" className="size-full" preserveAspectRatio="xMidYMid slice">
          <rect width="30" height="20" fill="#e30a17" />
          <circle cx="10.6" cy="10" r="5" fill="#fff" />
          <circle cx="11.9" cy="10" r="4" fill="#e30a17" />
          <polygon points={starPoints(15.2, 10, 2.3)} fill="#fff" />
        </svg>
      )}

      {locale === "en" && (
        <svg viewBox="0 0 60 30" className="size-full" preserveAspectRatio="xMidYMid slice">
          <clipPath id={`${id}-s`}>
            <path d="M0 0v30h60V0z" />
          </clipPath>
          <clipPath id={`${id}-t`}>
            <path d="M30 15h30v15zv15H0zH0V0zV0h30z" />
          </clipPath>
          <g clipPath={`url(#${id}-s)`}>
            <path d="M0 0v30h60V0z" fill="#012169" />
            <path d="M0 0l60 30M60 0L0 30" stroke="#fff" strokeWidth="6" />
            <path d="M0 0l60 30M60 0L0 30" clipPath={`url(#${id}-t)`} stroke="#c8102e" strokeWidth="4" />
            <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
            <path d="M30 0v30M0 15h60" stroke="#c8102e" strokeWidth="6" />
          </g>
        </svg>
      )}

      {locale === "ar" && (
        <svg viewBox="0 0 30 20" className="size-full" preserveAspectRatio="xMidYMid slice">
          <rect width="30" height="20" fill="#fff" />
          <rect width="30" height="6.67" fill="#00732f" />
          <rect y="13.33" width="30" height="6.67" fill="#000" />
          <rect width="7.5" height="20" fill="#ce1126" />
        </svg>
      )}
    </span>
  );
}
