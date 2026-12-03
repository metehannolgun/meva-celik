import { notFound } from "next/navigation";
import { Facility } from "@/components/sections/Facility";
import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { Process } from "@/components/sections/Process";
import { QuoteSection } from "@/components/sections/QuoteSection";
import { ReferencesSection } from "@/components/sections/ReferencesSection";
import { hasLocale } from "@/i18n/config";
import { alternatesFor } from "@/i18n/format";
import { getDictionary } from "@/i18n/get-dictionary";

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return { alternates: alternatesFor(lang, "/") };
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = await getDictionary(lang);

  return (
    <main id="main">
      <Hero locale={lang} t={t.hero} />
      <Intro locale={lang} t={t.intro} />
      <Process t={t.process} />
      <Facility locale={lang} t={t.facility} />
      <ReferencesSection locale={lang} t={t.references} />
      <QuoteSection locale={lang} t={t} />
    </main>
  );
}
