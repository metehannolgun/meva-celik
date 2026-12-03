"use client";

import { useEffect, useState } from "react";
import { company } from "@/content/company";
import type { Dictionary } from "@/i18n/types";
import { whatsappHref } from "@/lib/contact";

/** Scroll distance (px) after which the back-to-top button appears. */
const SHOW_AFTER = 600;

const circle =
  "flex size-12 items-center justify-center rounded-full shadow-[0_8px_22px_-6px_rgba(27,31,35,0.45)] transition-transform duration-200 hover:scale-105 motion-reduce:transition-none motion-reduce:hover:scale-100";

/**
 * Floating shortcuts at the bottom corner: WhatsApp (direct chat) and back-to-top.
 * On phones they sit above the sticky MobileBar, so they never cover its buttons.
 */
export function FloatingActions({ t }: { t: Dictionary["floating"] }) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > SHOW_AFTER);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className="fixed end-4 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-30 flex flex-col items-center gap-3 md:end-6 md:bottom-6">
      {showTop && (
        <button
          type="button"
          onClick={toTop}
          aria-label={t.top}
          title={t.top}
          className={`${circle} animate-menu-in bg-steel text-white ring-2 ring-white/90 motion-reduce:animate-none`}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5">
            <path d="M6 14.5l6-6 6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      )}
      <a
        href={whatsappHref(company.whatsapp)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.whatsapp}
        title={t.whatsapp}
        // Phones already have WhatsApp in the sticky bottom bar, so this one is for larger screens.
        className={`${circle} bg-[#25d366] text-white max-md:hidden`}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-7">
          <path
            d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M9.2 8.2c-.4.5-.4 1.4.2 2.6.8 1.6 2.2 3 3.9 3.7 1.1.4 1.8.2 2.3-.4l.4-.6-1.9-1-.8.7c-.9-.4-1.9-1.4-2.3-2.3l.7-.8-1-1.9-.6.4z"
            fill="currentColor"
          />
        </svg>
      </a>
    </div>
  );
}
