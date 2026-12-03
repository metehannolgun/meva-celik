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
        {/* Dimension lines drawn once on load: length along the roof edge, height at the corner. */}
        <svg className="hero-dims" viewBox="0 0 1600 1200" aria-hidden="true">
          <g transform="translate(-10 -34)">
            <path className="line" pathLength="1" d="M145 350 L735 140" />
            <path className="line" pathLength="1" d="M135 322 L155 378 M725 112 L745 168" />
            <text transform="translate(452 225) rotate(-19.6)" textAnchor="middle">
              {HERO.dimensions.length}
            </text>
          </g>
          {/* Height: vertical dimension line beside the front corner column, from the ground to the roof edge. */}
          <path className="line late" pathLength="1" d="M745 136 H845 M745 742 H845 M820 136 V742" />
          <path className="line late" pathLength="1" d="M808 154 L832 118 M808 760 L832 724" />
          <text x="850" y="452">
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
