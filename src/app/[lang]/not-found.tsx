import Link from "next/link";
import { lang as getLang } from "next/root-params";
import { PageIntro } from "@/components/layout/PageIntro";
import { defaultLocale, hasLocale, localePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export default async function NotFound() {
  const current = await getLang();
  const locale = current && hasLocale(current) ? current : defaultLocale;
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
