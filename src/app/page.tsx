import Link from "next/link";
import { Hero } from "@/components/sections/Hero";
import { Intro } from "@/components/sections/Intro";
import { Process } from "@/components/sections/Process";
import { QUOTE_CTA } from "@/content/site";

export default function Home() {
  return (
    <main>
      <Hero />
      <Intro />
      <Process />
      <section className="bg-steel py-20 text-white md:py-28">
        <div className="mx-auto max-w-7xl px-5">
          <h2 className="max-w-2xl text-4xl font-extrabold [font-stretch:66%] md:text-6xl">
            Projenizi konuşalım
          </h2>
          <p className="mt-4 max-w-xl text-galvanized">
            Çelik yapı ya da vinç kiralama için yapı türünü ve konumu yazmanız yeterli. Teklif için size dönelim.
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
