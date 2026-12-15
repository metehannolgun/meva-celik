import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/layout/PageIntro";
import { ReferenceList } from "@/components/sections/ReferenceList";
import { references } from "@/content/references";
import { QUOTE_HREF } from "@/content/site";
import { hasLocale, localePath } from "@/i18n/config";
import { alternatesFor } from "@/i18n/format";
import { getDictionary } from "@/i18n/get-dictionary";

export async function generateMetadata({ params }: PageProps<"/[lang]/referanslar">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = (await getDictionary(lang)).references;
  return { title: t.meta.title, description: t.meta.description, alternates: alternatesFor(lang, "/referanslar") };
}

export default async function ReferanslarPage({ params }: PageProps<"/[lang]/referanslar">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const t = dict.references;

  return (
    <main id="main">
      <PageIntro title={t.title} text={t.intro} crumb={{ locale: lang, path: "/referanslar" }} />

      <section className="mx-auto max-w-7xl px-5 py-16 md:py-24">
        <ReferenceList locale={lang} t={t} items={references} />

        <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
          <p className="max-w-md text-muted">{t.ctaText}</p>
          <Link
            href={localePath(lang, QUOTE_HREF)}
            className="inline-block rounded-full bg-primer px-8 py-3.5 font-semibold text-white transition-colors hover:bg-primer-dark"
          >
            {dict.nav.quote}
          </Link>
        </div>
      </section>
    </main>
  );
}
