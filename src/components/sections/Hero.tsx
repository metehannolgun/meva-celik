import Image from "next/image";
import Link from "next/link";
import { HERO } from "@/content/home";

export function Hero() {
  return (
    <section
      aria-label="Giriş"
      className="on-dark relative h-svh min-h-[640px] overflow-hidden bg-steel text-white"
    >
      <div className="hero-scene">
        <Image
          src="/images/hero.jpg"
          alt="Montajı süren üç katlı çelik yapı iskeleti, kırmızı çapraz bağlantılarla"
          fill
          priority
          sizes="(max-aspect-ratio: 4/3) 134svh, 100vw"
          className="object-cover"
        />
        {/*
          Dimension lines drawn once on load. All coordinates are measured on hero.jpg (1600x1200):
            roof edge  A (143, 352) -> B (737, 131)   (top rail, front-left face)
            corner col top (737, 131), ground at its base ~ (733, 742) (base is hidden behind the panel stack)
          Length: dimension line parallel to AB, 46 units outside it, with witness lines and 45deg ticks.
          Height: vertical dimension line 78 units right of the front corner column.
          Re-measure these if hero.jpg is replaced.
        */}
        <svg className="hero-dims" viewBox="0 0 1600 1200" aria-hidden="true">
          <path className="line" pathLength="1" d="M127 308.9 L721 87.9" />
          <path className="line" pathLength="1" d="M140.2 344.5 L123.5 299.5 M734.2 123.5 L717.5 78.5" />
          <path className="line" pathLength="1" d="M122.4 318.9 L131.5 298.9 M716.4 97.9 L725.5 77.9" />
          <text transform="translate(419 185) rotate(-20.4)" textAnchor="middle">
            {HERO.dimensions.length}
          </text>

          <path className="line late" pathLength="1" d="M815 131 V742" />
          <path className="line late" pathLength="1" d="M749 131 H827 M741 742 H827" />
          <path className="line late" pathLength="1" d="M807.2 138.8 L822.8 123.2 M807.2 749.8 L822.8 734.2" />
          <text x="832" y="447">
            {HERO.dimensions.height}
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
          {HERO.title}
        </h1>
        <div>
          <p className="max-w-[28em] text-base text-white/90 md:text-lg">{HERO.text}</p>
          <div className="mt-5 flex flex-wrap gap-2.5 md:mt-6">
            <Link
              href="#teklif"
              className="rounded-full bg-primer px-6 py-3.5 font-semibold text-white transition-colors hover:bg-primer-dark"
            >
              {HERO.primaryCta}
            </Link>
            <Link
              href={HERO.secondaryCta.href}
              className="hidden rounded-full bg-white/15 px-6 py-3.5 font-semibold text-white ring-1 ring-white/45 transition-colors ring-inset hover:bg-white/25 md:inline-block"
            >
              {HERO.secondaryCta.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
