import Image from "next/image";
import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

export function Facility({ locale, t }: { locale: Locale; t: Dictionary["facility"] }) {
  return (
    <section
      id="tesis"
      aria-labelledby="tesis-baslik"
      className="wipe-host py-[clamp(80px,10vw,130px)]"
    >
      <div className="mx-auto max-w-7xl px-5">
        <div className="on-dark relative aspect-[4/5] overflow-hidden rounded-media bg-steel text-white md:aspect-auto md:h-[clamp(380px,38vw,540px)]">
          {/* The photo is wiped in from the start side as the section scrolls into view (`.wipe` in globals.css);
              the steel background shows until then, so the white text is always readable. */}
          <div className="wipe absolute inset-0">
            <Image
              src="/images/imalat.jpg"
              alt={t.imageAlt}
              fill
              sizes="(min-width: 1280px) 1216px, 100vw"
              className="object-cover"
            />
            {/* The text sits on the start side, so the dark side of the gradient follows the reading direction. */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(0deg,rgba(15,17,20,0.9),rgba(15,17,20,0.1)_70%)] md:bg-[linear-gradient(90deg,rgba(15,17,20,0.85),rgba(15,17,20,0.2)_65%)] md:rtl:bg-[linear-gradient(270deg,rgba(15,17,20,0.85),rgba(15,17,20,0.2)_65%)]"
            />
          </div>
          <div className="absolute bottom-[clamp(24px,4vw,56px)] start-[clamp(24px,4vw,56px)] max-w-[30em] pe-6">
            <h2
              id="tesis-baslik"
              className="text-[length:clamp(36px,4.6vw,64px)] leading-[0.95] font-[850] [font-stretch:66%]"
            >
              {t.title}
            </h2>
            <p className="mt-4 text-white/85">{t.text}</p>
            <Link
              href={localePath(locale, "/hakkimizda")}
              className="mt-5 inline-block rounded-full bg-white px-6 py-3 font-semibold text-steel transition-colors hover:bg-surface"
            >
              {t.cta}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
