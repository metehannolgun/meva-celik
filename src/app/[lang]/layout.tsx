import type { Metadata, Viewport } from "next";
import { Archivo, Noto_Sans_Arabic } from "next/font/google";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { MobileBar } from "@/components/layout/MobileBar";
import { company } from "@/content/company";
import { SITE_URL } from "@/lib/contact";
import { hasLocale, localeMeta, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import "../globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  display: "swap",
});

// Arabic glyphs fall through to this font (Archivo has none). `preload: false` plus the font's
// unicode-range means Turkish and English visitors never download it.
const arabic = Noto_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  display: "swap",
  preload: false,
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = await getDictionary(lang);

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t.meta.title, template: `%s | ${t.meta.siteName}` },
    description: t.meta.description,
    openGraph: {
      type: "website",
      locale: localeMeta[lang].ogLocale,
      siteName: t.meta.siteName,
      title: t.meta.title,
      description: t.meta.description,
      images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: t.meta.ogAlt }],
    },
    twitter: { card: "summary_large_image" },
  };
}

export const viewport: Viewport = { themeColor: "#1b1f23" };

// Only confirmed facts: phone, email, street address and coordinates are real.
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#business`,
      name: company.name,
      url: SITE_URL,
      logo: `${SITE_URL}/images/logo.png`,
      image: `${SITE_URL}/images/og.jpg`,
      areaServed: "Marmara",
      geo: { "@type": "GeoCoordinates", latitude: company.geo.lat, longitude: company.geo.lng },
      hasMap: company.mapsUrl,
      address: { "@type": "PostalAddress", streetAddress: company.address, addressLocality: "İzmit", addressRegion: "Kocaeli", addressCountry: "TR" },
      telephone: company.phone,
      email: company.email,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: company.name,
      inLanguage: [...locales],
      publisher: { "@id": `${SITE_URL}/#business` },
    },
  ],
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = await getDictionary(lang);

  return (
    <html
      lang={lang}
      dir={localeMeta[lang].dir}
      className={`${archivo.variable} ${arabic.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-50 focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:font-semibold"
        >
          {t.skipLink}
        </a>
        <Header locale={lang} t={t.nav} />
        {children}
        <Footer locale={lang} t={t} />
        <MobileBar locale={lang} t={t.mobileBar} quote={t.nav.quote} />
        <FloatingActions t={t.floating} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
