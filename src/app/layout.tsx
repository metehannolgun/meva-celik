import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileBar } from "@/components/layout/MobileBar";
import { company } from "@/content/company";
import { SITE_URL } from "@/lib/contact";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  display: "swap",
});

const DESCRIPTION =
  "Kocaeli İzmit’te çelik konstrüksiyon tasarım, imalat, montaj ve vinç kiralama. Fabrika binaları, depolar, çok katlı çelik yapılar ve çelik çatılar.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Meva Çelik | Çelik Konstrüksiyon", template: "%s | Meva Çelik" },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: "Meva Çelik",
    title: "Meva Çelik | Çelik Konstrüksiyon",
    description: DESCRIPTION,
    images: [{ url: "/images/hero.jpg", alt: "Meva Çelik çelik konstrüksiyon yapısı" }],
  },
  twitter: { card: "summary_large_image" },
};

// Only confirmed facts: phone/email are real; the street address is still a placeholder, so only the locality is exposed.
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.name,
  url: SITE_URL,
  areaServed: "Marmara",
  address: { "@type": "PostalAddress", addressLocality: "İzmit", addressRegion: "Kocaeli", addressCountry: "TR" },
  telephone: company.phone,
  email: company.email,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className={`${archivo.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:font-semibold"
        >
          İçeriğe geç
        </a>
        <Header />
        {children}
        <Footer />
        <MobileBar />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
