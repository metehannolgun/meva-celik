import type { Reference } from "@/content/types";

const nf = new Intl.NumberFormat("tr-TR");

function figures(r: Reference): string[] {
  const out: string[] = [];
  if (r.areaM2) out.push(`${nf.format(r.areaM2)} m²`);
  if (r.steelTons) out.push(`${nf.format(r.steelTons)} ton çelik`);
  return out;
}

export function ReferenceList({ items }: { items: readonly Reference[] }) {
  return (
    <ul className="border-t border-steel">
      {items.map((r, i) => {
        const meta = [r.place, r.note].filter(Boolean).join(" · ");
        const nums = figures(r);
        return (
          <li
            key={`${r.title}-${r.year ?? "x"}-${i}`}
            className="grid gap-x-8 gap-y-1 border-b border-hairline py-5 md:grid-cols-[6rem_1fr_auto] md:items-baseline md:py-6"
          >
            <p className="text-lg font-semibold tabular-nums text-muted md:text-xl">
              {r.year ?? (
                <>
                  <span aria-hidden="true">—</span>
                  <span className="sr-only">Yıl belirtilmemiş</span>
                </>
              )}
            </p>
            <div>
              <h3 className="text-xl font-semibold md:text-2xl">{r.title}</h3>
              {meta && <p className="mt-0.5 text-muted">{meta}</p>}
            </div>
            {nums.length > 0 && (
              <p className="font-medium tabular-nums md:text-right">{nums.join(" · ")}</p>
            )}
          </li>
        );
      })}
    </ul>
  );
}
