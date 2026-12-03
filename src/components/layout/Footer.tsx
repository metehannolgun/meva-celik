import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { company } from "@/content/company";
import { NAV_ITEMS } from "@/content/site";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

const link = "inline-block py-1.5 hover:text-steel";

export function Footer({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <footer className="mt-auto pt-16 pb-28 text-[15px] text-muted md:pb-14">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <Link href={localePath(locale, "/")} aria-label={t.nav.home} className="inline-block text-steel">
            <Logo />
          </Link>
          <p className="mt-4 max-w-xs">
            {t.footer.tagline}
            <br />
            {company.address}
          </p>
        </div>

        <nav aria-label={t.nav.footer}>
          <h2 className="mb-2 font-semibold text-steel">{t.footer.pages}</h2>
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link href={localePath(locale, item.href)} className={link}>
                  {t.nav.items[item.key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-2 font-semibold text-steel">{t.footer.contact}</h2>
          <address className="not-italic">
            <ul>
              <li>
                <a href={`tel:${company.phone}`} dir="ltr" className={link}>
                  {company.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${company.email}`} dir="ltr" className={link}>
                  {company.email}
                </a>
              </li>
              <li className="py-1.5">{t.hours}</li>
            </ul>
          </address>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-7xl flex-wrap justify-between gap-3 border-t border-hairline px-5 pt-5 text-sm">
        <p>
          © {new Date().getFullYear()} {company.name}. {t.footer.rights}
        </p>
        <Link href={localePath(locale, "/kvkk")} className="inline-block py-1 hover:text-steel">
          {t.footer.kvkk}
        </Link>
      </div>
    </footer>
  );
}
