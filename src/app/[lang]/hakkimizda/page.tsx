import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/layout/PageIntro";
import { QUOTE_HREF } from "@/content/site";
import { hasLocale, localePath } from "@/i18n/config";
import { alternatesFor } from "@/i18n/format";
import { getDictionary } from "@/i18n/get-dictionary";

export async function generateMetadata({ params }: PageProps<"/[lang]/hakkimizda">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = (await getDictionary(lang)).about;
  return { title: t.meta.title, description: t.meta.description, alternates: alternatesFor(lang, "/hakkimizda") };
}

export default async function HakkimizdaPage({ params }: PageProps<"/[lang]/hakkimizda">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const t = dict.about;

  return (
    <main id="main">
      <PageIntro title={t.meta.title} text={dict.intro.text} crumb={{ locale: lang, path: "/hakkimizda" }} />

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-2 md:items-center md:py-24">
        <Image
          src="/images/imalat.jpg"
          alt={dict.facility.imageAlt}
          width={900}
          height={700}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="aspect-[4/3] w-full rounded-media object-cover"
        />
        <div>
          <h2 className="text-3xl font-semibold [font-stretch:66%] md:text-4xl">{t.heading}</h2>
          <p className="mt-4 text-muted">{t.p1}</p>
          <p className="mt-4 text-muted">{t.p2}</p>
          <p className="mt-4 text-muted">
            {t.p3}{" "}
            <Link
              href={localePath(lang, "/hizmetler#vinc-kiralama")}
              className="underline underline-offset-2 hover:text-primer"
            >
              {t.details}
            </Link>
          </p>
          <Link
            href={localePath(lang, QUOTE_HREF)}
            className="mt-8 inline-block rounded-full bg-primer px-8 py-3.5 font-semibold text-white transition-colors hover:bg-primer-dark"
          >
            {dict.nav.quote}
          </Link>
        </div>
      </section>
    </main>
  );
}
