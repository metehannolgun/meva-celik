"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { PageIntro } from "@/components/layout/PageIntro";
import { defaultLocale, hasLocale, localePath } from "@/i18n/config";
import { errorCopy } from "@/i18n/error-copy";

export default function ErrorPage({ retry }: { error: Error; retry: () => void }) {
  const { lang } = useParams<{ lang: string }>();
  const locale = hasLocale(lang) ? lang : defaultLocale;
  const t = errorCopy[locale];

  return (
    <main id="main">
      <PageIntro title={t.title} text={t.text} />
      <div className="mx-auto flex max-w-7xl flex-wrap gap-3 px-5 py-16">
        <button
          type="button"
          onClick={() => retry()}
          className="rounded-full bg-primer px-8 py-3.5 font-semibold text-white transition-colors hover:bg-primer-dark"
        >
          {t.retry}
        </button>
        <Link href={localePath(locale, "/")} className="rounded-full border border-hairline px-8 py-3.5 font-semibold">
          {t.home}
        </Link>
      </div>
    </main>
  );
}
