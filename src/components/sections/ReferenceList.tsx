import { Fragment } from "react";
import type { Reference } from "@/content/types";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { CountUp } from "@/components/ui/CountUp";

type ReferenceListProps = {
  locale: Locale;
  t: Dictionary["references"];
  items: readonly Reference[];
};

export function ReferenceList({ locale, t, items }: ReferenceListProps) {
  // The line under a row is as long as the work's floor area compared with the largest one listed.
  const maxArea = Math.max(0, ...items.map((r) => r.areaM2 ?? 0));

  return (
    <ul className="border-t border-steel">
      {items.map((r) => {
        const text = t.items[r.id];
        const meta = [text.place, text.note].filter(Boolean).join(" · ");
        const figures = [
          r.areaM2 ? { value: r.areaM2, template: t.areaFormat } : null,
          r.steelTons ? { value: r.steelTons, template: t.tonsFormat } : null,
        ].filter((f) => f !== null);

        return (
          <li
            key={r.id}
            className="relative grid gap-x-8 gap-y-1 border-b border-hairline py-5 md:grid-cols-[6rem_1fr_auto] md:items-baseline md:py-6"
          >
            <p className="text-lg font-semibold tabular-nums text-muted md:text-xl">
              {r.year ?? (
                <>
                  <span aria-hidden="true">—</span>
                  <span className="sr-only">{t.noYear}</span>
                </>
              )}
            </p>
            <div>
              <h3 className="text-xl font-semibold md:text-2xl">{text.title}</h3>
              {meta && <p className="mt-0.5 text-muted">{meta}</p>}
            </div>
            {figures.length > 0 && (
              <p className="font-medium tabular-nums md:text-end">
                {figures.map((f, i) => (
                  <Fragment key={f.template}>
                    {i > 0 && " · "}
                    <CountUp value={f.value} locale={locale} template={f.template} />
                  </Fragment>
                ))}
              </p>
            )}
            {r.areaM2 && maxArea > 0 && (
              <span
                aria-hidden="true"
                className="ref-bar pointer-events-none absolute start-0 -bottom-px h-0.5 bg-primer"
                style={{ width: `${(r.areaM2 / maxArea) * 100}%` }}
              />
            )}
          </li>
        );
      })}
    </ul>
  );
}
