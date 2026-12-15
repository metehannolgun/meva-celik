import { company } from "@/content/company";
import { type Locale, localePath } from "@/i18n/config";
import { SITE_URL } from "@/lib/contact";

type Crumb = { locale: Locale; path: string };

export function PageIntro({ title, text, crumb }: { title: string; text?: string; crumb?: Crumb }) {
  const breadcrumbs = crumb && {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: company.name, item: `${SITE_URL}${localePath(crumb.locale, "/")}` },
      { "@type": "ListItem", position: 2, name: title, item: `${SITE_URL}${localePath(crumb.locale, crumb.path)}` },
    ],
  };

  return (
    <section className="bg-surface pt-28 pb-12 md:pt-40 md:pb-16">
      <div className="mx-auto max-w-7xl px-5">
        <h1 className="text-5xl font-extrabold [font-stretch:66%] md:text-7xl">{title}</h1>
        {text && <p className="mt-5 max-w-2xl text-lg text-muted">{text}</p>}
      </div>
      {breadcrumbs && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, "\\u003c") }}
        />
      )}
    </section>
  );
}
