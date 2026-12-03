import Link from "next/link";
import { company } from "@/content/company";
import { NAV_ITEMS, SITE_NAME } from "@/content/site";

export function Footer() {
  return (
    <footer className="mt-auto bg-steel pt-14 pb-28 text-white md:pb-14">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-3">
        <div>
          <p className="text-2xl font-extrabold [font-stretch:66%]">{SITE_NAME}</p>
          <p className="mt-3 max-w-xs text-galvanized">
            Çelik konstrüksiyon tasarım, imalat, montaj ve vinç kiralama. Kocaeli İzmit.
          </p>
        </div>

        <nav aria-label="Alt menü">
          <ul className="space-y-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white/70">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/kvkk" className="hover:text-white/70">
                KVKK aydınlatma metni
              </Link>
            </li>
          </ul>
        </nav>

        <address className="space-y-2 not-italic text-white/90">
          <p>
            <a href={`tel:${company.phone}`} className="hover:text-white/70">
              {company.phoneDisplay}
            </a>
          </p>
          <p>
            <a href={`mailto:${company.email}`} className="hover:text-white/70">
              {company.email}
            </a>
          </p>
          <p>{company.address}</p>
          <p className="text-galvanized">{company.hours}</p>
        </address>
      </div>
      <p className="mx-auto mt-12 max-w-7xl px-5 text-sm text-galvanized">
        © {new Date().getFullYear()} {company.name}. Tüm hakları saklıdır.
      </p>
    </footer>
  );
}
