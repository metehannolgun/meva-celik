import Link from "next/link";
import { ReferenceList } from "@/components/sections/ReferenceList";
import { references } from "@/content/references";

// Home page: the most recent works, in the same row layout as the full page.
const HOME_COUNT = 4;

export function ReferencesSection() {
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
            Tamamlanan işler
          </h2>
          <Link
            href="/referanslar"
            className="inline-block rounded-full border border-hairline px-6 py-3 font-semibold transition-colors hover:border-steel"
          >
            Tüm referanslar
          </Link>
        </div>
        <ReferenceList items={references.slice(0, HOME_COUNT)} />
      </div>
    </section>
  );
}
