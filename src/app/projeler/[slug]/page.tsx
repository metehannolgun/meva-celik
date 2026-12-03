import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/layout/PageIntro";
import { getProjectBySlug, projects } from "@/content/projects";
import { QUOTE_CTA } from "@/content/site";
import { STRUCTURE_LABELS } from "@/content/services";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projeler/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projeler/${project.slug}` },
    openGraph: { images: [{ url: project.images[0].src, alt: project.images[0].alt }] },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projeler/[slug]">) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const facts = [
    { label: "Konum", value: `${project.district}, ${project.city}` },
    { label: "Yapı türü", value: STRUCTURE_LABELS[project.type] },
    project.year ? { label: "Yıl", value: String(project.year) } : null,
    project.areaM2 ? { label: "Alan", value: `${project.areaM2.toLocaleString("tr-TR")} m²` } : null,
    project.steelTons ? { label: "Çelik", value: `${project.steelTons} ton` } : null,
  ].filter((f) => f !== null);

  return (
    <main id="main">
      <PageIntro title={project.title} text={project.summary} />

      <section className="mx-auto max-w-7xl px-5 py-16 md:py-24">
        {project.isPlaceholder && (
          <p className="mb-8 rounded-xl bg-surface px-4 py-3 text-sm text-muted">
            Örnek proje: fotoğraf gerçektir, isim ve bilgiler yer tutucudur.
          </p>
        )}

        <dl className="grid grid-cols-2 gap-6 border-b border-hairline pb-8 md:grid-cols-5">
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="text-sm text-muted">{f.label}</dt>
              <dd className="mt-1 text-lg font-medium">{f.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 grid gap-6">
          {project.images.map((img) => (
            <Image
              key={img.src}
              src={img.src}
              alt={img.alt}
              width={1600}
              height={1200}
              sizes="(min-width: 1280px) 1216px, 100vw"
              className="w-full rounded-media object-cover"
            />
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-4">
          <Link
            href={QUOTE_CTA.href}
            className="rounded-full bg-primer px-8 py-3.5 font-semibold text-white transition-colors hover:bg-primer-dark"
          >
            {QUOTE_CTA.label}
          </Link>
          <Link href="/projeler" className="rounded-full border border-hairline px-8 py-3.5 font-semibold hover:border-steel">
            Tüm projeler
          </Link>
        </div>
      </section>
    </main>
  );
}
