import type { Reference } from "@/content/types";
import type { Locale } from "@/i18n/config";
import { fill, formatNumber } from "@/i18n/format";
import type { Dictionary } from "@/i18n/types";

type ReferenceListProps = {
  locale: Locale;
  t: Dictionary["references"];
  items: readonly Reference[];
};

export function ReferenceList({ locale, t, items }: ReferenceListProps) {
  return (
    <ul className="border-t border-steel">
      {items.map((r) => {
        const text = t.items[r.id];
        const meta = [text.place, text.note].filter(Boolean).join(" · ");
        const figures = [
          r.areaM2 ? fill(t.areaFormat, { n: formatNumber(locale, r.areaM2) }) : null,
          r.steelTons ? fill(t.tonsFormat, { n: formatNumber(locale, r.steelTons) }) : null,
        ].filter(Boolean);

        return (
          <li
            key={r.id}
            className="grid gap-x-8 gap-y-1 border-b border-hairline py-5 md:grid-cols-[6rem_1fr_auto] md:items-baseline md:py-6"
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
              <p className="font-medium tabular-nums md:text-end">{figures.join(" · ")}</p>
            )}
          </li>
        );
      })}
    </ul>
  );
}
