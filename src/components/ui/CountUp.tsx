"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import { fill, formatNumber } from "@/i18n/format";

type CountUpProps = {
  value: number;
  locale: Locale;
  /** Dictionary template with an `{n}` placeholder, e.g. "{n} m²". */
  template: string;
  /** Count time in ms. */
  duration?: number;
};

/**
 * A figure that counts up from 0 the first time it scrolls into view.
 * The server renders the real value, so without JavaScript (or with reduced motion, or when the figure
 * is already on screen at load) the final number is simply shown; nothing is ever hidden or wrong.
 */
export function CountUp({ value, locale, template, duration = 1100 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let decided = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!decided) {
          decided = true;
          // Already visible at load: keep the final value instead of flashing 0.
          if (entry.isIntersecting) {
            observer.disconnect();
            return;
          }
          setShown(0);
          return;
        }
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          setShown(Math.round(value * (1 - Math.pow(1 - t, 3))));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, duration]);

  return <span ref={ref}>{fill(template, { n: formatNumber(locale, shown) })}</span>;
}
