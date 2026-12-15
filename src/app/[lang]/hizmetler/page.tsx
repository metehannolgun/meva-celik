import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/layout/PageIntro";
import { CRANE_RENTAL, STRUCTURE_KEYS } from "@/content/services";
import { QUOTE_HREF } from "@/content/site";
import { hasLocale, localePath } from "@/i18n/config";
import { alternatesFor, fill } from "@/i18n/format";
import { getDictionary } from "@/i18n/get-dictionary";

export async function generateMetadata({ params }: PageProps<"/[lang]/hizmetler">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = (await getDictionary(lang)).services;
  return { title: t.meta.title, description: t.meta.description, alternates: alternatesFor(lang, "/hizmetler") };
}

export default async function HizmetlerPage({ params }: PageProps<"/[lang]/hizmetler">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const t = dict.services;

  return (
    <main id="main">
      <PageIntro title={t.title} text={t.intro} crumb={{ locale: lang, path: "/hizmetler" }} />

      <section className="mx-auto max-w-7xl px-5 py-16 md:py-24">
        <ol className="grid gap-6 md:grid-cols-3">
          {t.items.map((service, i) => (
            <li key={service.name} className="rounded-media border border-hairline p-7">
              <p className="text-sm font-medium text-muted">0{i + 1}</p>
              <h2 className="mt-2 text-3xl font-semibold [font-stretch:66%]">{service.name}</h2>
              <p className="mt-3 text-muted">{service.text}</p>
              <ul className="mt-5 space-y-2 border-t border-hairline pt-5">
                {service.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section id="vinc-kiralama" className="mx-auto max-w-7xl scroll-mt-24 px-5 pb-16 md:pb-24">
        <div className="on-dark rounded-media bg-steel p-8 text-white md:p-12">
          <h2 className="text-3xl font-semibold [font-stretch:66%] md:text-5xl">{t.crane.name}</h2>
          <p className="mt-4 max-w-2xl text-white/80">{t.crane.text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`tel:${CRANE_RENTAL.phone}`}
              className="rounded-full bg-white px-8 py-3.5 font-semibold text-steel transition-colors hover:bg-surface"
            >
              {fill(t.crane.call, { phone: "" })}
              <bdi dir="ltr">{CRANE_RENTAL.phoneDisplay}</bdi>
            </a>
            <Link
              href={localePath(lang, QUOTE_HREF)}
              className="rounded-full border border-white/40 px-8 py-3.5 font-semibold text-white transition-colors hover:border-white"
            >
              {dict.nav.quote}
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5">
          <h2 className="text-3xl font-semibold [font-stretch:66%] md:text-4xl">{t.whichTitle}</h2>
          <ul className="mt-8 flex flex-wrap gap-3">
            {STRUCTURE_KEYS.filter((key) => key !== "diger" && key !== "vinc").map((key) => (
              <li key={key} className="rounded-full bg-white px-5 py-2.5 font-medium">
                {t.structures[key]}
              </li>
            ))}
          </ul>
          <Link
            href={localePath(lang, QUOTE_HREF)}
            className="mt-10 inline-block rounded-full bg-primer px-8 py-3.5 font-semibold text-white transition-colors hover:bg-primer-dark"
          >
            {dict.nav.quote}
          </Link>
        </div>
      </section>
    </main>
  );
}
