import type { Metadata } from "next";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { PageIntro } from "@/components/layout/PageIntro";
import { company } from "@/content/company";
import { CRANE_RENTAL } from "@/content/services";
import { whatsappHref } from "@/lib/contact";

export const metadata: Metadata = {
  title: "İletişim ve Teklif",
  description: "Çelik konstrüksiyon projeniz için teklif isteyin. Formu doldurun, en kısa sürede dönelim.",
  alternates: { canonical: "/iletisim" },
};

export default function IletisimPage() {
  return (
    <main>
      <PageIntro title="İletişim" text="Projenizi kısaca anlatın, size dönelim. Form bir dakikadan kısa sürer." />

      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr] md:py-24">
        <section id="teklif" aria-labelledby="teklif-baslik" className="scroll-mt-24">
          <h2 id="teklif-baslik" className="mb-8 text-3xl font-semibold [font-stretch:66%] md:text-4xl">
            Teklif iste
          </h2>
          <QuoteForm />
        </section>

        <aside aria-labelledby="iletisim-baslik">
          <h2 id="iletisim-baslik" className="mb-8 text-3xl font-semibold [font-stretch:66%] md:text-4xl">
            Bize ulaşın
          </h2>
          <address className="space-y-4 not-italic">
            <p>
              <span className="block text-sm text-galvanized">Telefon</span>
              <a href={`tel:${company.phone}`} className="text-lg font-medium hover:text-primer">
                {company.phoneDisplay}
              </a>
            </p>
            <p>
              <span className="block text-sm text-galvanized">Vinç kiralama</span>
              <a href={`tel:${CRANE_RENTAL.phone}`} className="text-lg font-medium hover:text-primer">
                {CRANE_RENTAL.phoneDisplay}
              </a>
            </p>
            <p>
              <span className="block text-sm text-galvanized">WhatsApp</span>
              <a
                href={whatsappHref(company.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-medium hover:text-primer"
              >
                Mesaj gönderin
              </a>
            </p>
            <p>
              <span className="block text-sm text-galvanized">E-posta</span>
              <a href={`mailto:${company.email}`} className="text-lg font-medium hover:text-primer">
                {company.email}
              </a>
            </p>
            <p>
              <span className="block text-sm text-galvanized">Adres</span>
              <span className="text-lg">{company.address}</span>
              <a
                href={company.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block underline underline-offset-2 hover:text-primer"
              >
                Haritada aç
              </a>
            </p>
            <p>
              <span className="block text-sm text-galvanized">Çalışma saatleri</span>
              <span className="text-lg">{company.hours}</span>
            </p>
          </address>
        </aside>
      </div>
    </main>
  );
}
