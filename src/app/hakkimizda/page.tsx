import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "@/components/layout/PageIntro";
import { INTRO_TEXT } from "@/content/home";
import { QUOTE_CTA } from "@/content/site";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description: "Meva Çelik, İzmit Sanayi Sitesi’ndeki kendi atölyesinde çelik yapıları üretip sahada kuran bir konstrüksiyon firmasıdır.",
  alternates: { canonical: "/hakkimizda" },
};

export default function HakkimizdaPage() {
  return (
    <main id="main">
      <PageIntro title="Hakkımızda" text={INTRO_TEXT} />

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-2 md:items-center md:py-24">
        <Image
          src="/images/imalat.jpg"
          alt="Atölye zemininde üretimi süren çelik I profiller"
          width={900}
          height={700}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="aspect-[4/3] w-full rounded-media object-cover"
        />
        <div>
          <h2 className="text-3xl font-semibold [font-stretch:66%] md:text-4xl">Kendi atölyemiz, kendi ekibimiz</h2>
          <p className="mt-4 text-muted">
            Çelik parçalar Kocaeli İzmit’te, İzmit Sanayi Sitesi’ndeki atölyemizde üretilir. Üretimden
            sahaya sevkiyata kadar süreç aynı ekibin elindedir; böylece takvim ve kalite tek yerden takip edilir.
          </p>
          <p className="mt-4 text-muted">
            Tasarım, imalat ve montajı birbirinden ayırmadan yürütmek, projenizde tek muhatabınızın olması demektir.
          </p>
          <p className="mt-4 text-muted">
            Çelik işlerinin yanında vinç kiralama hizmeti de veriyoruz.{" "}
            <Link href="/hizmetler#vinc-kiralama" className="underline underline-offset-2 hover:text-primer">
              Ayrıntılar
            </Link>
          </p>
          <Link
            href={QUOTE_CTA.href}
            className="mt-8 inline-block rounded-full bg-primer px-8 py-3.5 font-semibold text-white transition-colors hover:bg-primer-dark"
          >
            {QUOTE_CTA.label}
          </Link>
        </div>
      </section>
    </main>
  );
}
