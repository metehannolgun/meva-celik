import { CountUp } from "@/components/ui/CountUp";
import { referenceTotals } from "@/content/references";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

const BRAND = "Meva Çelik";
const BRAND_WORDS = BRAND.split(" ");

/**
 * The statement, one span per word: each word fades from pale to full ink while the paragraph scrolls
 * up (`.wh` in globals.css), so the sentence is read as it darkens. The brand name stays bold.
 * Without scroll-driven animation support, or with reduced motion, it is plain full-ink text.
 */
function Statement({ text }: { text: string }) {
  const words = text.split(" ");
  const brandAt = words.findIndex((_, i) => BRAND_WORDS.every((b, j) => words[i + j]?.startsWith(b)));

  return (
    <>
      {words.map((word, i) => {
        const bold = brandAt !== -1 && i >= brandAt && i < brandAt + BRAND_WORDS.length;
        return (
          <span key={i}>
            <span
              className={`wh ${bold ? "font-bold" : ""}`}
              style={{ "--p": i / words.length } as React.CSSProperties}
            >
              {word}
            </span>
            {i < words.length - 1 && " "}
          </span>
        );
      })}
    </>
  );
}

export function Intro({ locale, t }: { locale: Locale; t: Dictionary["intro"] }) {
  const stats = [
    { value: referenceTotals.works, ...t.stats.works },
    { value: referenceTotals.tons, ...t.stats.tons },
    { value: referenceTotals.area, ...t.stats.area },
  ];

  return (
    <section
      aria-label={t.label}
      className="pt-[clamp(64px,9vw,120px)] pb-[clamp(64px,8vw,110px)]"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1.45fr_1fr] lg:items-start lg:gap-[clamp(48px,6vw,96px)]">
        <p className="wh-host text-[length:clamp(26px,3.2vw,42px)] leading-[1.22] tracking-[-0.01em] text-steel">
          <Statement text={t.text} />
        </p>

        <div>
          <dl>
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse border-t border-steel py-5 first:pt-4">
                <dt className="mt-1 text-[15px] leading-snug text-muted">{stat.label}</dt>
                <dd className="text-[length:clamp(40px,4.4vw,64px)] leading-none font-extrabold tabular-nums [font-stretch:70%]">
                  {/* LTR so the "+" stays after the digits in Arabic too (otherwise "9+" displays as "+9"). */}
                  <span dir="ltr" className="inline-block">
                    <CountUp value={stat.value} locale={locale} template={stat.format} />
                  </span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="border-t border-hairline pt-4 text-[14px] leading-snug text-muted">{t.note}</p>
        </div>
      </div>
    </section>
  );
}
