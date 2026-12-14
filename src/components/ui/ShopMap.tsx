import { company } from "@/content/company";
import type { Locale } from "@/i18n/config";

// The map is desaturated to the galvanized-grey palette; the only colour on it is the primer-red marker.
// Size and rounding come from the caller via `className`.
export function ShopMap({ locale, title, className = "" }: { locale: Locale; title: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-surface ${className}`}>
      <iframe
        title={title}
        src={`https://www.google.com/maps?ll=${company.geo.lat},${company.geo.lng}&z=17&output=embed&hl=${locale}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 h-full w-full border-0 grayscale contrast-[0.92]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-white bg-primer shadow-[0_0_0_10px_rgb(178_58_34/0.18)]"
      />
    </div>
  );
}
