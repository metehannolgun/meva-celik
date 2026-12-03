import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "@/components/layout/PageIntro";
import { projects } from "@/content/projects";
import { STRUCTURE_LABELS } from "@/content/services";

export const metadata: Metadata = {
  title: "Projeler",
  description: "Meva Çelik’in çelik konstrüksiyon projeleri: fabrika, depo, çok katlı yapı ve çelik çatı.",
  alternates: { canonical: "/projeler" },
};

export default function ProjelerPage() {
  return (
    <main id="main">
      <PageIntro title="Projeler" text="Tasarladığımız, ürettiğimiz ve sahada kurduğumuz yapılardan örnekler." />

      <section className="mx-auto max-w-7xl px-5 py-16 md:py-24">
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <li key={p.slug} className="flex">
              <Link
                href={`/projeler/${p.slug}`}
                className="group flex w-full flex-col overflow-hidden rounded-media border border-hairline transition-colors hover:border-steel"
              >
                <div className="relative">
                  <Image
                    src={p.images[0].src}
                    alt={p.images[0].alt}
                    width={800}
                    height={600}
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  {p.isPlaceholder && (
                    <span className="absolute top-3 left-3 rounded-full bg-white px-3 py-1 text-xs font-semibold">
                      Örnek proje
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="text-xl font-semibold group-hover:text-primer">{p.title}</h2>
                  <p className="mt-1 text-muted">
                    {p.district}, {p.city} · {STRUCTURE_LABELS[p.type]}
                    {p.year ? ` · ${p.year}` : ""}
                  </p>
                  <p className="mt-3">{p.summary}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
