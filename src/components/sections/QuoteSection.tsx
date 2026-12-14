import { QuoteForm } from "@/components/forms/QuoteForm";
import { ShopMap } from "@/components/ui/ShopMap";
import { company } from "@/content/company";
import { CRANE_RENTAL } from "@/content/services";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { whatsappHref } from "@/lib/contact";

const quickLink =
  "flex items-center justify-between gap-4 rounded-xl bg-white/[0.07] px-5 py-4 font-semibold transition-[background-color,translate] duration-200 hover:-translate-y-0.5 hover:bg-white/[0.12] motion-reduce:hover:translate-y-0";

export function QuoteSection({ locale, t }: { locale: Locale; t: Dictionary }) {
  const q = t.quoteSection;

  return (
    <section id="teklif" aria-labelledby="teklif-baslik" className="scroll-mt-20 px-0 pb-0 md:px-5 md:pb-12">
      <div className="on-dark mx-auto grid max-w-[calc(80rem+10rem)] gap-[clamp(32px,5vw,72px)] bg-steel p-[clamp(24px,6vw,80px)] text-white md:rounded-[28px] lg:grid-cols-[1fr_1.15fr] lg:grid-rows-[auto_1fr]">
        <div className="lg:col-start-1 lg:row-start-1">
          <h2
            id="teklif-baslik"
            className="text-[length:clamp(40px,5.4vw,76px)] leading-[0.95] font-[850] [font-stretch:66%]"
          >
            {q.title}
          </h2>
          <p className="mt-5 mb-8 max-w-md text-white/75">{q.text}</p>
          <div className="grid gap-2.5">
            <a href={`tel:${company.phone}`} className={quickLink}>
              <span>
                {q.call}
                <span className="block text-[13px] font-normal text-white/70">{t.hours}</span>
              </span>
              <span dir="ltr">{company.phoneDisplay}</span>
            </a>
            <a href={whatsappHref(company.whatsapp)} target="_blank" rel="noopener noreferrer" className={quickLink}>
              <span>
                {q.whatsapp}
                <span className="block text-[13px] font-normal text-white/70">{q.whatsappNote}</span>
              </span>
              <span>{q.whatsappAction}</span>
            </a>
            <a href={`tel:${CRANE_RENTAL.phone}`} className={quickLink}>
              <span>
                {t.services.crane.name}
                <span className="block text-[13px] font-normal text-white/70">{q.craneNote}</span>
              </span>
              <span dir="ltr">{CRANE_RENTAL.phoneDisplay}</span>
            </a>
          </div>
        </div>

        <div className="rounded-media bg-white p-[clamp(20px,3vw,32px)] text-steel lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <QuoteForm locale={locale} t={t.form} structures={t.services.structures} optional={t.optional} call={t.mobileBar.call} />
        </div>

        <div className="flex flex-col overflow-hidden rounded-media bg-white/[0.07] lg:col-start-1 lg:row-start-2">
          <ShopMap locale={locale} title={t.contact.mapTitle} className="min-h-64 flex-1" />
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 px-5 py-4">
            <address className="min-w-0 flex-1 basis-60 text-sm leading-relaxed text-pretty text-white/75 not-italic">{company.address}</address>
            <a
              href={company.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white underline underline-offset-4 decoration-white/40 transition-colors hover:decoration-white"
            >
              {t.contact.openMap}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
