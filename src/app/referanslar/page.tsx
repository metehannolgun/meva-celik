import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/layout/PageIntro";
import { ReferenceList } from "@/components/sections/ReferenceList";
import { references } from "@/content/references";
import { QUOTE_CTA } from "@/content/site";

export const metadata: Metadata = {
  title: "Referanslar",
  description:
    "Meva Çelik’in tamamladığı çelik konstrüksiyon işleri: fabrika, otomasyon binası, alışveriş merkezi ve çok katlı yapılar. Alan ve çelik tonajı bilgileriyle.",
  alternates: { canonical: "/referanslar" },
};

export default function ReferanslarPage() {
  return (
    <main id="main">
      <PageIntro
        title="Referanslar"
        text="Tasarladığımız, ürettiğimiz ve sahada kurduğumuz yapılardan tamamlanan işlerimiz."
      />

      <section className="mx-auto max-w-7xl px-5 py-16 md:py-24">
        <ReferenceList items={references} />

        <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
          <p className="max-w-md text-muted">Projeniz için fiyat ve süre bilgisi almak ister misiniz?</p>
          <Link
            href={QUOTE_CTA.href}
            className="inline-block rounded-full bg-primer px-8 py-3.5 font-semibold text-white transition-colors hover:bg-primer-dark"
          >
            {QUOTE_CTA.label}
          </Link>
        </div>
      </section>
    </main>
  );
}
