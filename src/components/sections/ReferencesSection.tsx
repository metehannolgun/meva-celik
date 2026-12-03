import Link from "next/link";
import { ReferenceList } from "@/components/sections/ReferenceList";
import { references } from "@/content/references";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

// Home page: the most recent works, in the same row layout as the full page.
const HOME_COUNT = 4;

export function ReferencesSection({ locale, t }: { locale: Locale; t: Dictionary["references"] }) {
  return (
    <section
      id="referanslar"
      aria-labelledby="referanslar-baslik"
      className="pb-[clamp(64px,8vw,110px)]"
    >
      <div className="mx-auto max-w-7xl px-5">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2
            id="referanslar-baslik"
            className="text-[length:clamp(36px,4.6vw,64px)] leading-[0.95] font-[850] [font-stretch:66%]"
          >
            {t.sectionTitle}
          </h2>
          <Link
            href={localePath(locale, "/referanslar")}
            className="inline-block rounded-full border border-hairline px-6 py-3 font-semibold transition-colors hover:border-steel"
          >
            {t.all}
          </Link>
        </div>
        <ReferenceList locale={locale} t={t} items={references.slice(0, HOME_COUNT)} />
      </div>
    </section>
  );
}
