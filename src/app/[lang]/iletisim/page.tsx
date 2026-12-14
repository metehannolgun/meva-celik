import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { PageIntro } from "@/components/layout/PageIntro";
import { company } from "@/content/company";
import { CRANE_RENTAL } from "@/content/services";
import { hasLocale } from "@/i18n/config";
import { alternatesFor } from "@/i18n/format";
import { getDictionary } from "@/i18n/get-dictionary";
import { whatsappHref } from "@/lib/contact";

export async function generateMetadata({ params }: PageProps<"/[lang]/iletisim">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = (await getDictionary(lang)).contact;
  return { title: t.meta.title, description: t.meta.description, alternates: alternatesFor(lang, "/iletisim") };
}

export default async function IletisimPage({ params }: PageProps<"/[lang]/iletisim">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const t = dict.contact;

  return (
    <main id="main">
      <PageIntro title={t.title} text={t.intro} />

      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr] md:py-24">
        <section id="teklif" aria-labelledby="teklif-baslik" className="scroll-mt-24">
          <h2 id="teklif-baslik" className="mb-8 text-3xl font-semibold [font-stretch:66%] md:text-4xl">
            {t.quoteHeading}
          </h2>
          <QuoteForm locale={lang} t={dict.form} structures={dict.services.structures} optional={dict.optional} call={dict.mobileBar.call} />
        </section>

        <aside aria-labelledby="iletisim-baslik">
          <h2 id="iletisim-baslik" className="mb-8 text-3xl font-semibold [font-stretch:66%] md:text-4xl">
            {t.reachHeading}
          </h2>
          <address className="space-y-4 not-italic">
            <p>
              <span className="block text-sm text-muted">{t.phone}</span>
              <a href={`tel:${company.phone}`} dir="ltr" className="inline-block text-lg font-medium hover:text-primer">
                {company.phoneDisplay}
              </a>
            </p>
            <p>
              <span className="block text-sm text-muted">{dict.services.crane.name}</span>
              <a href={`tel:${CRANE_RENTAL.phone}`} dir="ltr" className="inline-block text-lg font-medium hover:text-primer">
                {CRANE_RENTAL.phoneDisplay}
              </a>
            </p>
            <p>
              <span className="block text-sm text-muted">{t.whatsapp}</span>
              <a
                href={whatsappHref(company.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-medium hover:text-primer"
              >
                {t.whatsappLink}
              </a>
            </p>
            <p>
              <span className="block text-sm text-muted">{t.email}</span>
              <a href={`mailto:${company.email}`} dir="ltr" className="inline-block text-lg font-medium hover:text-primer">
                {company.email}
              </a>
            </p>
            <p>
              <span className="block text-sm text-muted">{t.address}</span>
              <span className="text-lg">{company.address}</span>
              <a
                href={company.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block underline underline-offset-2 hover:text-primer"
              >
                {t.openMap}
              </a>
            </p>
            <p>
              <span className="block text-sm text-muted">{t.hoursLabel}</span>
              <span className="text-lg">{dict.hours}</span>
            </p>
          </address>
        </aside>
      </div>

      <div className="mx-auto max-w-7xl px-5 pb-16 md:pb-24">
        <iframe
          title={t.mapTitle}
          src={`https://www.google.com/maps?q=${company.geo.lat},${company.geo.lng}&z=17&output=embed&hl=${lang}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-80 w-full rounded-[20px] border-0 md:h-[28rem]"
        />
      </div>
    </main>
  );
}
