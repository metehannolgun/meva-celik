import Link from "next/link";
import { PageIntro } from "@/components/layout/PageIntro";

export default function NotFound() {
  return (
    <main id="main">
      <PageIntro title="Sayfa bulunamadı" text="Aradığınız sayfa taşınmış ya da hiç var olmamış olabilir." />
      <div className="mx-auto max-w-7xl px-5 py-16">
        <Link
          href="/"
          className="inline-block rounded-full bg-primer px-8 py-3.5 font-semibold text-white transition-colors hover:bg-primer-dark"
        >
          Ana sayfaya dön
        </Link>
      </div>
    </main>
  );
}
