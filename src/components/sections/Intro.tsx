import type { Dictionary } from "@/i18n/types";

const BRAND = "Meva Çelik";

/** Bold the brand name wherever it appears in the statement (it starts the Turkish and English text). */
function withBrand(text: string) {
  const at = text.indexOf(BRAND);
  if (at === -1) return text;
  return (
    <>
      {text.slice(0, at)}
      <strong className="font-bold">{BRAND}</strong>
      {text.slice(at + BRAND.length)}
    </>
  );
}

export function Intro({ t }: { t: Dictionary["intro"] }) {
  return (
    <section
      aria-label={t.label}
      className="pt-[clamp(64px,9vw,120px)] pb-[clamp(64px,8vw,110px)]"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1.45fr_1fr] lg:items-start lg:gap-[clamp(48px,6vw,96px)]">
        <p className="text-[length:clamp(26px,3.2vw,42px)] leading-[1.22] tracking-[-0.01em] text-steel">
          {withBrand(t.text)}
        </p>

        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-1 lg:gap-y-0">
          {t.facts.map((fact) => (
            <div key={fact.title} className="border-t border-steel pt-4 lg:py-5">
              <dt className="text-[length:clamp(22px,2.2vw,30px)] leading-tight font-extrabold [font-stretch:70%]">
                {fact.title}
              </dt>
              <dd className="mt-1 text-[15px] leading-snug text-muted">{fact.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
