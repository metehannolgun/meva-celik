import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { company } from "@/content/company";
import { NAV_ITEMS } from "@/content/site";

const link = "inline-block py-1.5 hover:text-steel";

export function Footer() {
  return (
    <footer className="mt-auto pt-16 pb-28 text-[15px] text-muted md:pb-14">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <Link href="/" aria-label="Meva Çelik, ana sayfa" className="inline-block text-steel">
            <Logo />
          </Link>
          <p className="mt-4 max-w-xs">
            Çelik konstrüksiyon tasarım, imalat, montaj ve vinç kiralama.
            <br />
            {company.address}
          </p>
        </div>

        <nav aria-label="Alt menü">
          <h2 className="mb-2 font-semibold text-steel">Sayfalar</h2>
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={link}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-2 font-semibold text-steel">İletişim</h2>
          <address className="not-italic">
            <ul>
              <li>
                <a href={`tel:${company.phone}`} className={link}>
                  {company.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${company.email}`} className={link}>
                  {company.email}
                </a>
              </li>
              <li className="py-1.5">{company.hours}</li>
            </ul>
          </address>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-7xl flex-wrap justify-between gap-3 border-t border-hairline px-5 pt-5 text-sm">
        <p>
          © {new Date().getFullYear()} {company.name}. Tüm hakları saklıdır.
        </p>
        <Link href="/kvkk" className="inline-block py-1 hover:text-steel">
          KVKK aydınlatma metni
        </Link>
      </div>
    </footer>
  );
}
