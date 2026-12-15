import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/layout/PageIntro";
import { company } from "@/content/company";
import { hasLocale } from "@/i18n/config";
import { alternatesFor, fill } from "@/i18n/format";
import { getDictionary } from "@/i18n/get-dictionary";

export async function generateMetadata({ params }: PageProps<"/[lang]/kvkk">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = (await getDictionary(lang)).kvkk;
  return {
    title: t.meta.title,
    robots: { index: false, follow: true },
    alternates: alternatesFor(lang, "/kvkk"),
  };
}

export default async function KvkkPage({ params }: PageProps<"/[lang]/kvkk">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = (await getDictionary(lang)).kvkk;

  return (
    <main id="main">
      <PageIntro title={t.title} crumb={{ locale: lang, path: "/kvkk" }} />
      <div className="mx-auto max-w-3xl px-5 py-16 md:py-24">
        <div className="space-y-8">
          {t.sections.map((s) => (
            <section key={s.title}>
              <h2 className="text-xl font-semibold">{s.title}</h2>
              <p className="mt-2 text-muted">
                {fill(s.text, {
                  name: company.name,
                  address: company.address,
                  phone: company.phoneDisplay,
                  email: company.email,
                })}
              </p>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
