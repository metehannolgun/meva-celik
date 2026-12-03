import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/PageIntro";
import { company } from "@/content/company";

export const metadata: Metadata = {
  title: "KVKK Aydınlatma Metni",
  robots: { index: false, follow: true },
  alternates: { canonical: "/kvkk" },
};

const sections = [
  {
    title: "Veri sorumlusu",
    text: `Kişisel verileriniz, veri sorumlusu sıfatıyla ${company.name} tarafından 6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında işlenir.`,
  },
  {
    title: "İşlenen veriler ve amaç",
    text: "Teklif formunda paylaştığınız ad soyad, telefon, e-posta, proje konumu ve mesaj bilgileri; yalnızca talebinizi değerlendirmek ve sizinle iletişime geçmek amacıyla işlenir.",
  },
  {
    title: "Saklama",
    text: "Form bilgileri bir veritabanında saklanmaz; e-posta ile şirketimize iletilir ve talep süreci için gerekli süre boyunca şirket e-posta hesabında tutulur.",
  },
  {
    title: "Haklarınız",
    text: "KVKK’nın 11. maddesi uyarınca verilerinizin işlenip işlenmediğini öğrenme, düzeltilmesini veya silinmesini isteme ve itiraz etme haklarına sahipsiniz. Başvurularınızı bu sayfadaki iletişim kanalları üzerinden iletebilirsiniz.",
  },
];

export default function KvkkPage() {
  return (
    <main id="main">
      <PageIntro title="KVKK Aydınlatma Metni" />
      <div className="mx-auto max-w-3xl px-5 py-16 md:py-24">
        {/* TODO(content): replace with the company-approved notice before launch. */}
        <p className="mb-10 rounded-xl bg-surface px-4 py-3 text-sm text-muted">
          Bu metin taslaktır ve yayına almadan önce şirket tarafından onaylanmalıdır.
        </p>
        <div className="space-y-8">
          {sections.map((s) => (
            <section key={s.title}>
              <h2 className="text-xl font-semibold">{s.title}</h2>
              <p className="mt-2 text-muted">{s.text}</p>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
