import Image from "next/image";
import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

export function Hero({ locale, t }: { locale: Locale; t: Dictionary["hero"] }) {
  return (
    <section
      aria-label="Meva Çelik"
      className="on-dark relative h-svh min-h-[640px] overflow-hidden bg-steel text-white"
    >
      <div className="hero-scene">
        <Image
          src="/images/hero.jpg"
          alt={t.imageAlt}
          fill
          // Eager + high fetch priority (LCP image). Next adds a <link rel="preload"> for it; in a 390px
          // emulated viewport Chrome may log an "unused preload" notice because the preload and the <img>
          // pick different srcset widths there. It is only a console note, not a user-facing problem.
          loading="eager"
          fetchPriority="high"
          sizes="(max-aspect-ratio: 4/3) 134svh, 100vw"
          className="object-cover"
        />
        {/*
          Dimension lines drawn once on load. All coordinates are measured on hero.jpg (1600x1200):
            roof edge  A (142, 352) -> B (735, 131)   (top rail corners, front-left face)
          Only the length is dimensioned: the extension lines start exactly at the two top corners,
          the dimension line runs parallel to AB, 46 units outside it, with 45deg ticks.
          Re-measure these if hero.jpg is replaced.
        */}
        <svg className="hero-dims" viewBox="0 0 1600 1200" aria-hidden="true">
          <path className="line" pathLength="1" d="M125.9 308.9 L718.9 87.9" />
          <path className="line" pathLength="1" d="M142 352 L121.7 297.7 M735 131 L714.7 76.7" />
          <path className="line" pathLength="1" d="M121.4 318.9 L130.5 298.9 M714.4 97.9 L723.5 77.9" />
          <text transform="translate(417.5 185.3) rotate(-20.4)" textAnchor="middle">
            {t.lengthLabel}
          </text>
        </svg>
      </div>

      {/* Scrim: darkens the sky for the header and the road for the headline. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,17,20,0.55)_0%,rgba(15,17,20,0)_22%,rgba(15,17,20,0)_48%,rgba(15,17,20,0.88)_100%)]"
      />

      <div className="absolute inset-x-0 bottom-0 mx-auto grid max-w-7xl items-end gap-5 px-5 pb-24 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] md:gap-12 md:pb-[clamp(40px,7vh,72px)]">
        <h1 className="text-[clamp(2.125rem,12.5vw,3rem)] leading-[1.02] font-[850] [font-stretch:66%] md:text-[clamp(40px,5.2vw,76px)] md:leading-[0.95]">
          {t.title}
        </h1>
        <div>
          <p className="max-w-[28em] text-base text-white/90 md:text-lg">{t.text}</p>
          <div className="mt-5 flex flex-wrap gap-2.5 md:mt-6">
            <Link
              href="#teklif"
              className="rounded-full bg-primer px-6 py-3.5 font-semibold text-white transition-colors hover:bg-primer-dark"
            >
              {t.primaryCta}
            </Link>
            <Link
              href={localePath(locale, "/referanslar")}
              className="hidden rounded-full bg-white/15 px-6 py-3.5 font-semibold text-white ring-1 ring-white/45 transition-colors ring-inset hover:bg-white/25 md:inline-block"
            >
              {t.secondaryCta}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
