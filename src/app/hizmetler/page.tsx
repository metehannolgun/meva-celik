import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/layout/PageIntro";
import { QUOTE_CTA } from "@/content/site";
import { CRANE_RENTAL, SERVICES_PAGE, STRUCTURE_KEYS, STRUCTURE_LABELS } from "@/content/services";

export const metadata: Metadata = {
  title: "Hizmetler",
  description:
    "Çelik konstrüksiyon tasarım, kendi atölyemizde imalat, sahada montaj ve vinç kiralama. Fabrika, depo, çok katlı yapı ve çelik çatı projeleri.",
  alternates: { canonical: "/hizmetler" },
};

export default function HizmetlerPage() {
  return (
    <main id="main">
      <PageIntro title={SERVICES_PAGE.title} text={SERVICES_PAGE.intro} />

      <section className="mx-auto max-w-7xl px-5 py-16 md:py-24">
        <ol className="grid gap-6 md:grid-cols-3">
          {SERVICES_PAGE.services.map((service, i) => (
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
          <h2 className="text-3xl font-semibold [font-stretch:66%] md:text-5xl">{CRANE_RENTAL.name}</h2>
          <p className="mt-4 max-w-2xl text-white/80">{CRANE_RENTAL.text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`tel:${CRANE_RENTAL.phone}`}
              className="rounded-full bg-white px-8 py-3.5 font-semibold text-steel transition-colors hover:bg-surface"
            >
              Vinç için ara: {CRANE_RENTAL.phoneDisplay}
            </a>
            <Link
              href={QUOTE_CTA.href}
              className="rounded-full border border-white/40 px-8 py-3.5 font-semibold text-white transition-colors hover:border-white"
            >
              Teklif iste
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5">
          <h2 className="text-3xl font-semibold [font-stretch:66%] md:text-4xl">Hangi yapılar?</h2>
          <ul className="mt-8 flex flex-wrap gap-3">
            {STRUCTURE_KEYS.filter((key) => key !== "diger" && key !== "vinc").map((key) => (
              <li key={key} className="rounded-full bg-white px-5 py-2.5 font-medium">
                {STRUCTURE_LABELS[key]}
              </li>
            ))}
          </ul>
          <Link
            href={QUOTE_CTA.href}
            className="mt-10 inline-block rounded-full bg-primer px-8 py-3.5 font-semibold text-white transition-colors hover:bg-primer-dark"
          >
            {QUOTE_CTA.label}
          </Link>
        </div>
      </section>
    </main>
  );
}
