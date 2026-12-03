import Image from "next/image";
import { FrameDrawing } from "@/components/ui/FrameDrawing";
import { VideoPlayer } from "@/components/ui/VideoPlayer";
import { PROCESS } from "@/content/process";

export function Process() {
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
          {PROCESS.title}
        </h2>
        <p className="mt-4 max-w-[34em] text-lg text-muted">{PROCESS.intro}</p>

        <ol className="mt-12 grid gap-12 md:grid-cols-3 md:gap-8">
          {PROCESS.steps.map((step, index) => (
            <li key={step.name} className="border-t border-steel pt-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-media bg-surface md:aspect-[4/5]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-4 left-4 z-10 grid size-10 place-items-center rounded-full bg-white font-bold text-steel"
                >
                  {index + 1}
                </span>
                {step.visual.kind === "drawing" && <FrameDrawing />}
                {step.visual.kind === "image" && (
                  <Image
                    src={step.visual.src}
                    alt={step.visual.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                  />
                )}
                {step.visual.kind === "video" && (
                  <VideoPlayer
                    src={step.visual.src}
                    poster={step.visual.poster}
                    alt={step.visual.alt}
                    playLabel={step.visual.playLabel}
                  />
                )}
              </div>
              <h3 className="mt-6 text-[28px] leading-none font-bold [font-stretch:66%]">{step.name}</h3>
              <p className="mt-3 max-w-[28em] text-[17px] leading-[1.6] text-muted">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
