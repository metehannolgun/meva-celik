import Image from "next/image";
import { FrameDrawing } from "@/components/ui/FrameDrawing";
import { VideoPlayer } from "@/components/ui/VideoPlayer";
import { PROCESS_VISUALS } from "@/content/process";
import type { Dictionary } from "@/i18n/types";

export function Process({ t }: { t: Dictionary["process"] }) {
  return (
    <section
      id="surec"
      aria-labelledby="surec-baslik"
      className="py-[clamp(60px,8vw,110px)]"
    >
      <div className="mx-auto max-w-7xl px-5">
        <h2
          id="surec-baslik"
          className="text-[length:clamp(32px,4vw,56px)] leading-[1.05] font-bold [font-stretch:66%]"
        >
          {t.title}
        </h2>
        <p className="mt-4 max-w-[34em] text-lg text-muted">{t.intro}</p>

        <ol className="mt-12 grid gap-12 md:grid-cols-3 md:gap-8">
          {t.steps.map((step, index) => {
            const visual = PROCESS_VISUALS[index];
            return (
              <li key={step.name} className="fd-host relative border-t border-steel pt-5">
                {/* Red line over the step's top rule: fills as the step scrolls in, one step after another (`.step-line`). */}
                <span
                  aria-hidden="true"
                  className="step-line pointer-events-none absolute start-0 top-[-1px] h-[3px] w-full bg-primer"
                  style={{ "--i": index } as React.CSSProperties}
                />
                <div className="relative aspect-[4/3] overflow-hidden rounded-media bg-surface md:aspect-[4/5]">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-4 start-4 z-10 grid size-10 place-items-center rounded-full bg-white font-bold text-steel"
                  >
                    {index + 1}
                  </span>
                  {visual.kind === "drawing" && <FrameDrawing label={t.drawingLabel} />}
                  {visual.kind === "image" && (
                    <Image
                      src={visual.src}
                      alt={t.imageAlt}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover"
                    />
                  )}
                  {visual.kind === "video" && (
                    <VideoPlayer
                      src={visual.src}
                      poster={visual.poster}
                      alt={t.videoAlt}
                      playLabel={t.playLabel}
                    />
                  )}
                </div>
                <h3 className="mt-6 text-[28px] leading-none font-bold [font-stretch:66%]">{step.name}</h3>
                <p className="mt-3 max-w-[28em] text-[17px] leading-[1.6] text-muted">
                  {step.text}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
