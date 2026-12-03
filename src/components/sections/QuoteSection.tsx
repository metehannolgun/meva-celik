import { QuoteForm } from "@/components/forms/QuoteForm";
import { company } from "@/content/company";
import { QUOTE } from "@/content/home";
import { CRANE_RENTAL } from "@/content/services";
import { whatsappHref } from "@/lib/contact";

const quickLink =
  "flex items-center justify-between gap-4 rounded-xl bg-white/[0.07] px-5 py-4 font-semibold transition-colors hover:bg-white/[0.12]";

export function QuoteSection() {
  return (
    <section id="teklif" aria-labelledby="teklif-baslik" className="scroll-mt-20 px-0 pb-0 md:px-5 md:pb-12">
      <div className="on-dark mx-auto grid max-w-[calc(80rem+10rem)] gap-[clamp(32px,5vw,72px)] bg-steel p-[clamp(24px,6vw,80px)] text-white md:rounded-[28px] lg:grid-cols-[1fr_1.15fr]">
        <div>
          <h2
            id="teklif-baslik"
            className="text-[length:clamp(40px,5.4vw,76px)] leading-[0.95] font-[850] [font-stretch:66%]"
          >
            {QUOTE.title}
          </h2>
          <p className="mt-5 mb-8 max-w-md text-white/75">{QUOTE.text}</p>
          <div className="grid gap-2.5">
            <a href={`tel:${company.phone}`} className={quickLink}>
              <span>
                Arayın
                <span className="block text-[13px] font-normal text-white/70">{company.hours}</span>
              </span>
              <span>{company.phoneDisplay}</span>
            </a>
            <a href={whatsappHref(company.whatsapp)} target="_blank" rel="noopener noreferrer" className={quickLink}>
              <span>
                WhatsApp’tan yazın
                <span className="block text-[13px] font-normal text-white/70">{QUOTE.whatsappNote}</span>
              </span>
              <span>Mesaj gönder</span>
            </a>
            <a href={`tel:${CRANE_RENTAL.phone}`} className={quickLink}>
              <span>
                Vinç kiralama
                <span className="block text-[13px] font-normal text-white/70">{QUOTE.craneNote}</span>
              </span>
              <span>{CRANE_RENTAL.phoneDisplay}</span>
            </a>
          </div>
        </div>

        <div className="rounded-media bg-white p-[clamp(20px,3vw,32px)] text-steel">
          <QuoteForm />
        </div>
      </div>
    </section>
  );
}
