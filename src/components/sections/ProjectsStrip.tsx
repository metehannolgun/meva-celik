"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { projects } from "@/content/projects";
import { STRUCTURE_LABELS } from "@/content/services";

export function ProjectsStrip() {
  const strip = useRef<HTMLUListElement>(null);
  const hasPlaceholder = projects.some((p) => p.isPlaceholder);

  const scroll = (direction: 1 | -1) => {
    const el = strip.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: direction * (card.offsetWidth + 20), behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section
      id="projeler"
      aria-labelledby="projeler-baslik"
      className="on-dark bg-steel py-[clamp(80px,10vw,130px)] text-white"
    >
      <div className="mx-auto flex max-w-7xl items-end justify-between gap-6 px-5">
        <h2
          id="projeler-baslik"
          className="text-[length:clamp(38px,5vw,68px)] leading-[0.95] font-[850] [font-stretch:66%]"
        >
          Son projeler
        </h2>
        <div className="hidden gap-2 md:flex">
          {([-1, 1] as const).map((direction) => (
            <button
              key={direction}
              type="button"
              onClick={() => scroll(direction)}
              aria-label={direction === -1 ? "Önceki projeler" : "Sonraki projeler"}
              className="size-12 rounded-full border border-white/35 text-xl transition-colors hover:bg-white/10"
            >
              <span aria-hidden="true">{direction === -1 ? "‹" : "›"}</span>
            </button>
          ))}
        </div>
      </div>

      <ul
        ref={strip}
        className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-pl-5 px-5 pb-2 [scrollbar-width:none] md:scroll-pl-[max(1.25rem,calc((100vw-80rem)/2+1.25rem))] md:pl-[max(1.25rem,calc((100vw-80rem)/2+1.25rem))] [&::-webkit-scrollbar]:hidden"
      >
        {projects.map((p) => (
          <li key={p.slug} className="w-[min(460px,82vw)] shrink-0 snap-start">
            <Link href={`/projeler/${p.slug}`} className="group block">
              <div className="relative aspect-[4/5] overflow-hidden rounded-media bg-steel-2">
                <Image
                  src={p.images[0].src}
                  alt={p.images[0].alt}
                  fill
                  sizes="(min-width: 640px) 460px, 82vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none"
                />
                <span className="absolute top-3.5 left-3.5 rounded-full bg-white/90 px-3 py-1 text-[13px] font-semibold text-steel">
                  {STRUCTURE_LABELS[p.type]}
                </span>
              </div>
              <h3 className="mt-4 text-[22px] font-bold">{p.title}</h3>
              <p className="text-[15px] text-white/70">
                {p.district}, {p.city}
                {p.year ? ` · ${p.year}` : ""}
              </p>
            </Link>
          </li>
        ))}

        <li className="w-[min(460px,82vw)] shrink-0 snap-start pr-5">
          <Link
            href="/projeler"
            className="grid aspect-[4/5] place-items-center rounded-media border border-dashed border-white/35 p-6 text-center text-lg font-semibold text-white/80 transition-colors hover:border-white hover:text-white"
          >
            Tüm projeleri gör
          </Link>
        </li>
      </ul>

      {hasPlaceholder && (
        <p className="mx-auto mt-6 max-w-7xl px-5 text-sm text-white/70">
          Örnek projeler: fotoğraflar gerçektir, isim ve bilgiler yer tutucudur.
        </p>
      )}
    </section>
  );
}
