import type { Metadata } from "next";
import Link from "next/link";
import { lang as getLang } from "next/root-params";
import { PageIntro } from "@/components/layout/PageIntro";
import { defaultLocale, hasLocale, localePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

async function currentLocale() {
  const current = await getLang();
  return current && hasLocale(current) ? current : defaultLocale;
}

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getDictionary(await currentLocale())).notFound.title };
}

export default async function NotFound() {
  const locale = await currentLocale();
  const t = (await getDictionary(locale)).notFound;

  return (
    <main id="main">
      <PageIntro title={t.title} text={t.text} />
      <div className="mx-auto max-w-7xl px-5 py-16">
        <Link
          href={localePath(locale, "/")}
          className="inline-block rounded-full bg-primer px-8 py-3.5 font-semibold text-white transition-colors hover:bg-primer-dark"
        >
          {t.back}
        </Link>
      </div>
    </main>
  );
}
